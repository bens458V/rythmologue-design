# RAPPORT — ROUGE DR #862634, propagation sur tout le site

**Worktree jetable** `../rythmologue-rouge` · branche `test/rouge-862634` (depuis `bens/polish-v2.5` @ f0ae354).
**Localhost uniquement** (`:5199`). **Aucun commit, aucun push, aucun vercel.** À reviewer sur localhost avant toute suite.

---

## 0. La couleur — provenance consignée

`ROUGE_DR = #862634` (rgb 134 38 52), validé par la Dr Amraoui le 27/07, relevé dans la
zone **non dégradée** du hero.

Vérifié au calcul (CIEDE2000, même moteur que `color-check.py`) :

| Étape | Valeur |
|---|---|
| burgundy `#7b1c42` fondu vers signal-deep `#a93226` à **38 %** | `#8c2437` |
| ΔE2000( `#8c2437`, relevé `#862634` ) | **1,44** |

Donc **aucun hex hors système CCU n'est introduit** : `#862634` est un **palier interne** de la
palette (burgundy → signal-deep). Nearest CCU token = `burgundy` (ΔE 8,45). Défini une seule fois
dans `globals.css`, réutilisé partout par variable.

---

## 1. Fichiers touchés (6, tous hors gel) + gel vérifié

```
 src/styles/globals.css                 +56  ← 4 dérivations + remap rôles + .bandeau-rouge
 src/components/ui/PageHero.jsx           9  ← bandeau
 src/components/layout/Footer.jsx        15  ← bandeau + verrou substrat 5a
 src/components/ui/InlineCTA.jsx          2  ← bandeau
 src/pages/Home.jsx                      11  ← bandeau CTA final
 src/components/layout/FloatingCall.jsx   5  ← liseré 5b
```

**GELÉS byte-identiques (SHA-256 inchangés vs baseline)** :
`App.jsx`, `site.js`, `content.js`, `Seo.jsx`, `vercel.json` — ✅ confirmé.
Tête de branche toujours `f0ae354` — **aucun commit**.

---

## 2. Inventaire AVANT modification (par rôle)

Presque tout le rouge du site transite par des **canaux CSS** (`--c-*`), pas par des hex en dur —
l'inventaire porte donc sur les canaux + leurs points d'usage Tailwind.

### BANDEAU — fond pleine largeur sombre portant du texte clair (porte texte : O)
| Fichier·ligne | Classe / var | Token actuel | → devient |
|---|---|---|---|
| PageHero.jsx:14 | `--c-hero-g1..g4` (style) | ink→bd→bd→**burgundy** | **--rouge-bandeau** |
| Home.jsx:207 | `bg-hero-home` + `--c-veil-1..4` | bd + ink/bd/bd/**burgundy** | veil-4 → **--rouge-clair** |
| Home.jsx:574 | `from-encre to-bordeaux` | bd → **burgundy** | **--rouge-bandeau** |
| InlineCTA.jsx:9 | `from-bordeaux to-encre` | **burgundy** → bd | **--rouge-bandeau** |
| Footer.jsx:29 | `bg-encre` | burgundy-deep | **--rouge-bandeau** (corps verrouillé bd, cf §5a) |
| Home.jsx:166,364,412,430,518 | `from-encre to-encre-nuit` | bd→ink | inchangé (bande sombre neutre, hors rouge) |

### SURFACE — fond clair portant du texte foncé (porte texte : O)
| Fichier·ligne | Classe | Token | → |
|---|---|---|---|
| globals.css `body` + `bg-ivoire`/`bg-sable` | fond de section | cream / cream-soft | **--rouge-voile** / **--rouge-voile-plus** |
| Blog.jsx:36 | `bg-bordeaux text-craie` (filtre actif) | burgundy | **--rouge** (aplat) |
| Article.jsx:39 | `bg-bordeaux/5` (callout) | burgundy | **--rouge** @5 % |
| FibrillationAtriale.jsx:176 · Ablation.jsx:111 | `bg-bordeaux/[0.04]` | burgundy | **--rouge** @4 % |
| Home.jsx:498 · Blog.jsx:52 · Ablation.jsx:167 | `bg-bordeaux/10..12` (badges) | burgundy | **--rouge** @10-12 % |
| `bg-creme` (carte lecteur vidéo) | offwhite | offwhite | **inchangé** (les cartes ressortent sur le voile) |

### TRAIT — filet, bordure, cadre premium, tracé ECG, icône, puce, overlay (porte texte : N)
| Point d'usage | Token | → |
|---|---|---|
| `border-bordeaux/{12,15,20,25,40}` (×22) | burgundy | **--rouge** |
| `.frame-premium` bordure dégradée (bordeaux-glow→or) | burgundy-glow | **--rouge** |
| `.bg-ivoire-halo` (bordeaux @5 %) | burgundy | **--rouge** |
| `boxShadow warm` (`--c-shadow-warm`) | burgundy | **--rouge** |
| tracé ECG `petrole`/`--color-bordeaux` | burgundy | **--rouge** |
| Article.jsx:21 puce · YouTubeEmbed.jsx:107 play `bg-bordeaux/90` | burgundy | **--rouge** |
| `::selection`, `:focus-visible` outline, `.link-underline` | burgundy | **--rouge** |

### TEXTE — titres, liens, accents sur fond clair (porte texte : O)
| Point d'usage | Token | → |
|---|---|---|
| `text-bordeaux` (×52 : liens, accents, prix, chevrons) | burgundy | **--rouge** (8,40:1 sur offwhite) |
| `text-petrole` (×1) | burgundy | **--rouge** |

### CTA signal — NON touché (cf §5b)
`bg-action`/`text-action`/`border-action` (×11) = `signal #c0392b` / `signal-deep #a93226`.
Hex **inchangés** ; `color-check` les voit PASS.

---

## 3. Les 4 dérivations (définies UNE fois dans `globals.css`, bloc CCU)

| Var | Valeur exacte | Alpha | Rôle |
|---|---|---|---|
| `--rouge` | `#862634` (canal `134 38 52`) | 1 (modulé au point d'usage) | aplat : titres, filets, bordures, icônes, ECG, petites surfaces, texte sur clair |
| `--rouge-bandeau` | `linear-gradient(157deg, burgundy-deep 0%, burgundy-deep 46%, #862634 100%)` | — | hero, bandeau CTA, footer — **un seul angle** |
| `--rouge-voile` | `#f1e6e3` (`241 230 227`) = `#862634` @ **8 %** sur offwhite | — | fonds de sections de contenu |
| `--rouge-voile-plus` | `#eee2df` (`238 226 223`) = @ **10 %** | — | section alternée (rythme 2 tons) |
| `--rouge-clair` | `= --rouge` posé à **≤0,20** sur la photo | ≤0,20 | côté clair du hero (extrémité `--c-veil-4`) |

**Voile — test 6/8/10 %** (chroma Lab, « vire rosé » = chroma qui grimpe / hue qui bascule vers le rouge) :

| % | hex | chroma | vs crème CCU (chroma 4,5 / hue 86°) | retenu |
|---|---|---|---|---|
| 6 % | `#f3eae7` | 3,6 | hue 45° | alternative « la moins rosée » |
| **8 %** | `#f1e6e3` | **4,3** | hue 41° ≈ chroma crème | **oui (nominal)** |
| 10 % | `#eee2df` | 4,6 | hue 39° — vire rosé | section alternée seulement |

**--rouge-clair — contrainte dure vérifiée** : au-delà de ~25 % d'éclaircissement, l'offwhite tombe
sous AA (4,24:1). Cette zone (extrémité claire du voile hero home, `--c-veil-4` posé à 0,20→0) **ne
porte aucun texte** — vérifié par échantillonnage du pixel derrière chaque bloc de texte du hero
home (le texte vit sur la moitié dense ink/burgundy-deep, `--c-veil-1..3`, inchangée).

---

## 4. Application

- Canaux d'identité rouge (`--c-bordeaux`, `-soft`, `-glow`, `--c-shadow-warm`, `--c-hero-g4`,
  `--c-veil-4`) → `--rouge` / `--rouge-clair`. Réskin automatique des 52 `text-bordeaux`, bordures,
  halos, ECG, `::selection`, focus, `.link-underline`, `.frame-premium` — **sans toucher un seul
  composant** (le mécanisme canal→Tailwind de CCU fait tout).
- `--c-bordeaux-deep` **reste** `burgundy-deep` (ancre sombre du bandeau).
- Fonds de section (`--c-ivoire`/`--c-sable` + `body`) → **voile**. Les cartes (`--c-craie*`,
  `--c-creme`) restent offwhite → elles ressortent sur le voile.
- Bandeaux → `.bandeau-rouge { background: var(--rouge-bandeau) }`, **une seule définition, un seul
  angle** ; aucun dégradé rouge écrit en dur ne subsiste dans les composants.

---

## 5. Les deux points durs

### 5a — OR SUR ROUGE (gold #c9a96e sur #862634 = **4,01:1**, sous AA corps)

En CCU, `gold`, `or-clair`, `or-soft` valent **tous** `#c9a96e` ; `gold-deep`/`or-patine` = `#7a5d28`
(1,46:1 sur rouge, pire). **Il n'existe donc aucune nuance d'or CCU lisible sur #862634** → la seule
issue conforme est de **déplacer le substrat** (jamais inventer un or).

Le bandeau est construit pour ça : `burgundy-deep` domine (0→46 %), l'or vit sur la moitié sombre
(**5,97:1**), le rouge ne peint que le pied où seul l'offwhite passe (8,40:1).

**Les 3 correctifs v2.9 repassés + toute paire or/rouge née de ce run :**

| Emplacement | Traitement | Ratio or |
|---|---|---|
| CTA final Home (eyebrow or) | eyebrow sur la moitié `burgundy-deep` du bandeau | **5,97:1** ✅ |
| « carte Doctolib » (Home.jsx:158, `encre→nuit`) | substrat inchangé par ce run (bande sombre neutre) | gold/burgundy-deep 5,97 · gold/ink 7,54 ✅ |
| Liens footer au survol (`hover:text-or-clair`) + eyebrows footer | corps footer **verrouillé sur `bg-encre`** (burgundy-deep) | **5,97:1** ✅ |
| CategoryDropdown ouvert (`text-or-patine`) | sur carte claire (hors rouge), inchangé | gold-deep/cream 5,4 ✅ |
| **Nouveau** : eyebrow PageHero (`text-or-clair`) | haut du bandeau = burgundy-deep | **5,97:1** ✅ |
| **Nouveau** : QR footer « Votre avis compte » (gold-soft) | dans le corps verrouillé `bg-encre` | **5,97:1** ✅ |

→ **Aucune paire or/rouge sous AA ne subsiste.** Aucune nuance d'or inventée.

### 5b — CTA SUR ROUGE (signal #c0392b sur #862634 = **1,65:1**, le bouton se fond)

Hex `signal` **non touché** (color-check PASS). Constat après cartographie : **aucun CTA signal
primaire ne se pose sur un aplat rouge** —

- CTA hero home (`bg-action`) → sur le voile dense ink/burgundy-deep (substrat inchangé) ;
- CTA nav au-dessus du hero → **bouton craie** (crème), pas signal ;
- bandeaux CTA (InlineCTA, CTA final) → boutons **crème/invert**, pas signal.

**Seule adjacence réelle** : `FloatingCall` (bouton signal flottant) passe au-dessus du footer rouge.
**Traitement retenu : liséré craie** (`ring-2 ring-craie/80`).

| Couple | Ratio |
|---|---|
| bouton signal / footer rouge (fond) | 1,65:1 (se fondrait) |
| **liséré craie / rouge (bord de séparation retenu)** | **8,40:1** ✅ |
| icône craie / bouton signal (interne, inchangé) | 5,09:1 ✅ |

---

## 6. Garde-fou densité (rouge saturé, desktop 1440, page entière)

**14 pages > 30 %.** MAIS comparaison A/B avec la baseline v2.9 (worktree `rythmologue-design`,
même code, non touché) : **densité identique à ±0,1 % sur chaque page.**

→ Ce run a changé la **teinte** du rouge (burgundy → rouge), **pas sa couverture**. Les pages
>30 % l'étaient déjà en v2.9. **Section responsable : les bandeaux structurels PageHero + Footer**
(présents sur chaque page ; sur les pages courtes — légal, blog index — ils occupent l'essentiel
de la surface). Les sections de contenu utilisent le **voile**, non compté comme saturé.
**Non corrigé (consigne §6) — remonté pour arbitrage.**

| % rouge | page | v2.9 | Δ |
|---|---|---|---|
| 66,1 % ⚠ | /mentions-legales | 66,1 | +0,0 |
| 66,0 % ⚠ | /politique-confidentialite | 66,0 | +0,0 |
| 62,0 % ⚠ | /blog | 62,0 | +0,0 |
| 44,0 % ⚠ | /prevention | 44,0 | +0,0 |
| 43,5 % ⚠ | /arythmies | 43,5 | +0,0 |
| 41,3 % ⚠ | /arythmies/palpitations | 41,2 | +0,1 |
| 40,8 % ⚠ | /montres-connectees-telesuivi | 40,8 | +0,0 |
| 40,2 % ⚠ | /cardio-check-up | 40,1 | +0,1 |
| 39,4 % ⚠ | / (home) | 39,3 | +0,1 |
| 38,0 % ⚠ | /arythmies/types-tachycardie | 38,0 | +0,0 |
| 37,3 % ⚠ | /traitements/pacemaker | 37,3 | +0,0 |
| 37,2 % ⚠ | /traitements/defibrillateur | 37,2 | +0,0 |
| 34,5 % ⚠ | /arythmies/holter-implantable | 34,5 | +0,0 |
| 34,2 % ⚠ | /dr-sana-amraoui | 34,2 | +0,0 |
| 21,0–29,9 % | 7 autres pages (contenu long) | idem | ±0,1 |

*Note méthode : le détecteur compte comme « rouge saturé » la famille burgundy-deep / rouge / ink
/ signal (fonds sombres + traits + CTA). Le voile (chroma < 0,35) n'est pas compté.*

---

## 7. Vérifications de sortie

| # | Contrôle | Résultat |
|---|---|---|
| 7a | **Contraste** (653 couples texte/fond mesurés **au pixel**, seuil 4,5 corps / 3,0 grand) | **0 échec réel.** 13 couples signalés → **tous** artefacts d'overlay fixe (StickyBookingBar, 10×) ou ≥ seuil à la re-mesure recentrée (3× desktop : hero-CTA 9,41 ; nav-CTA 4,65 ×2). Plus bas couple **modifié** = footer légal 4,89 · muted/voile 4,77 (> 4,5). ✅ |
| 7b | **color-check.py** — 13 tokens CCU | **26 lignes « les 13 » PASS · 0 FAIL.** `signal`/`action` intacts (PASS). ✅ |
| — | dérivés rouges (attendus « nouveaux », listés à part) | **8 canaux** : `--c-bordeaux`, `-soft`, `-glow`, `--c-shadow-warm`, `--c-hero-g4`, `--c-veil-4` = `134 38 52` (#862634) ; `--c-ivoire` = `241 230 227` ; `--c-sable` = `238 226 223`. **+ 20 sondes RENDU** en aval (fond body/ivoire/sable = voile). Total 28 FAIL **attendus**. |
| 7c | **Contenu** — dump `textContent` des 21 routes, diff vs état de départ | **VIDE** (diff exit 0, 21/21 identiques). ✅ |
| 7d | **Build** | `vite build` OK — 432 modules, 0 erreur ; 21 routes servies (rendu + textContent vérifiés). ✅ |
| 7e | **Captures** desktop 1440 + mobile 390 de chaque page | **42 PNG** (21 × 2). ✅ |

**Chemins des captures** (scratchpad, hors repo) :
`…/scratchpad/audit-full/<route>__desktop-1440.png` et `…__mobile-390.png` (42 fichiers).
JSON audit : `…/scratchpad/audit-full/_audit.json`. Sortie color-check : `…/scratchpad/colorcheck.txt`.
Diff contenu : `…/scratchpad/text-baseline` vs `…/scratchpad/text-after` (identiques).

---

## 8. STOP

Rien n'est commité, poussé ni déployé. Frozen files intacts. Le worktree `../rythmologue-rouge`
tourne sur `:5199` pour review sur localhost. En attente de ta revue avant toute suite.

---
---

# ADDENDUM — HERO HOME repeint au rouge validé (#862634)

## Diagnostic — CONFIRMÉ

Relevé des valeurs calculées sur `<html>` AVANT toute modification :
`--c-veil-1/low` = ink `44 24 16` · `--c-veil-2/3` = burgundy-deep `92 16 48` ·
`--c-veil-4` = rouge `134 38 52` · `--c-hero-home` = burgundy-deep · `--c-hero-home2` = ink.

Le rouge (veil-4) ne vivait qu'à **0,20 d'opacité, entre 72 % et 90 %** de la largeur, sur la
photo. Échantillon mi-hauteur AVANT : à **30 % = `#5d1935`** et **45 % = `#4d172d`** (burgundy-deep
sur photo), **pas** `#862634`. **Ton diagnostic est exact** : le rouge validé n'apparaissait nulle
part dans la zone visible. La capture AVANT le montre (bande titre bordeaux-noir, pas rouge).

## Correctif

Voile `HERO_VEIL` reconstruit (Home.jsx) : le **principal 100°** passe ancre sombre (ink/burgundy-deep
0-12 %) → **ROUGE dominant 22-66 %** (`rgb(var(--rouge-rgb)) .95→.88`) → fondu sur la photo. Deux
**scrims verticaux** protègent l'or sans reculer le rouge :
- scrim HAUT burgundy-deep (y 0-22 %) sous l'eyebrow OR (mesuré à y 15,5-17,4 %) ;
- scrim BAS ink/veil-low (y 58-100 %) sous le chapô OR (y 60-70 %).
La bande titre (y 20-50 %, mi-hauteur incluse) ne reçoit aucun scrim → rouge plein.

## Tableau des 10 hex — mi-hauteur (y=430), desktop 1440

| position | AVANT | APRÈS | commentaire |
|---|---|---|---|
| 15 % | `#4c1a29` | `#732234` | ancre sombre conservée (profondeur) |
| **30 %** | `#5d1935` | **`#7f2a35`** | **≈ #862634** (rouge sur photo floutée) ✅ |
| **45 %** | `#4d172d` | **`#772530`** | **≈ #862634** (rouge, léger assombrissement photo) ✅ |
| 60 % | `#b58381` | `#a76061` | rouge en fondu sur la photo claire |
| 75 % | `#280e0f` | `#351214` | zone photo sombre (hors texte) |

→ Positions 30 % et 45 % montrent bien un rouge proche de `#862634`. **Critère rempli.**

## Les 3 éléments OR — pixel réel mesuré derrière chacun + ratio

| élément | desktop 1440 | mobile 390 | substrat |
|---|---|---|---|
| eyebrow « CARDIOLOGUE · RYTHMOLOGUE INTERVENTIONNELLE » | **5,85** ✅ (`#5e1230`) | **7,54** ✅ (`#2c1810`) | scrim haut burgundy-deep / ink |
| lien OR « Hôpital Américain de Paris » | **5,00** ✅ (`#66262c`) | **5,97** ✅ (`#5c1030`) | scrim bas / burgundy-deep |
| lien OR « Cardio Check-Up » | **5,03** ✅ (`#64272b`) | **5,97** ✅ (`#5c1030`) | scrim bas / burgundy-deep |

Tous ≥ 4,5, **aucun fragile** (< 5 % de marge = < 4,725) : le plus serré est 5,00 (marge +11 %).
*(mobile : le pixel réel a été mesuré overlays fixes masqués — la StickyBookingBar recouvre ces
liens au scroll 0 et fausse toute mesure directe.)*

## Base bg-hero-home / hero-home2 — traité

- **Desktop** : la base est **entièrement recouverte** par les couches photo + voile (`absolute
  inset-0`, z-0). La laisser sur burgundy-deep n'a **aucun effet visible**. Inchangée.
- **Mobile** : la copie reposait sur `from-hero-home2(ink) to-hero-home(burgundy-deep)` — donc
  **dark, sans rouge** (le voile est desktop-only). **Proposé + implémenté** : classe
  `.hero-copy-mobile` (globals.css) = même logique verticale que le voile — ink sous l'eyebrow
  (0-15 %), **ROUGE sous le titre (26-42 %)**, burgundy-deep sous le chapô OR (≥ 49 %). Vérifié :
  sample vertical mobile à 35 % = **`#862634`** exact ; or protégé (5,97). Desktop : `lg:bg-none`
  la neutralise (copie sur le voile).

## Vérifications

| # | Contrôle | Résultat |
|---|---|---|
| a | **Contraste** — audit pixel complet (409 couples in-flow, overlays fixes exclus) | **1 signalé** : CTA hero « Prendre rendez-vous » (bouton `bg-action` signal + overlay `grain`) offwhite/`#c75246` = **4,16**. **PRÉEXISTANT** (v2.9 baseline = **4,28**, même bouton) : c'est le grain qui éclaircit le signal, **non introduit par ce run** (le voile est DERRIÈRE le bouton opaque). Texte BLANC sur SIGNAL, pas or sur rouge ; hex signal intouchable (§5b). Non corrigé (hors périmètre hero). **0 FRAGILE.** |
| b | **color-check.py** — 13 tokens CCU | **26 PASS · 0 FAIL** (inchangé). |
| c | **textContent** diff 21 routes | **VIDE**. |
| d | **build** | OK (432 modules, 0 erreur). |
| e | **captures** hero desktop 1440 + mobile 390, AVANT & APRÈS | ✅ |

**Captures** :
`…/scratchpad/hero-diag/hero-home__AVANT__desktop-1440.png` · `__APRES-FINAL__desktop-1440.png`
`…/scratchpad/hero-diag/hero-home__AVANT__mobile-390.png` · `__APRES-FINAL__mobile-390.png`
Jeu complet 21×2 : `…/scratchpad/audit-hero/`.

## Fichiers touchés (ce round) — tous hors gel
`src/pages/Home.jsx` (voile HERO_VEIL + fond copie mobile) · `src/styles/globals.css`
(`.hero-copy-mobile`). Frozen files SHA-256 inchangés · tête `f0ae354` · **aucun commit**.

## STOP
Le worktree tourne sur `:5199`. Compare les deux onglets côte à côte. Rien n'est commité.

---
---

# ADDENDUM 2 — HERO HOME : reproduction EXACTE de la courbe de référence

## Diagnostic du run précédent — CONFIRMÉ

L'« ancre sombre à gauche » ajoutée au run précédent (scrims burgundy-deep + base ink) tirait la
teinte du profil vers **336° = burgundy/burgundy-deep** (le bordeaux refusé) et plafonnait la
luminosité à 26 %. La référence n'a pas d'ancre : elle démarre déjà rouge au bord et ne fait que
s'éclaircir. **Correctif : suppression totale de ink / burgundy / burgundy-deep du hero home.**

## Rampe de référence — source primaire

Les 7 hex NE sont PAS des tokens CCU : ils sont **relevés au pixel sur la capture du hero validée
par la Dr** (source primaire), le long du profil horizontal 30-70 % de hauteur. Consignés comme une
**rampe nommée `--hero-ref-ramp` dans globals.css, une seule fois** (jamais en dur dans le composant) :

```
0% #6a212b · 8% #732830 · 15% #7a2e36 · 22% #83373d · 30% #8b4045 · 38% #994b50 · 46% #a4595b
au-delà : fondu progressif sur la photo (rgba #a4595b .55 → 0 entre 60 % et 76 %)
```
Teinte tenue **352-358°** sur toute la course. Opaque sur 0-46 % → le pixel mesuré EST la rampe
(pas un mélange sur photo). Variante mobile `--hero-ref-ramp-solid` (tient l'extrémité claire, pas
de photo derrière la copie). Base de section + fondu photo mobile : `--hero-ref-anchor` (#6a212b),
plus aucun burgundy-deep.

## L'OR — Option A (retenue)

Sur cette courbe, `gold #c9a96e` passe sous AA dès **x=15 % (4,13)** et tombe à **2,26 (x=46 %)**.
Irrécupérable sans casser la courbe. **Dans le hero home UNIQUEMENT**, tout l'or de la copie passe
en **craie (offwhite `#faf7f2`)** — le meilleur token clair (worst-case **4,73** au point le plus
clair ; `cream` tomberait à 4,45, écarté). L'or reste **inchangé partout ailleurs sur le site**.

| élément (hero home) | avant | après | ratio craie sur la rampe |
|---|---|---|---|
| eyebrow « CARDIOLOGUE · RYTHMOLOGUE… » | or | **craie** | ~6,0 (x≈34 %) |
| accent titre « juste rythme. » | or italique | **craie italique** (l'italique Cormorant tient l'accent) | ≥ 4,73 |
| liens « Hôpital Américain » · « Cardio Check-Up » | or | **craie + souligné** (garde l'affordance lien) | 4,73–6,0 |
| chapô (corps) | craie/90 | **craie plein** (90 % tombait à 4,16 sur #a4595b ; 100 % → 4,73) | 4,73 |

**Option B (repli, chiffré, NON implémenté)** : assombrir localement derrière l'or en restant 352-358°.
Pour ramener l'or à 4,5 il faut **L_fond ≤ 5,4 %**, soit descendre à ~**#5a1c25** (hue 351°, or 5,77) —
environ **2× plus sombre** que la rampe à cet endroit (L 8-16 %). Coût visuel : une tache rouge sombre
localisée derrière chacun des 3 éléments, cassant la douceur de la rampe. Dis-moi si tu veux ce repli.

## Contrôle du profil — le seul juge (fond, texte masqué, bande 30-70 %)

**DESKTOP 1440**

| x% | cible | obtenu | teinte | dE2000 |
|---|---|---|---|---|
| 2 | #6a212b | #6c222c | 352° | 0,45 ✅ |
| 8 | #732830 | #732830 | 354° | 0,00 ✅ |
| 15 | #7a2e36 | #792e36 | 354° | 0,23 ✅ |
| 22 | #83373d | #82373d | 355° | 0,23 ✅ |
| 30 | #8b4045 | #8a4044 | 357° | 0,40 ✅ |
| 38 | #994b50 | #994b51 | 355° | 0,39 ✅ |
| 46 | #a4595b | #a4595b | 358° | 0,00 ✅ |

**MOBILE 390**

| x% | cible | obtenu | teinte | dE2000 |
|---|---|---|---|---|
| 2 | #6a212b | #6d232d | 352° | 0,72 ✅ |
| 8 | #732830 | #742931 | 354° | 0,30 ✅ |
| 15 | #7a2e36 | #7a2e36 | 354° | 0,00 ✅ |
| 22 | #83373d | #83373d | 355° | 0,00 ✅ |
| 30 | #8b4045 | #8b4045 | 356° | 0,00 ✅ |
| 38 | #994b50 | #994b50 | 356° | 0,00 ✅ |
| 46 | #a4595b | #a4595b | 358° | 0,00 ✅ |

**Tous les points passent : dE2000 ≤ 0,72 partout (tolérance 3), teinte 352-358° partout (≥ 350).**
Le résidu (≤ 0,72 au bord) vient du grain anti-banding (~4 %), sous tolérance.

## Vérifications

| # | Contrôle | Résultat |
|---|---|---|
| a | **Contraste** — audit pixel complet (409 couples, overlays fixes exclus) | **1 signalé** : CTA hero « Prendre rendez-vous » (bouton `bg-action` **signal** + overlay `grain`) offwhite/`#c85346` = **4,11**. **PRÉEXISTANT** (v2.9 = 4,28) — texte blanc sur le BOUTON SIGNAL, **pas sur la rampe** (donc pas une déviation de courbe) ; hex signal gelé (§5b). Non corrigé (hors périmètre). **0 FRAGILE.** Tout le texte clair sur la rampe passe. |
| b | **color-check.py** — 13 tokens CCU | **0 FAIL**. |
| c | **textContent** diff 21 routes | **VIDE**. |
| d | **build** | OK (432 modules). |
| e | **captures** hero desktop 1440 + mobile 390 | ✅ |

**Captures** : `…/scratchpad/hero-diag/hero-FINAL-viewport-1440.png` · `hero-FINAL-viewport-390.png` ·
jeu complet 21×2 `…/scratchpad/audit-ramp-final/`.

## Fichiers touchés (ce round) — tous hors gel
`src/pages/Home.jsx` (HERO_VEIL = rampe, base, fondu photo mobile, or→craie ×4) ·
`src/styles/globals.css` (`--hero-ref-ramp` / `-solid` / `-anchor`, `.hero-copy-mobile`, `.hero-base-ramp`).
Frozen SHA-256 inchangés · tête `f0ae354` · **aucun commit**.

## STOP
Worktree sur `:5199`. Rien n'est commité.

---
---

# ADDENDUM 3 — ALIGNEMENT DE TOUT LE SITE SUR LA FAMILLE DU HERO HOME

## Le problème (confirmé)

`--rouge-bandeau` descendait vers **burgundy-deep #5c1030 (335°)** → profil de teinte
335° · 340° · 344° · 348° · 351°. Les 4 premiers points = famille bordeaux refusée. En
changeant de page, la cliente retrouvait le bordeaux. Deux familles cohabitaient.

## Reconstruction — même famille que le hero (≥ 350°)

Nouvelle ancre sombre **`--rouge-sombre #421419` (353°, L 1,7 %)** : version PLUS SOMBRE de
la teinte du hero, jamais burgundy-deep. `--rouge-bandeau` rebâti :

```
linear-gradient(157deg, #421419 0% · #421419 46% · #6a212b 100%)   (#6a212b = --hero-ref-anchor)
```
Profil de teinte : **353,5° · 352,9° · 352,4° · 352,1° · 351,8°** — aucun point < 350°.
Toute la course ≤ luminosité de #6a212b → l'or tient partout. Le bandeau reste **plus
sombre que le hero home** (0-46 % à L 1,7 %, extrémité claire = #6a212b L 4,3 %).

**Alignement global** : le canal partagé `--c-encre` (+ `--c-encre-lift2`), qui portait
burgundy-deep sur le footer, les bandes sombres, la nav déroulante et les panneaux, pointe
désormais sur `--rouge-sombre`. `#421419` (L 1,7 %) est ≈ aussi sombre que burgundy-deep
(L 1,9 %) → l'or y GAGNE en contraste (6,97 vs 5,97). `--c-nuit` (ink, brun-noir 19°, hors
famille bordeaux) reste inchangé.

## Contrôle du profil des bandeaux (fond, texte + overlays masqués) — teinte ≥ 350°

| page (hero interne) | 0% | 25% | 50% | 75% | 100% |
|---|---|---|---|---|---|
| /arythmies · /faq · /blog | 354,5 | 352,2 | 354,5 | 352,7 | 352,4 |
| /arythmies/fibrillation-atriale | 353,3 | 354,5 | 355,8 | 353,9 | 352,1 |
| /traitements/ablation-catheter | 354,4 | 353,2 | 353,3 | 355,1 | 351,8 |
| /cardio-check-up | 354,7 | 355,8 | 355,8 | 350,8 | 351,3 |
| /prevention | 354,7 | 353,3 | 352,0 | 352,7 | 351,4 |
| /mentions-legales | 353,5 | 353,3 | 355,8 | 353,8 | 352,4 |
| **footer** (#421419, plat) | 353,5 | 353,5 | 353,5 | 353,5 | 353,5 |

**Teinte minimale sur TOUS les bandeaux : 350,8°** (≥ 350). ✅ Critère rempli. Bandeau
partagé → tous les PageHero sont identiques.

## L'OR — tableau complet (pixel réel, capture pleine page, reduced-motion, overlays masqués)

**Or sur les BANDEAUX (le point dur du brief) — tous ≥ 4,5 :**

| emplacement | or | fond | ratio |
|---|---|---|---|
| eyebrows PageHero (toutes pages internes) | #c9a96e | #45181d (bandeau) | **6,70** ✅ |
| footer « Rétablir le rythme » · « Votre avis compte » | #c9a96e | #421419 (rouge-sombre) | **6,97** ✅ |
| eyebrow CTA final Home | #c9a96e | bandeau (≤ #6a212b) | **≥ 5,03** ✅ |
| or-patine sur sections claires (« Lire », eyebrows) | #7a5d28 | voile/craie | 4,84–5,74 ✅ |

Aucun or sur bandeau sous 4,5. **0 FRAGILE.**

**Un seul or sous 4,5 sur tout le site — SIGNALÉ, hors périmètre bandeau :**
`/traitements/ablation-catheter` → « Par champs électriques » = **gold-deep #7a5d28 sur
#e9d8d7 = 4,46**. C'est or-patine (le doré des surfaces CLAIRES) sur la carte-badge
électroporation (`bg-bordeaux/[0.05]` = rouge à 5 %). A/B : **v2.9 = 4,56 · rouge = 4,46** —
élément DÉJÀ marginal, poussé de 0,10 sous la barre par le voile+rouge du run 1. La recette
§2 (« assombrir dans la famille ») ne s'applique PAS (or-DEEP sur surface CLAIRE : assombrir
l'empirerait). C'est un usage `--rouge` → **§3 : signalé, pas modifié de moi-même.** Fix
propriétaire possible si tu veux (badge `/[0.05]`→`/[0.03]`, ou label en craie) — à ton avis.

## §3 — cohérence de --rouge (#862634, 351°)

`--rouge` (351°) est dans la famille (351-358°), cohérent avec la rampe et les bandeaux à
côté. Ses usages filets/bordures/titres sur fond clair (text-bordeaux, borders) lisent comme
un rouge chaud assorti. **Rien ne jure → rien changé** (hors le point ci-dessus, signalé).

## Vérifications

| # | Contrôle | Résultat |
|---|---|---|
| a | **Contraste** — audit pixel complet (409 couples in-flow) + audit OR dédié (reduced-motion, pleine page) | in-flow : **1 signalé** = CTA hero signal+grain 4,16 (PRÉEXISTANT v2.9 4,28, hors famille rouge). OR : tous bandeaux ≥ 6,70 ; 1 signalé hors périmètre (4,46, ci-dessus). **0 FRAGILE.** |
| b | **color-check.py** — 13 tokens CCU | **0 FAIL**. |
| c | **textContent** diff 21 routes | **VIDE**. |
| d | **build** | OK (432 modules). |
| e | **captures** desktop 1440 + mobile 390 de chaque page | jeu complet `…/scratchpad/audit-fam/` (21×2). |
| **6** | **HERO HOME inchangé** — profile_check.py | **14/14 points passent** (desktop + mobile), profil identique. ✅ |

## Fichiers touchés (ce round) — un seul, hors gel
`src/styles/globals.css` : `--rouge-sombre` (+ canal), `--rouge-bandeau` rebâti dans la
famille, `--c-encre`/`--c-encre-lift2` → rouge-sombre. Aucun composant touché.
Frozen SHA-256 inchangés · tête `f0ae354` · **aucun commit**.

## STOP
Worktree sur `:5199`. Rien n'est commité.

---
---

# ADDENDUM 4 — ÉCLAIRCIR LES BANDEAUX (étape 1, sans toucher à l'or)

## Le constat (confirmé)

Famille bonne (350-358°), mais `--rouge-sombre #421419` = **L 1,7 %**, alors que le plafond
imposé par l'or à 4,5 est **L 5,1 %** → assombri 3× trop.

## Correctif

`--rouge-sombre` remonté de **#421419 (L 1,7 %) → #6a212b (L 4,3 %)** = `--hero-ref-anchor`.
**Le raccord hero home ↔ page interne est désormais EXACT** (même hex). L'or dessus = 5,03,
le blanc offwhite = 10,54.

`--rouge-bandeau` devient **plat #6a212b**. Le dégradé montant #6a212b→#732830 a été testé mais
l'overlay `grain` (screen, +0,4 % L) poussait le pied à **L 5,5-5,7 %**, au-dessus du plafond →
écarté. Le grain suffit à donner du relief (L varie 4,3→5,1 % sur la surface « plate »).

Deux effets de bord corrigés dans la famille :
- `--c-hero-g4` (fondu bas des PageHero vers l'ivoire) était `#862634` (L 7 %) → il éclaircissait
  le pied du bandeau au-dessus de 5,3 % sur les heros courts (Hub). Ramené à `#6a212b`.
- `--c-encre` / `--c-encre-lift2` (footer, bandes/cartes sombres, nav déroulante) suivent
  automatiquement `--rouge-sombre` → tout passe à #6a212b.

## a. Profil TEINTE + LUMINOSITÉ des bandeaux (desktop 1440, texte+overlays masqués)

Critères : teinte ≥ 350° ET L ∈ [4,0 % ; 5,3 %].

| bandeau | 0% | 25% | 50% | 75% | 100% | teinte | L |
|---|---|---|---|---|---|---|---|
| heros internes (tous) | #6d262f | #6c252e | #6c252e | #6e2531 | #722530 | 350-353° | **4,5–5,2 %** ✅ |
| footer | #6a212b | #6a212b | #6a212b | #6a212b | #6a212b | 351,8° | **4,3 %** ✅ |
| CTA final Home | #6c242f | #6d252e | #6c242d | #6a232d | #6e2730 | 351-353° | **4,5–5,0 %** ✅ |

**Toutes les teintes ≥ 350°, toutes les L de la famille rouge ∈ [4,0 ; 5,3].** ✅
*Cartes sombres `from-encre → to-encre-nuit` : le pied descend vers `ink #2c1810` (`--c-nuit`,
brun-noir 19°, HORS famille bordeaux) → L<4 et teinte<350 attendus à cette extrémité ; §2 dit de
ne pas toucher ink. Le voisinage rouge-sombre→ink reste sobre (deux sombres), ne jure pas.*

## b. Audit OR complet — minimum obtenu

| catégorie | fond | ratio |
|---|---|---|
| eyebrows PageHero (chaque page) | #6c252f (bandeau + grain) | **4,83** ✅ |
| footer « Rétablir le rythme » / « Votre avis compte » | #6a212b | **5,03** ✅ |
| or-patine sur sections claires | voile/craie | 4,84–5,74 ✅ |

**Minimum sur BANDEAU = 4,83** (eyebrow PageHero, ≥ 4,5, non fragile). Aucun or de bandeau < 4,5.
**Minimum GLOBAL = 4,46** sur **« Par champs électriques »** (`/traitements/ablation-catheter`) —
or-**deep** sur la carte-badge électroporation `bg-bordeaux/[0.05]` (surface CLAIRE, hors bandeau).
**Inchangé par ce run** (aucun or n'a changé de couleur), déjà signalé à l'addendum 3 (A/B v2.9 4,56
→ 4,46, poussé par le voile du run 1) ; usage `--rouge` → signalé, pas modifié.

## c/d/e/f — vérifications

| # | Contrôle | Résultat |
|---|---|---|
| c | Contraste complet (409 couples) | **1 signalé** = CTA hero signal+grain **4,13** (PRÉEXISTANT v2.9 4,28, blanc sur bouton signal, hors famille). **0 FRAGILE.** |
| d | color-check.py — 13 tokens | **0 FAIL**. |
| e | textContent diff 21 routes | **VIDE**. |
| f | build | OK (432 modules). |
| g | captures desktop+mobile : home, /traitements, /arythmies, footer | `…/scratchpad/audit-L/` (21×2). |
| **§2** | **hero home** — profile_check.py | **14/14** (desktop+mobile). ✅ |

## §4 — À CHIFFRER (non implémenté) : jusqu'où monter si l'or est retiré des bandeaux ?

Contrainte : blanc offwhite `#faf7f2` (L 93,3 %) ≥ 4,5 → **L_fond max = 16,8 %** (offwhite = 4,50 pile).
Donc le bandeau pourrait monter **jusqu'à ≈ #a4595b (L 15,8 %, offwhite 4,73)** — soit **toute la
plage claire de la rampe du hero home**. Marge énorme (aujourd'hui 4,3 %, plafond or 5,1 %, plafond
sans-or 16,8 %).

**Éléments or à convertir (en craie/offwhite) si l'or est retiré des bandeaux** — presque tout vit
dans des composants PARTAGÉS, donc peu d'éditions couvrent tout le site :

| composant (→ pages touchées) | élément or | conversion |
|---|---|---|
| **PageHero.jsx** (→ 16 pages internes) | eyebrow « Rubrique · Sous-rubrique » (`text-or-clair`) + filet `bg-or-clair` | 1 édition |
| **Footer.jsx** (→ toutes les pages) | « Rétablir le rythme » + « Votre avis compte » (`text-gold-soft`) ; liens nav/contact/lieux au survol (`hover:text-or-clair`) ; tracé ECG footer (`--c-ecg-footer`, décor 3:1) | 1 édition |
| **Home.jsx** (→ home) | eyebrow CTA final « Besoin d'un avis ? » (`text-or-clair`) ; eyebrow carte sombre « Avant la maladie » (`text-or-clair`) ; ECG résolu sous le titre (décor) | 2-3 éditions |

Total : **~4-5 changements de classe**, tous en `text-craie`, dans 3 fichiers (2 partagés). Décor or
(filets, tracés ECG, puces) = graphiques 3:1, à trancher séparément. L'or reste inchangé sur toutes
les surfaces CLAIRES (eyebrows or-patine sur voile/crème). **Non implémenté — en attente de ta décision.**

## Fichiers touchés (ce round) — un seul, hors gel
`src/styles/globals.css` : `--rouge-sombre` #421419→#6a212b, `--rouge-haut` (réf), `--rouge-bandeau`
plat, `--c-hero-g4` → rouge-sombre. Aucun composant touché. Frozen inchangés · `f0ae354` · **aucun commit**.

## STOP
Worktree sur `:5199`. Rien n'est commité.

---
---

# ADDENDUM 5 — L'OR REVIENT, LE SITE S'ÉCLAIRCIT (or ET pas de rouge sombre)

## Décision cliente (28/07)

La Dr veut **son or ET pas de rouge sombre** — les deux, pas l'un ou l'autre. La conversion
or → craie du hero home (addendum 2, Option A) est **annulée** : l'or revient sur l'eyebrow,
sur l'accent de titre « juste rythme. » et sur les deux liens du chapô. L'or CCU `#c9a96e`
ne tient AUCUN de ces emplacements sur la rampe validée (2,89–3,38:1). La rampe est **gelée**
(profile_check 14/14) → **on change l'or, pas le fond.** Dette CCU assumée, documentée.

## 1. L'or retenu — `--or-sur-rouge = #f9d99b` (rgb 249 217 155)

**Pourquoi celui-là précisément.** C'est l'or le **plus sombre** (donc la **dérive minimale**
vs `#c9a96e` : ΔE2000 **12,0**) qui satisfait, **sur le pixel réel derrière chaque élément** :
famille **hue 39,6° / satHSL 89 %** (∈ [38–42°], ≥ 55 %) **et** un contraste à **+5 % de marge**
sur les 5 contraintes. Le plancher est imposé par le lien **Cardio Check-Up** (`#93474c`, le fond
le plus clair) : il exige L_or ≥ 71,7 %. La dérive est donc **irréductible** — elle vient de la
luminosité forcée (l'or CCU est à L 42 %), pas de la teinte. Réponse **entre `#f2d290`** (échoue,
4,44 sur CCU) **et `#f7dda4`** (passe large, 4,88) exactement comme borné par le brief ; `#f9d99b`
est le point le plus sombre à **+5 %** vérifié **au pixel rendu** :

| élément (hero home) | pixel réel derrière | seuil | or `#f9d99b` | marge |
|---|---|---|---|---|
| eyebrow « Cardiologue · Rythmologue » | `#91454a` | 4,5 | **4,89** ✅ | +8,7 % |
| lien « Hôpital Américain de Paris » | `#8a3f44` | 4,5 | **5,37** ✅ | +19 % |
| lien « Cardio Check-Up » (le + serré) | `#93474c` | 4,5 | **4,75** ✅ | **+5,6 %** |
| accent titre « juste » (grand) | `#873d42` | 3,0 | **5,56** ✅ | +85 % |
| accent titre « rythme. » (grand) | `#9c4f53` | 3,0 | **4,22** ✅ | +41 % |

`#fad899` (le tout dernier cran plus sombre, ΔE 11,9) a été **écarté** : au pixel rendu il met
Cardio Check-Up à ~4,70 → **sous les +5 %**. `#f9d99b` est le plus sombre qui tient la marge **en
mesure réelle**. Token **distinct**, défini **une fois** dans `globals.css`. `--ccu-gold`
**intact**, `gold-deep #7a5d28` (or des surfaces CLAIRES) **totalement inchangé**.

## 2. Le site s'éclaircit — bandeaux dans la bande #83373d–#994b50

`--rouge-sombre` **cesse d'être une ancre noire** : `#6a212b` (L 4,3 %) → **`#83373d`**
(L 7,9 %, teinte 355°) = plancher de la bande cible et **stop EXACT de la rampe du hero (x = 22 %)**
→ même famille, même poids visuel que le hero. Le nouvel or relève le plafond de fond du petit
texte à ~L 12 %, mais on reste au plancher pour garder l'or **non fragile** (5,8–6,0 sur bandeau).
`--rouge-bandeau`, `--c-encre`, `--c-encre-lift2`, `--c-hero-g4` suivent automatiquement.

### a. Profil des bandeaux (5 points, texte + overlays masqués) — teinte ≥ 350°, L ∈ [7,0 ; 12,0]

| bandeau | 0 % | 25 % | 50 % | 75 % | 100 % | teinte | L |
|---|---|---|---|---|---|---|---|
| heros internes (tous : arythmies, FA, ablation, pacemaker, CCU, faq) | `#84…` | `#84…` | `#84…` | `#84…` | `#84…` | **353,7–356,7°** | **8,0–8,7 %** ✅ |
| footer (plat) | `#83373d` | `#83373d` | `#83373d` | `#83373d` | `#83373d` | **355,3°** | **7,9 %** ✅ |
| CTA final Home | `#853a41` | `#853b40` | `#843a3f` | `#82383e` | `#863c42` | **354,4–355,9°** | **7,9–8,7 %** ✅ |

**Toutes ≥ 350°, toutes L ∈ [7,9 ; 8,7] % ⊂ [7,0 ; 12,0]. Aucun point du site sous L 7,0 %.** ✅
*(La carte « Avant la maladie » `from-encre → to-encre-nuit` : son HAUT est bien éclairci à
`#83373d` ; sa queue descend vers **ink `#2c1810`** = `--c-nuit`, brun-noir HORS famille bordeaux
que §4 gèle → L < 7 / teinte < 350 attendus et sanctionnés à cette extrémité, non touchés.)*

## 3. Recensement de tout l'or sur rouge — bascule sur le nouveau token (composants PARTAGÉS)

Mécanisme : `--c-or-clair` **et** `--c-or-soft` → `--or-sur-rouge-rgb`. Une seule bascule
réskin tous les emplacements (aucune couleur en dur dans un composant). `--c-or` (décor : halos,
filets, bordures, `bg-or/10`) reste `#c9a96e`, `--c-or-patine`/`--c-or-profond` restent
`gold-deep`. Pixel réel mesuré (gold_audit, pleine page) :

| emplacement | composant → pages | or | fond réel | ratio |
|---|---|---|---|---|
| eyebrow « Cardiologue · Rythmologue » (hero home) | Home.jsx | `#f9d99b` | `#91454a` | **4,89** ✅ |
| accent titre « juste » / « rythme. » (hero home) | Home.jsx | `#f9d99b` | `#873d42`/`#9c4f53` | 5,56 / 4,22 ✅ |
| liens chapô HAP / CCU (hero home) | Home.jsx | `#f9d99b` | `#8a3f44`/`#93474c` | 5,37 / **4,75** ✅ |
| eyebrow « Rubrique · Sous-rubrique » + filet | PageHero.jsx → 16 pages | `#f9d99b` | `#843a40` | **5,80** ✅ |
| « Rétablir le rythme » · « Votre avis compte » | Footer.jsx → toutes | `#f9d99b` | `#83373d` | **5,98** ✅ |
| liens footer (nav/contact/lieux) au survol | Footer.jsx → toutes | `#f9d99b` | `#83373d` | 5,98 ✅ |
| eyebrow CTA final « Besoin d'un avis ? » | Home.jsx | `#f9d99b` | `#853940` | **5,81** ✅ |
| eyebrow carte « Avant la maladie » | Home.jsx | `#f9d99b` | `#6a3032` | **7,41** ✅ |

**Aucun or sur rouge sous 4,5. 0 FRAGILE** (le plus serré = 4,75, +5,6 %). L'or décor sur surfaces
CLAIRES (`or-patine #7a5d28` : « Lire », eyebrows sur voile) reste 4,73–5,74, inchangé.

### Ne tient pas même avec le nouvel or — REMONTÉ pour arbitrage (§3, jamais assombri)

**Hero home MOBILE — eyebrow + 2 liens du chapô, sur la queue CLAIRE de la rampe mobile.**
`--hero-ref-ramp-solid` tient son extrémité claire `#a4595b` (L 15,8 %) de 46 % à 100 % (pas de
photo derrière la copie mobile). **AUCUN or de la famille ne passe 4,5 sur `#a4595b`** (il faudrait
L ≈ 89 %, ce n'est plus un or). Mesuré, mobile 390 :

| élément (mobile) | position (px) | or | fond réel | ratio | seuil |
|---|---|---|---|---|---|
| eyebrow « Cardiologue · Rythmologue » | @195,444 | `#f9d99b` | `#a4595b` | **3,71** | 4,5 |
| lien « Hôpital Américain de Paris » | @246,810 | `#f9d99b` | `#a4595b` | **3,71** | 4,5 |
| lien « Cardio Check-Up » | @167,840 | `#f9d99b` | `#a05457` | **3,96** | 4,5 |
| accent titre « juste rythme. » (grand) | — | `#f9d99b` | `#a4595b` | 3,71 | 3,0 ✅ |

Le brief ne spécifie que des pixels **desktop** (tous tenus). Sur mobile la queue claire de la
rampe — **gelée (§4), et §3 interdit de l'assombrir** — met ces 3 petits textes sous 4,5.
**Non modifié.** Résolution recommandée à arbitrer : **caper la queue non-validée de
`--hero-ref-ramp-solid` (x > 46 %) au ton du bandeau `#8b4045`** (profile_check ne l'échantillonne
qu'à x ≤ 46 % → resterait 14/14, et mobile rejoindrait desktop ~4,75), OU garder l'eyebrow/liens
mobile en craie. À trancher.

*Signalé aussi, hors périmètre (inchangé, pré-existant addendum 3/4) : `/traitements/ablation-catheter`
« Par champs électriques » = **gold-deep `#7a5d28` sur `#e9d8d7` = 4,46** — or-DEEP sur carte
CLAIRE (badge électroporation `bg-bordeaux/[0.05]`), pas de l'or sur rouge ; `gold-deep` est gelé.*

## 4. Contrôles

| # | Contrôle | Résultat |
|---|---|---|
| a | **Profil bandeaux** (5 pts, toutes pages + footer) | teinte **353,7–356,7°** (≥350), L **7,9–8,7 %** (∈[7,12]). ✅ (ink des cartes hors famille, §4). |
| b | **Audit or complet** (pixel réel, pleine page) | **0 FRAGILE** ; min or sur rouge = **4,75** (lien CCU hero, +5,6 %). 1 hors périmètre (gold-deep clair 4,46, gelé). |
| c | **Contraste complet** (409 couples) | **1 pré-existant** = CTA hero desktop blanc/signal+grain **4,28** (v2.9 baseline, hex signal gelé §5b). **3 remontés** = hero MOBILE or sur queue claire (§3, ci-dessus). **0 FRAGILE.** |
| d | **color-check.py** — 13 tokens CCU | **26 « les 13 » PASS · 0 FAIL.** Divergences VOLONTAIRES listées à part : `--c-or-clair`/`--c-or-soft` = **`#f9d99b`** (ΔE 12,0, or sur rouge) ; rampe hero + `--c-bordeaux…`/`--c-encre` `#83373d`/voiles (pré-existants). |
| e | **textContent** diff 21 routes (vs `f0ae354`) | **VIDE** (21/21 identiques). ✅ |
| f | **build** | `vite build` OK — **432 modules, 0 erreur.** ✅ |
| g | **profile_check.py** (rampe hero) | **14/14** (desktop + mobile), rampe **inchangée**. ✅ |
| h | **captures** desktop 1440 + mobile 390 | home, /traitements, /arythmies, footer → `…/scratchpad/caps-gold/` (8) ; jeu 21×2 → `…/scratchpad/final-audit/`. ✅ |

## 5. Dette CCU — ce qui diverge désormais, et pourquoi (raison cliente)

| token | valeur | diverge de | raison |
|---|---|---|---|
| `--c-or-clair`, `--c-or-soft` | **`#f9d99b`** (or sur rouge) | `gold #c9a96e` (ΔE 12,0) | **« mon or ET pas de rouge sombre » (28/07)** : l'or CCU ne tient sur aucun emplacement or/rouge de la rampe gelée → l'or change, le fond non. |
| `--hero-ref-ramp` (+`-solid`, `-anchor`) | 7 hex relevés | palette CCU | rampe du hero validée par la Dr (source primaire), gelée. |
| `--rouge` (+ `--c-bordeaux…`) | `#862634` | `burgundy` | rouge Dr validé 27/07 (palier interne burgundy→signal-deep). |
| `--rouge-sombre` (+ `--c-encre…`) | `#83373d` | `burgundy-deep` | « le site s'éclaircit » (28/07) : bandeaux remontés dans la famille du hero. |
| `--rouge-voile`/`-plus` (`--c-ivoire`/`-sable`) | voiles 8/10 % | `cream`/`cream-soft` | fonds de section teintés rouge (runs précédents). |

`--ccu-gold #c9a96e`, `gold-deep #7a5d28`, `--rouge #862634`, `signal #c0392b`, `--c-nuit`
(ink) : **intacts.** Les **13 tokens CCU restent à 0 FAIL.**

## Fichiers touchés (ce round) — 3, tous hors gel
`src/styles/globals.css` (`--or-sur-rouge` + `-rgb` ; `--c-or-clair`/`--c-or-soft` → nouveau
token ; `--rouge-sombre` `#6a212b`→`#83373d` + `-rgb` ; `--rouge-haut` réf ; commentaires bandeau).
`src/pages/Home.jsx` (hero : eyebrow craie→or + filet or, accent titre → or, 2 liens chapô → or).
`src/components/layout/Footer.jsx` (corps éclairci : offwhite /55→/70 description, /45→/55 détail
lieux ; commentaires). **Frozen (App.jsx, site.js, content.js, Seo.jsx) SHA inchangés · tête
`f0ae354` · aucun commit.**

## STOP
Worktree sur `:5199`. Rien n'est commité, poussé ni déployé. En attente de revue — notamment
l'arbitrage du hero MOBILE (§3).

---
---

# ADDENDUM 6 — L'or du LOGO aligné sur --or-sur-rouge

## Constat vérifié (mesure au pixel)

Le tracé ECG du logo nav (`LogoMark`, `Navbar.jsx`) était sur un OR unique quel que soit le
contexte : `rgb(122,93,40)` = **`gold-deep #7a5d28`** (le constat disait « #c9a96e » ; au pixel
c'est le gold-deep patiné) — un or DIFFÉRENT du `#f9d99b` de tout le texte or du hero. Sur le
hero, les deux ors cohabitaient. Le cadre de l'icône suit `currentColor` (craie/marine) — **pas
en or, inchangé**.

## 1. Occurrences localisées

| occurrence | fond réel | avant | action |
|---|---|---|---|
| nav sur hero (logo, desktop + mobile) | rouge/photo sombre | `#7a5d28` | → **`#f9d99b`** |
| nav scrollée (logo, barre crème) | `bg-craie/90` clair | `#7a5d28` | **gardé `#7a5d28`** (lisible ~5:1 ; `#f9d99b` y serait illisible) |
| cadre `rect` de l'icône | craie (hero) / ink (scrollé) | `currentColor` | inchangé (pas en or) |
| footer | — | tracé ECG footer = `--c-ecg-footer` (`#c9a96e`, décor) | **hors périmètre** (LogoMark absent du footer ; le footer n'a pas le logo, seulement un ECGLine décoratif) |
| **favicon.svg** (`public/`, onglet navigateur) | navy `#0E1B2A` | tracé **teal `#0FB5A6`** (legacy hors palette, PAS `#c9a96e`) | **SIGNALÉ, non modifié** (asset statique, arbitrage — cf. §4) |

`LogoMark` n'était utilisé qu'**une fois** (nav). Bascule via le pattern `onHero` existant :
`onHero ? rgb(var(--or-sur-rouge-rgb)) : rgb(var(--c-logo-ecg))`.

## 2. Contrôles

| # | Contrôle | Résultat |
|---|---|---|
| a | **Logo au pixel** (stroke calculé) | hero desktop + mobile : **`rgb(249,217,155)` = #f9d99b** ✅ (aligné) ; scrollé : `rgb(122,93,40)` = #7a5d28 ✅ (inchangé) |
| b | **Nav scrollée lisible** | capture : gold-deep sur crème, lisible ✅ |
| c | **profile_check.py** | **14/14** (rampe inchangée) ✅ · **color-check** : 13 tokens CCU **0 FAIL** (le logo est du JSX inline, `--c-logo-ecg` reste gold-deep PASS — aucune divergence de token ajoutée) ✅ |
| d | **textContent** diff 21 routes | **VIDE** ✅ · **build** OK (432 modules) ✅ |
| e | **captures** | `…/scratchpad/caps-logo/` : `nav-hero__desktop-1440`, `nav-hero__mobile-390`, `nav-scrolled__desktop-1440`, `nav-scrolled__mobile-390` |

## 3. Asset statique signalé (non modifié — §2 règle favicon)

`public/favicon.svg` : tracé ECG en **`#0FB5A6` (teal/sarcelle, hors palette CCU)** sur fond navy
`#0E1B2A` — vestige de l'ancien langage ECG, jamais repassé à l'or/CCU. Ce n'est PAS `#c9a96e` sur
rouge, et c'est un asset binaire d'onglet (invisible sur le hero) → **arbitrage, non régénéré ici.**
À trancher séparément si l'on veut aligner le favicon sur la signature or/CCU.

## Fichiers touchés (ce round) — 1, hors gel
`src/components/layout/Navbar.jsx` (`LogoMark` : prop `onHero`, stroke du tracé contextuel).
Frozen (App.jsx, site.js, content.js, Seo.jsx) inchangés · tête `f0ae354` · **aucun commit.**

## STOP
Worktree sur `:5199`. Rien n'est commité, poussé ni déployé.
