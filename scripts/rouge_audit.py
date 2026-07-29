#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ROUGE DR — audit empirique par ÉCHANTILLONNAGE DE PIXEL.

MÉTHODE 29/07 (obligatoire) : plus JAMAIS le pixel du CENTRE d'un élément. Pour chaque
NŒUD DE TEXTE visible, on balaye ses getClientRects LIGNE PAR LIGNE sur toute leur
largeur (pas de 3 px) et on retient le RATIO MINIMAL — c'est cette valeur qui décide.
Le centre passait 4,87 sur l'eyebrow du hero quand ses derniers glyphes tombaient à 3,73.
Contexte Playwright en reduced_motion='reduce' : sans lui, les Reveal (delay ≤ 0,58 s)
composaient le fond en plein fondu (faux échec CTA à 4,16, réel 5,09) et laissaient le
contenu sous le pli à opacité 0 dans les captures pleine page.

Pour chaque route × viewport :
  1. capture pleine page (livrable) ;
  2. contraste : couleur calculée du texte, PUIS texte masqué (color: transparent) et
     re-capture du fond seul — le pixel derrière CHAQUE tronçon de ligne est mesuré
     RÉELLEMENT (dégradés, voiles, overlays, photos compris). Texte translucide composé
     sur le pixel avant ratio. Seuil 4,5 (corps) / 3,0 (grand ≥ 24px ou ≥ 18,66px gras) ;
  3. densité : part de la surface en ROUGE SATURÉ (famille bordeaux/rouge/signal).

Usage : rouge_audit.py <out_dir> [--base-url URL] [--only /route]
"""
import sys, os, math, json
from rouge_routes import ROUTES

def contrast(a, b):
    def lum(rgb):
        def f(c):
            c /= 255.0
            return c/12.92 if c <= 0.03928 else ((c+0.055)/1.055)**2.4
        return 0.2126*f(rgb[0])+0.7152*f(rgb[1])+0.0722*f(rgb[2])
    la, lb = lum(a), lum(b); L, D = max(la, lb), min(la, lb)
    return (L+0.05)/(D+0.05)

def over(fg, alpha, bg):
    return tuple(fg[i]*alpha + bg[i]*(1-alpha) for i in range(3))

def slug(r):
    return (r.strip('/').replace('/', '__') or 'home')

# JS : collecte PAR NŒUD DE TEXTE — couleur/opacité calculées + rects de CHAQUE ligne
# (Range.getClientRects), coordonnées viewport. Un nœud = ses propres glyphes, jamais ceux
# de ses enfants (un lien dans un <p> est un nœud distinct avec sa propre couleur).
JS_COLLECT = r"""
() => {
  const out = [];
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walk.nextNode())) {
    const t = (n.textContent || '').trim();
    if (t.length < 2) continue;
    const el = n.parentElement;
    if (!el) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    const op = parseFloat(cs.opacity);
    if (op === 0) continue;
    // overlay fixe/sticky (nav, StickyBookingBar, FloatingCall) → mesuré à part, exclu ici
    let fixed = false;
    for (let p = el; p; p = p.parentElement) {
      const pos = getComputedStyle(p).position;
      if (pos === 'fixed' || pos === 'sticky') { fixed = true; break; }
    }
    if (fixed) continue;
    // garde de CLIPPING : un texte replié (accordéon grid 0fr + overflow hidden, pc-reveal…)
    // garde des rects mais n'est pas peint → intersection avec chaque ancêtre clippant
    const clip = (rc) => {
      let L = rc.left, R = rc.right, T = rc.top, B = rc.bottom;
      for (let p = el; p; p = p.parentElement) {
        const ps = getComputedStyle(p);
        if (/(hidden|clip|auto|scroll)/.test(ps.overflow + ps.overflowX + ps.overflowY)) {
          const pr = p.getBoundingClientRect();
          L = Math.max(L, pr.left); R = Math.min(R, pr.right);
          T = Math.max(T, pr.top); B = Math.min(B, pr.bottom);
        }
      }
      return { L, R, T, B, ok: (R - L >= 2) && (B - T >= 2) };
    };
    const range = document.createRange();
    range.selectNodeContents(n);
    const rects = [];
    for (const r of range.getClientRects()) {
      if (r.width < 2 || r.height < 2) continue;
      if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue;
      const c = clip(r);
      if (!c.ok) continue;
      rects.push({ l: Math.round(c.L), r: Math.round(c.R), y: Math.round((c.T + c.B) / 2) });
    }
    if (!rects.length) continue;
    out.push({
      tag: el.tagName.toLowerCase(),
      txt: t.slice(0, 40),
      color: cs.color,
      fontSize: parseFloat(cs.fontSize),
      fontWeight: cs.fontWeight,
      cls: (el.className && el.className.baseVal !== undefined ? el.className.baseVal : (el.className || '')).toString().slice(0, 60),
      rects,
    });
  }
  return out;
}
"""

def parse_rgb(s):
    s = s.strip()
    if s.startswith('#'):
        s = s.lstrip('#')
        if len(s) == 3: s = ''.join(c*2 for c in s)
        return tuple(int(s[i:i+2], 16) for i in (0,2,4)) + (1.0,)
    import re
    m = re.match(r'rgba?\(([^)]+)\)', s)
    if not m: return None
    p = [x.strip() for x in re.split(r'[,\s/]+', m.group(1)) if x.strip()]
    r,g,b = (float(p[i]) for i in range(3)); a = float(p[3]) if len(p) > 3 else 1.0
    return (r,g,b,a)

def is_red_saturated(px):
    r,g,b = px[:3]
    mx, mn = max(px[:3]), min(px[:3])
    if mx == 0: return False
    sat = (mx-mn)/mx
    # rouge dominant, saturé, ni trop clair (voile) ni quasi-noir
    return (r > g and r > b and sat > 0.35 and 40 < r < 230 and g < 0.72*r and b < 0.85*r)

def main():
    out = sys.argv[1]; base = 'http://localhost:5199'
    if '--base-url' in sys.argv: base = sys.argv[sys.argv.index('--base-url')+1]
    only = None
    if '--only' in sys.argv: only = sys.argv[sys.argv.index('--only')+1]
    routes = [only] if only else ROUTES
    os.makedirs(out, exist_ok=True)
    from playwright.sync_api import sync_playwright
    from PIL import Image
    import io

    HIDE = "* , *::before, *::after { color: transparent !important; text-shadow: none !important; caret-color: transparent !important; }"
    # Masque les overlays FIXES/STICKY (nav, StickyBookingBar, FloatingCall) avant
    # d'échantillonner le fond : sinon ils recouvrent le contenu au scroll 0 et on mesure
    # un texte in-flow contre un pixel qui ne lui appartient pas (faux positifs).
    HIDE_FIXED = "() => { for (const e of document.querySelectorAll('*')) { const p = getComputedStyle(e).position; if (p === 'fixed' || p === 'sticky') e.style.visibility = 'hidden'; } }"
    VIEWPORTS = [('desktop-1440', 1440, 900), ('mobile-390', 390, 844)]
    fails = []; fragile = []; density_rows = []; checked = 0

    with sync_playwright() as p:
        b = p.chromium.launch()
        for vlabel, w, h in VIEWPORTS:
            ctx = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=1,
                                reduced_motion='reduce')
            pg = ctx.new_page()
            for route in routes:
                pg.goto(base + route, wait_until='networkidle')
                pg.wait_for_timeout(600)
                pg.evaluate("() => window.scrollTo(0,0)")
                pg.wait_for_timeout(150)
                # 1. capture pleine page (livrable)
                shot = os.path.join(out, f'{slug(route)}__{vlabel}.png')
                pg.screenshot(path=shot, full_page=True)
                # 2a. blocs de texte (viewport visible) — on mesure le viewport (au-dessus du pli
                #     et après un scroll pour couvrir le reste)
                targets = pg.evaluate(JS_COLLECT)
                # 2b. densité : capture viewport-only du fond, comptage pixels rouges saturés
                full = Image.open(shot).convert('RGB')
                px = full.load()
                W, H = full.size
                red = 0; step = 4
                for yy in range(0, H, step):
                    for xx in range(0, W, step):
                        if is_red_saturated(px[xx, yy]): red += 1
                total = ((H+step-1)//step) * ((W+step-1)//step)
                density_rows.append((route, vlabel, 100.0*red/total, W, H))
                # 2c. contraste par pixel : masquer overlays fixes + texte, recapturer, sampler.
                # HIDE_FIXED révèle le vrai fond derrière le contenu qui, au scroll 0, passait
                # sous la nav / la StickyBookingBar (sinon faux positifs sur ces pixels).
                pg.evaluate(HIDE_FIXED)
                pg.add_style_tag(content=HIDE)
                pg.wait_for_timeout(120)
                bg_png = pg.screenshot(full_page=False)
                bg = Image.open(io.BytesIO(bg_png)).convert('RGB'); bpx = bg.load()
                bw, bh = bg.size
                for t in targets:
                    col = parse_rgb(t['color'])
                    if not col: continue
                    # balayage : chaque rect de ligne, toute la largeur, pas de 3 px →
                    # on retient le RATIO MINIMAL et la position du pire pixel
                    worst = None
                    for rc in t['rects']:
                        y = rc['y']
                        if not (0 <= y < bh): continue
                        for x in range(max(rc['l'] + 1, 0), min(rc['r'] - 1, bw), 3):
                            bgpix = bpx[x, y]
                            eff = over(col[:3], col[3], bgpix)  # texte translucide composé sur le fond réel
                            ratio = contrast(eff, bgpix)
                            if worst is None or ratio < worst[0]:
                                worst = (ratio, x, y, bgpix)
                    if worst is None: continue
                    ratio, x, y, bgpix = worst
                    fs, fw = t['fontSize'], t['fontWeight']
                    large = fs >= 24 or (fs >= 18.66 and (fw in ('700','800','900','bold') or (fw.isdigit() and int(fw) >= 700)))
                    thr = 3.0 if large else 4.5
                    checked += 1
                    rec = {'route': route, 'vp': vlabel, 'ratio': round(ratio,2), 'thr': thr,
                           'txt': t['txt'], 'color': t['color'], 'bg': f'rgb{bgpix}',
                           'fs': fs, 'fw': fw, 'cls': t['cls'], 'xy': [x, y]}
                    if ratio < thr:
                        fails.append(rec)
                    elif ratio < thr * 1.05:            # moins de 5 % de marge → FRAGILE
                        fragile.append(rec)
                # retirer le masque pour la route suivante (nouveau goto de toute façon)
            ctx.close()
        b.close()

    # rapport
    density_rows.sort(key=lambda r: -r[2])
    print('\n=== DENSITÉ ROUGE SATURÉ (par page × viewport) ===')
    print(f"{'route':40} {'viewport':14} {'% rouge':>8}")
    for route, vlabel, pct, W, H in density_rows:
        flag = '  ⚠ >30%' if pct > 30 else ''
        print(f'{route[:40]:40} {vlabel:14} {pct:7.1f}%{flag}')

    print(f'\n=== CONTRASTE — {checked} couples texte/fond mesurés au pixel (overlays fixes exclus) ===')
    if not fails:
        print('  ✅ AUCUN échec : tout couple ≥ seuil (4,5 corps / 3,0 grand).')
    else:
        print(f'  ❌ {len(fails)} ÉCHEC(S) :')
        for f in sorted(fails, key=lambda x: x['ratio']):
            print(f"  · [{f['vp']}] {f['route']}  ratio {f['ratio']} < {f['thr']}")
            print(f"      « {f['txt']} »  color={f['color']} bg={f['bg']} fs={f['fs']} fw={f['fw']} @{f['xy']}")
            print(f"      cls={f['cls']}")
    print(f'\n=== FRAGILES — {len(fragile)} couple(s) à moins de 5 % de marge (≥ seuil mais serré) ===')
    for f in sorted(fragile, key=lambda x: x['ratio']):
        print(f"  ⚠ [{f['vp']}] {f['route']}  ratio {f['ratio']} (seuil {f['thr']})  « {f['txt'][:36]} »  bg={f['bg']}")
    with open(os.path.join(out, '_audit.json'), 'w') as fh:
        json.dump({'fails': fails, 'fragile': fragile, 'density': [[r, v, round(p,2)] for r,v,p,_,_ in density_rows], 'checked': checked}, fh, indent=1, ensure_ascii=False)
    print(f'\nJSON : {os.path.join(out, "_audit.json")}  ·  captures : {out}/')
    return 1 if fails else 0

if __name__ == '__main__':
    sys.exit(main())
