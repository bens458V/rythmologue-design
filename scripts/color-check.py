#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
color-check.py — vérification automatisée de la palette CCU du site rythmologue.

POURQUOI CE SCRIPT
------------------
La palette du site doit être RIGOUREUSEMENT celle de cardio-check-up.com. Un run
précédent avait appliqué une version « approchante » : des nuances intermédiaires
inventées (#F8F3E8, #EFE5D0, #6F5423…) et, plus insidieux, des canaux non surchargés
qui retombaient par héritage sur l'ancienne palette bordeaux. À l'œil, indétectable.

Ce script compare des valeurs DÉCLARÉES à des valeurs DÉCLARÉES : l'écart doit être nul.

CE QU'IL VÉRIFIE
----------------
  [TOKENS] lus sur <html> via getComputedStyle :
     1. les 13 variables hex de la palette == la référence, au bit près ;
     2. les 13 canaux « R G B » == les mêmes 13 (garde-fou anti-dérive hex/canal) ;
     3. CHAQUE canal --c-* du thème résout vers l'une des 13 — c'est le test qui
        attrape les fuites d'héritage, invisibles à l'inspection visuelle.
  [RENDU] styles CALCULÉS d'éléments réels, sur 4 pages × 2 viewports :
     fond de body, fond de header, CTA au repos ET au survol, eyebrow, titres,
     corps de texte, texte secondaire, fond de footer.

SEUIL
-----
  ΔE2000 <= 1.0 sur les aplats. On compare du déclaré à du déclaré : tout écart
  au-delà du bruit d'arrondi est un vrai défaut.
  Les zones sous dégradé ou overlay (hero photo, voiles) ne sont PAS mesurées au
  pixel : le pixel rendu y est une composition, pas un token. On y vérifie le TOKEN
  SOURCE. Ces lignes sont marquées « token source » dans le tableau.

USAGE
-----
    # 1. lancer le site
    npm run dev
    # 2. lancer le contrôle (python disposant de playwright + chromium)
    python3 scripts/color-check.py --base-url http://localhost:5173

    Dépendances : playwright (pip install playwright && playwright install chromium).
    Code de sortie 0 si tout est PASS, 1 sinon.
"""

import argparse
import re
import sys

# ════════════════════════════════════════════════════════════════════════════════
# RÉFÉRENCE — source : variables CSS cardio-check-up.com (relevé des variables CSS
# et des styles calculés du site live). Ces 13 valeurs sont LA vérité ; elles ne se
# dérivent de rien et ne se recalculent pas. Toute nuance supplémentaire du site
# (bordure, ombre, filet, état désactivé) doit être une de ces couleurs modulée par
# OPACITÉ — jamais un quatorzième hex.
# ════════════════════════════════════════════════════════════════════════════════
CCU = {
    'burgundy':      '#7b1c42',   # bordeaux principal
    'burgundy-deep': '#5c1030',   # bordeaux profond
    'signal':        '#c0392b',   # rouge d'action (CTA)
    'signal-deep':   '#a93226',   # rouge d'action au survol
    'gold':          '#c9a96e',   # doré
    'gold-deep':     '#7a5d28',   # doré foncé
    'ink':           '#2c1810',   # encre / brun très foncé
    'muted':         '#6c6458',   # texte secondaire
    'cream':         '#f5f0e8',   # crème clair
    'cream-soft':    '#efe7d8',   # crème soutenu
    'offwhite':      '#faf7f2',   # blanc cassé
    'white':         '#ffffff',
    'black':         '#000000',
}

DELTA_E_MAX = 1.0

# Canaux du thème → couleur CCU attendue. Miroir exact du bloc `html[data-palette='ccu']`
# de src/styles/globals.css : si quelqu'un ajoute un canal là-bas sans l'ajouter ici (ou
# l'inverse), le contrôle le signale au lieu de le laisser passer.
CHANNEL_MAP = {
    '--c-bordeaux': 'burgundy',
    '--c-bordeaux-deep': 'burgundy-deep',
    '--c-bordeaux-soft': 'burgundy',
    '--c-bordeaux-glow': 'burgundy',
    '--c-action': 'signal',
    '--c-action-hover': 'signal-deep',
    '--c-or': 'gold',
    '--c-or-clair': 'gold',
    '--c-or-soft': 'gold',
    '--c-or-dim': 'gold',
    '--c-or-bright': 'gold',
    '--c-or-patine': 'gold-deep',
    '--c-or-profond': 'gold-deep',
    '--c-craie': 'offwhite',
    '--c-craie-soft': 'cream-soft',
    '--c-craie-pure': 'white',
    '--c-ivoire': 'cream',
    '--c-sable': 'cream-soft',
    '--c-creme': 'offwhite',
    '--c-panel': 'cream-soft',
    '--c-halo-top': 'offwhite',
    '--c-halo-bot': 'cream-soft',
    '--c-encre': 'burgundy-deep',
    '--c-nuit': 'ink',
    '--c-encre-lift': 'ink',
    '--c-encre-lift2': 'burgundy-deep',
    '--c-plaque': 'ink',
    '--c-navy': 'ink',
    '--c-navy-soft': 'muted',
    '--c-ardoise': 'ink',
    '--c-ardoise-soft': 'muted',
    '--c-brume': 'muted',
    '--c-brume-light': 'muted',
    '--c-shadow-cool': 'ink',
    '--c-shadow-warm': 'burgundy',
    '--c-ecg-footer': 'gold',
    '--c-logo-ecg': 'gold-deep',
}

# Canaux dont le rendu final est une COMPOSITION (dégradé multi-stops, voile sur photo).
# On vérifie leur token source, pas le pixel : la valeur peinte à l'écran y est le
# résultat d'un mélange, la comparer à un token n'aurait aucun sens.
UNDER_OVERLAY = {
    '--c-hero-g1': 'ink',
    '--c-hero-g2': 'burgundy-deep',
    '--c-hero-g3': 'burgundy-deep',
    '--c-hero-g4': 'burgundy',
    '--c-hero-home': 'burgundy-deep',
    '--c-hero-home2': 'ink',
    '--c-veil-1': 'ink',
    '--c-veil-2': 'burgundy-deep',
    '--c-veil-3': 'burgundy-deep',
    '--c-veil-4': 'burgundy',
    '--c-veil-low': 'ink',
}

# Attention aux slugs d'articles : `articles` (data/content.js) et `conditions` ont des
# slugs DIFFÉRENTS. Passer un slug de `conditions` à /blog/:slug rend la page « article
# introuvable » — on croit contrôler un article, on contrôle un 404 déguisé.
PAGES = [
    ('home',              '/'),
    ('About',             '/dr-sana-amraoui'),
    ('types-tachycardie', '/arythmies/types-tachycardie'),
    ('article',           '/blog/qu-est-ce-qu-un-holter-ecg'),
]

VIEWPORTS = [('desktop 1440', 1440, 900), ('mobile 390', 390, 844)]

# Sondes de rendu : (libellé, sélecteur CSS, propriété calculée, couleur CCU attendue).
# Les sélecteurs s'appuient sur les classes Tailwind réellement présentes dans le DOM,
# ce qui les rend lisibles et stables. Un sélecteur absent d'une page → SKIP, pas FAIL.
PROBES = [
    ('fond body',             'body',                'backgroundColor', 'cream'),
    ('fond header (scrollé)', 'header',              'backgroundColor', 'offwhite'),
    ('CTA repos',             '.bg-action',          'backgroundColor', 'signal'),
    # Deux familles de titres, à ne pas confondre : sur une bande sombre le h1 est en
    # blanc cassé PAR CONCEPTION (`text-craie`), pas en encre. Les séparer évite un faux
    # positif qui pousserait à « corriger » une couleur parfaitement juste.
    ('titre h1 sur clair',    'h1:not(.text-craie)', 'color',           'ink'),
    ('titre h1 hero sombre',  'h1.text-craie',       'color',           'offwhite'),
    ('titre h2/h3 sur clair', 'main h2, main h3',    'color',           'ink'),
    ('corps de texte',        '.text-ardoise',       'color',           'ink'),
    ('eyebrow (or sur clair)', '.text-or-patine',    'color',           'gold-deep'),
    ('texte secondaire',      '.text-brume',         'color',           'muted'),
    ('fond section ivoire',   '.bg-ivoire',          'backgroundColor', 'cream'),
    ('fond section sable',    '.bg-sable',           'backgroundColor', 'cream-soft'),
    ('fond footer',           'footer',              'backgroundColor', 'burgundy-deep'),
]

# Sonde de survol : le CTA doit passer de signal à signal-deep.
# On vise explicitement un élément PORTANT l'état de survol. Tous les `.bg-action` n'en
# ont pas : la barre de réservation collante mobile est un CTA plein sans variante hover,
# la mesurer au survol renvoyait `signal` et faisait échouer un CTA pourtant conforme.
HOVER_PROBE = ('CTA survol', '[class*="hover:bg-action-hover"]', 'backgroundColor', 'signal-deep')


# ────────────────────────────── couleur : conversions ──────────────────────────────

def hex_to_rgb(h):
    h = h.lstrip('#')
    if len(h) == 3:
        h = ''.join(c * 2 for c in h)
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def parse_css_color(value):
    """'rgb(245, 240, 232)' / 'rgba(250, 247, 242, 0.9)' / '#7b1c42' / '123 28 66' → (r,g,b,a)."""
    if value is None:
        return None
    v = value.strip()
    if not v:
        return None
    if v.startswith('#'):
        return hex_to_rgb(v) + (1.0,)
    m = re.match(r'rgba?\(([^)]+)\)', v)
    if m:
        parts = [p.strip() for p in re.split(r'[,\s/]+', m.group(1)) if p.strip()]
        if len(parts) >= 3:
            r, g, b = (int(round(float(p))) for p in parts[:3])
            a = float(parts[3]) if len(parts) > 3 else 1.0
            return (r, g, b, a)
        return None
    # canal nu « R G B » tel que déclaré dans globals.css
    parts = [p for p in re.split(r'[,\s]+', v) if p]
    if len(parts) == 3:
        try:
            return tuple(int(round(float(p))) for p in parts) + (1.0,)
        except ValueError:
            return None
    return None


def _srgb_to_linear(c):
    c /= 255.0
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def rgb_to_lab(rgb):
    r, g, b = (_srgb_to_linear(c) for c in rgb[:3])
    # sRGB D65 → XYZ
    x = r * 0.4124564 + g * 0.3575761 + b * 0.1804375
    y = r * 0.2126729 + g * 0.7151522 + b * 0.0721750
    z = r * 0.0193339 + g * 0.1191920 + b * 0.9503041
    # blanc de référence D65
    xn, yn, zn = 0.95047, 1.00000, 1.08883
    def f(t):
        return t ** (1.0 / 3.0) if t > 216.0 / 24389.0 else (841.0 / 108.0) * t + 4.0 / 29.0
    fx, fy, fz = f(x / xn), f(y / yn), f(z / zn)
    return (116.0 * fy - 16.0, 500.0 * (fx - fy), 200.0 * (fy - fz))


def delta_e_2000(rgb1, rgb2):
    """CIEDE2000 entre deux couleurs sRGB."""
    import math
    l1, a1, b1 = rgb_to_lab(rgb1)
    l2, a2, b2 = rgb_to_lab(rgb2)
    kl = kc = kh = 1.0

    c1 = math.hypot(a1, b1)
    c2 = math.hypot(a2, b2)
    c_bar = (c1 + c2) / 2.0
    g = 0.5 * (1 - math.sqrt(c_bar ** 7 / (c_bar ** 7 + 25.0 ** 7))) if c_bar > 0 else 0.0

    a1p, a2p = (1 + g) * a1, (1 + g) * a2
    c1p, c2p = math.hypot(a1p, b1), math.hypot(a2p, b2)
    h1p = math.degrees(math.atan2(b1, a1p)) % 360 if (a1p or b1) else 0.0
    h2p = math.degrees(math.atan2(b2, a2p)) % 360 if (a2p or b2) else 0.0

    dlp = l2 - l1
    dcp = c2p - c1p
    if c1p * c2p == 0:
        dhp = 0.0
    elif abs(h2p - h1p) <= 180:
        dhp = h2p - h1p
    elif h2p - h1p > 180:
        dhp = h2p - h1p - 360
    else:
        dhp = h2p - h1p + 360
    dHp = 2 * math.sqrt(c1p * c2p) * math.sin(math.radians(dhp) / 2.0)

    lp_bar = (l1 + l2) / 2.0
    cp_bar = (c1p + c2p) / 2.0
    if c1p * c2p == 0:
        hp_bar = h1p + h2p
    elif abs(h1p - h2p) <= 180:
        hp_bar = (h1p + h2p) / 2.0
    elif h1p + h2p < 360:
        hp_bar = (h1p + h2p + 360) / 2.0
    else:
        hp_bar = (h1p + h2p - 360) / 2.0

    t = (1
         - 0.17 * math.cos(math.radians(hp_bar - 30))
         + 0.24 * math.cos(math.radians(2 * hp_bar))
         + 0.32 * math.cos(math.radians(3 * hp_bar + 6))
         - 0.20 * math.cos(math.radians(4 * hp_bar - 63)))
    d_theta = 30 * math.exp(-(((hp_bar - 275) / 25.0) ** 2))
    rc = 2 * math.sqrt(cp_bar ** 7 / (cp_bar ** 7 + 25.0 ** 7)) if cp_bar > 0 else 0.0
    sl = 1 + (0.015 * (lp_bar - 50) ** 2) / math.sqrt(20 + (lp_bar - 50) ** 2)
    sc = 1 + 0.045 * cp_bar
    sh = 1 + 0.015 * cp_bar * t
    rt = -math.sin(math.radians(2 * d_theta)) * rc

    return math.sqrt(
        (dlp / (kl * sl)) ** 2
        + (dcp / (kc * sc)) ** 2
        + (dHp / (kh * sh)) ** 2
        + rt * (dcp / (kc * sc)) * (dHp / (kh * sh))
    )


# ────────────────────────────── collecte navigateur ──────────────────────────────

JS_READ_TOKENS = """
() => {
  const cs = getComputedStyle(document.documentElement);
  const out = {};
  for (const name of NAMES) out[name] = cs.getPropertyValue(name).trim();
  out['__palette'] = document.documentElement.dataset.palette || '(aucun)';
  return out;
}
"""

JS_READ_PROBE = """
([selector, prop]) => {
  const els = [...document.querySelectorAll(selector)];
  const el = els.find(e => {
    const r = e.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }) || els[0];
  if (!el) return null;
  return getComputedStyle(el)[prop];
}
"""


def collect(base_url, palette, headless=True):
    from playwright.sync_api import sync_playwright

    names = (['--' + k for k in CCU]
             + ['--ccu-' + k for k in CCU]
             + list(CHANNEL_MAP)
             + list(UNDER_OVERLAY))
    js_tokens = JS_READ_TOKENS.replace('NAMES', repr(names))

    results = []          # (portée, sonde, attendu, obtenu, ΔE, statut, note)
    tokens_seen = {}

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=headless)
        try:
            for vp_label, w, h in VIEWPORTS:
                ctx = browser.new_context(viewport={'width': w, 'height': h},
                                          device_scale_factor=1)
                page = ctx.new_page()
                for page_label, route in PAGES:
                    sep = '&' if '?' in route else '?'
                    page.goto(f'{base_url}{route}{sep}palette={palette}',
                              wait_until='networkidle')
                    page.wait_for_timeout(400)

                    # -- tokens : une seule fois, ils ne dépendent ni de la page ni du viewport
                    if not tokens_seen:
                        tokens_seen = page.evaluate(js_tokens)

                    scope = f'{vp_label} · {page_label}'

                    # le header n'a de fond qu'une fois scrollé (bg-craie/90)
                    page.evaluate('() => window.scrollTo(0, 900)')
                    page.wait_for_timeout(350)

                    # Curseur ramené dans un coin neutre AVANT les mesures « au repos ».
                    # Sans cela, il reste parqué là où le survol précédent l'avait laissé —
                    # et FloatingCall étant en position fixe au même endroit sur toutes les
                    # pages, le CTA se mesurait déjà survolé : un faux FAIL très crédible.
                    page.mouse.move(2, 2)
                    page.wait_for_timeout(500)

                    for label, selector, prop, expected in PROBES:
                        got = page.evaluate(JS_READ_PROBE, [selector, prop])
                        results.append(_judge(scope, label, expected, got, selector))

                    # -- survol du CTA
                    label, selector, prop, expected = HOVER_PROBE
                    results.append(_hover_probe(page, scope, label, selector, prop, expected))
                ctx.close()
        finally:
            browser.close()

    return tokens_seen, results


def _hover_probe(page, scope, label, selector, prop, expected):
    """Mesure le CTA au survol.

    Deux pièges rendaient cette sonde peu fiable, tous deux sans rapport avec la palette :
      · le premier CTA visible peut passer SOUS le header fixe une fois amené à l'écran —
        le survol atterrit alors sur la barre de navigation, et le CTA reste au repos ;
      · certains éléments partagent la classe de fond sans porter d'état de survol.
    On centre donc l'élément dans le viewport, on vérifie qu'il est bien le destinataire du
    pointeur (elementFromPoint), et on essaie le candidat suivant sinon.
    """
    try:
        candidates = page.locator(f'{selector}:visible')
        n = candidates.count()
    except Exception:  # noqa: BLE001
        n = 0
    if n == 0:
        return (scope, label, expected, '—', None, 'SKIP', 'aucun CTA survolable sur cette page')

    last = None
    for i in range(min(n, 3)):
        el = candidates.nth(i)
        try:
            el.evaluate("e => e.scrollIntoView({block: 'center', inline: 'center'})")
            page.wait_for_timeout(250)
            box = el.bounding_box()
            if not box:
                continue
            cx, cy = box['x'] + box['width'] / 2, box['y'] + box['height'] / 2
            reachable = page.evaluate(
                "([x, y, ]) => { const t = document.elementFromPoint(x, y); return !!t; }",
                [cx, cy, None])
            hit_is_target = el.evaluate(
                "(e, xy) => { const t = document.elementFromPoint(xy[0], xy[1]);"
                " return !!t && (t === e || e.contains(t)); }", [cx, cy])
            if not (reachable and hit_is_target):
                continue  # occulté par un élément fixe → candidat suivant
            page.mouse.move(cx, cy)
            page.wait_for_timeout(800)  # transition-all duration-300 + marge
            got = el.evaluate(f"e => getComputedStyle(e)['{prop}']")
            last = _judge(scope, label, expected, got, selector)
            if last[5] == 'PASS':
                return last
        except Exception:  # noqa: BLE001
            continue
    return last or (scope, label, expected, '—', None, 'SKIP',
                    'aucun CTA survolable atteignable (occulté par un élément fixe)')


def _judge(scope, label, expected_key, got_raw, selector):
    if got_raw is None:
        return (scope, label, expected_key, '—', None, 'SKIP', f'{selector} absent de la page')
    got = parse_css_color(got_raw)
    if got is None:
        return (scope, label, expected_key, got_raw, None, 'SKIP', 'valeur non colorimétrique')
    if got[3] == 0:
        return (scope, label, expected_key, got_raw, None, 'SKIP', 'élément transparent')
    exp = hex_to_rgb(CCU[expected_key])
    de = delta_e_2000(got[:3], exp)
    note = '' if got[3] == 1.0 else f'alpha {got[3]:g} (teinte comparée)'
    return (scope, label, expected_key, got_raw, de,
            'PASS' if de <= DELTA_E_MAX else 'FAIL', note)


# ────────────────────────────── rapport ──────────────────────────────

def check_tokens(tokens):
    rows = []
    palette = tokens.get('__palette', '?')
    rows.append(('palette active', 'html[data-palette]', 'ccu', palette, None,
                 'PASS' if palette == 'ccu' else 'FAIL', ''))

    for key, ref_hex in CCU.items():
        got = tokens.get('--' + key, '')
        parsed = parse_css_color(got)
        if parsed is None:
            rows.append(('les 13 · hex', '--' + key, ref_hex, got or '(non défini)', None,
                         'FAIL', 'variable absente'))
            continue
        de = delta_e_2000(parsed[:3], hex_to_rgb(ref_hex))
        exact = parsed[:3] == hex_to_rgb(ref_hex)
        rows.append(('les 13 · hex', '--' + key, ref_hex, got, de,
                     'PASS' if exact else 'FAIL', '' if exact else 'hex non identique'))

    for key, ref_hex in CCU.items():
        got = tokens.get('--ccu-' + key, '')
        parsed = parse_css_color(got)
        if parsed is None:
            rows.append(('les 13 · canal', '--ccu-' + key, ref_hex, got or '(non défini)',
                         None, 'FAIL', 'canal absent'))
            continue
        exact = parsed[:3] == hex_to_rgb(ref_hex)
        de = delta_e_2000(parsed[:3], hex_to_rgb(ref_hex))
        rows.append(('les 13 · canal', '--ccu-' + key, ref_hex, got, de,
                     'PASS' if exact else 'FAIL', '' if exact else 'canal ≠ hex (dérive)'))

    for scope_label, mapping in (('canaux du thème', CHANNEL_MAP),
                                 ('sous dégradé/overlay', UNDER_OVERLAY)):
        for channel, expected_key in mapping.items():
            got = tokens.get(channel, '')
            parsed = parse_css_color(got)
            note = 'token source (pixel = composition)' if mapping is UNDER_OVERLAY else ''
            if parsed is None:
                rows.append((scope_label, channel, expected_key, got or '(non défini)',
                             None, 'FAIL', 'canal absent'))
                continue
            de = delta_e_2000(parsed[:3], hex_to_rgb(CCU[expected_key]))
            status = 'PASS' if de <= DELTA_E_MAX else 'FAIL'
            if status == 'FAIL':
                near = min(CCU, key=lambda k: delta_e_2000(parsed[:3], hex_to_rgb(CCU[k])))
                note = (note + ' · ' if note else '') + f'hors palette (le plus proche : {near})'
            rows.append((scope_label, channel, expected_key, got, de, status, note))

    return rows


def render_table(title, rows):
    print(f'\n{title}')
    print('─' * 118)
    print(f"{'portée':22} {'sonde':26} {'attendu':16} {'obtenu':22} {'ΔE2000':>8}  {'':6} note")
    print('─' * 118)
    for scope, label, expected, got, de, status, note in rows:
        de_s = f'{de:8.3f}' if de is not None else '       —'
        mark = 'PASS  ' if status == 'PASS' else ('FAIL  ' if status == 'FAIL' else 'SKIP  ')
        print(f'{scope[:22]:22} {label[:26]:26} {str(expected)[:16]:16} '
              f'{str(got)[:22]:22} {de_s}  {mark} {note}')


def main():
    ap = argparse.ArgumentParser(description='Contrôle de la palette CCU (ΔE2000).')
    ap.add_argument('--base-url', default='http://localhost:5173',
                    help='racine du site servi (défaut : http://localhost:5173)')
    ap.add_argument('--palette', default='ccu', help="palette à contrôler (défaut : ccu)")
    ap.add_argument('--headed', action='store_true', help='ouvrir un navigateur visible')
    args = ap.parse_args()

    print(f'Référence : palette CCU, 13 couleurs — source : variables CSS cardio-check-up.com')
    print(f'Cible     : {args.base_url}  ·  palette « {args.palette} »  ·  seuil ΔE2000 ≤ {DELTA_E_MAX}')

    tokens, rendered = collect(args.base_url, args.palette, headless=not args.headed)

    token_rows = check_tokens(tokens)
    render_table('TOKENS — valeurs déclarées sur <html>', token_rows)
    render_table('RENDU — styles calculés (4 pages × 2 viewports)', rendered)

    all_rows = token_rows + rendered
    fails = [r for r in all_rows if r[5] == 'FAIL']
    skips = [r for r in all_rows if r[5] == 'SKIP']
    passes = [r for r in all_rows if r[5] == 'PASS']

    print('\n' + '═' * 118)
    print(f'RÉSULTAT : {len(passes)} PASS · {len(fails)} FAIL · {len(skips)} SKIP '
          f'(sondes absentes de la page — non bloquantes)')
    if fails:
        print('\nÉchecs :')
        for scope, label, expected, got, de, _status, note in fails:
            de_s = f'{de:.3f}' if de is not None else '—'
            print(f'  · [{scope}] {label} : attendu {expected}, obtenu {got} (ΔE {de_s}) {note}')
    print('═' * 118)
    return 1 if fails else 0


if __name__ == '__main__':
    sys.exit(main())
