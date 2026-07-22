# État session — Refonte design site Dr Amraoui (rythmologue.fr)

> **Document de reprise autonome.** Une session neuve doit pouvoir continuer à
> partir de ce seul fichier, sans autre contexte. Dernière mise à jour : 2026-07-22 (V2).
>
> **⚑⚑ Session V2 2026-07-22 (feedback Maneesh SEO) — voir §12 pour le détail.**
> **ÉTAT V2 : COMMITÉ LOCAL (commit V2 en tête de `bens/design-immersif`, msg
> `design(v2): formatage blocs, FAQ par page, corps sans-serif, vidéos — feedback Maneesh`
> ; JAMAIS POUSSÉ) + PREVIEW DÉPLOYÉE.** Vérif complète
> passée (verbatim vs base = seuls les 2 titres autorisés + additions FAQ/légendes ; gelés
> byte-identiques ; `grep font-mono`=0 / aplats marine=0 ; sticky pinné 112px ; build OK ;
> smoke test live : deep-links 200 + hydratation + sticky). **Preview V2 :**
> `https://rythmologue-preview-n3g7degqg-mea24.vercel.app` (`target: null` = preview, jamais `--prod`).
> **EN ATTENTE : le nouveau texte d'accroche de la cliente** (cf. ⚠️ ci-dessous). Livré :
> **corps de texte repassé en Inter propre** (Fraunces réservé titres/chiffres/chips
> années/exergue), **formatage anti-pavés** (rangées à picto + filet or sur les paragraphes
> menés par `<strong>` — `LabeledProse`/`decorateParagraphs`), **FAQ par page** (`PageFaq`,
> `<details>` + schéma FAQPage, mapping `src/data/faq.js`) **+ lien FAQ dans la navbar/drawer**,
> **vidéos YouTube** (Ablation ×2 + Holter), **placeholder image élégant réutilisable**
> (`PhotoFrame` no-src : ivoire + ECG + légende) sur les pages produit sans photo.
>
> **⚠️ CHANGEMENT IMMINENT — ACCROCHE (Correctif cliente 2, 2026-07-22).** La cliente a
> **REJETÉ** l'accroche home *« L'électricité du cœur. Maîtrisée. »* (`Home.jsx`, tableau
> `lines`, ~L27 + accent L38). **NON remplacée** (nouvelle accroche en attente de SA
> validation) → **ne rien changer tant qu'elle n'a pas fourni le nouveau texte.**
>
> **✅ TITRE unifié appliqué (Correctif cliente 1, autorité = la Dr).** « cheffe d'unité **au
> département de cardiologie et d'arythmie** » remplace « cheffe d'unité **de rythmologie** »
> dans les DEUX heros : hero About (`About.jsx` `answer`) + hero home (`Home.jsx` crédit L217).
> **Écart verbatim AUTORISÉ.** Restent en forme localisation-seule (« Cheffe d'unité, Hôpital
> Américain… », non rejetées, non touchées) : `Footer.jsx`, `Home.jsx` L375, et les **gelés**
> `Seo.jsx`/`content.js` (pill) — à unifier plus tard si le groupe le décide.
>
> **📍 ADRESSES (Correctif cliente 3, recherche `../contenu-wix/`).** Seule localisation de
> consultation mentionnée dans contenu-wix = **« Hôpital Américain de Paris »** (caption +
> transcript de la vidéo Holter `c28UM-JdyQc`, programme *Medical Talent*). **Aucune rue,
> aucun « La Défense », aucun Neuilly, aucun cabinet avec adresse** dans contenu-wix (meta Wix =
> boilerplate « Bienvenue dans notre cabinet… »). Le SITE actuel (`site.js`) affiche, lui :
> *Hôpital Américain de Paris · 55 Bd du Château, 92200 Neuilly-sur-Seine* + *Cabinet de
> consultation · Consultations privées, Paris* + *Cardio Check-Up*. **Rien modifié.**
>
> **Écarts verbatim tolérés V2 = sommaires (H2 réutilisés) + exergue About + TITRE unifié
> (2 heros) + AJOUTS autorisés (Q/R FAQ par page reprises verbatim de /faq, légendes vidéos
> & placeholders = chrome).**
>
> **⚑ Session 2026-07-22 (design immersif) — voir §11 pour le détail.** Livré et
> vérifié (en attente du GO commit/preview du CEO) : About éditorial (chapô + exergue
> + timelines refondues), **heros intérieurs sombres** (dégradé bordeaux→ivoire, ECG or
> SOUS le texte), **voix mono retirée partout** (numéraux→Fraunces, labels→Inter petites
> capitales, Space Mono déchargé), **corps éditorial serif** sur tout le contenu narratif
> non-légal (Simple non-légal + FA + Ablation + FAQ + Article + About), FAQ refondue.
> **Écarts verbatim tolérés = sommaires (H2 réutilisés) + exergue About uniquement.**

---

## 0. Localisation, stack, état git

| | |
|---|---|
| **Worktree (ici)** | `/Users/bens/Desktop/projetDRamraoui/rythmologue-design` |
| **Branche** | `bens/design-immersif` |
| **Commit de base** | `d96e9c8` — *« Contenu feedback Notion intégré verbatim (12 pages) + correctifs audit »* |
| **Repo principal — NE PAS TOUCHER** | `../rythmologue`, branche `bens/contenu-seo` |
| **Stack** | React 18 + Vite 5 + Tailwind 3. `npm install` déjà fait. |
| **Build** | `npm run build` (OK, ~750-800 ms, 421 modules). CSS ~41 kB, JS ~455 kB. |
| **Preview** | `npx vite preview --port 5180 --strictPort --host 127.0.0.1` (sert `dist/` ; rebuild pour voir les changements). |

**Commité en LOCAL sur `bens/design-immersif` (2026-07-22, après GO CEO) — JAMAIS POUSSÉ**
(`origin` = repo public, cf. §10). Le commit design regroupe les 22 fichiers design modifiés
+ 4 nouveaux composants + ce doc. Les dossiers `_captures-*` sont **exclus** (non commités).
Depuis le 2026-07-21 s'ajoutent aux modifiés : `Footer.jsx` et `CategoryDropdown.jsx`
(dé-monoïsés), et `index.html` (Space Mono retiré du chargement de polices).
`src/App.jsx` reste **NON modifié** (gelé ; re-vérifié `git diff` vide après la 2ᵉ vérif
Contact via route temporaire, session 2026-07-22). Fichiers gelés (`site.js`, `content.js`,
`App.jsx`, `Seo.jsx`) tous byte-identiques.

```
 M index.html                              (préconnexions + variables polices)
 M src/components/brand/ECGLine.jsx        (prop strokeWidth ajoutée)
 M src/components/layout/Navbar.jsx        (texte clair sur hero sombre + shrink au scroll)
 M src/components/layout/StickyBookingBar.jsx  (bg-ink navy → bordeaux)
 M src/components/ui/AnimatedStat.jsx      (count-up robuste, insécable, taille adaptative)
 M src/components/ui/InlineCTA.jsx         (bg-ink navy → dégradé bordeaux + bouton invert)
 M src/components/ui/PageHero.jsx          (hero de page compact : ivoire halo, gauche, filet or)
 M src/components/ui/primitives.jsx        (Button : variante `invert`)
 M src/pages/Ablation.jsx                  (décliné + split/accordéon + rail ECG)
 M src/pages/About.jsx                     (décliné : bio latérale + 2 timelines ; FIX sticky portrait)
 M src/pages/Article.jsx                   (habillage léger : corps ardoise, accents bordeaux, tip urgent or)
 M src/pages/Blog.jsx                      (fix aplat bleu bg-marine ; cartes/chips bordeaux)
 M src/pages/Contact.jsx                   (restyle COMPLET bordeaux/or ; page orpheline cf. §9)
 M src/pages/Faq.jsx                       (décliné : accordéon <details> restylé)
 M src/pages/FibrillationAtriale.jsx       (gabarit + split/accordéon + sommaire + stats)
 M src/pages/Home.jsx                      (refonte + correctifs + split intro + bandeau chiffres)
 M src/pages/Hub.jsx                       (cartes alignées idiome bordeaux + chip vidéo bordeaux)
 M src/pages/Simple.jsx                    (renderer 11 routes ; FIX sticky photo + sommaire empilé)
 M src/styles/globals.css                  (utilitaires : halo, grain, remaps, .acc* accordéon)
 M tailwind.config.js                      (tokens palette bordeaux + legacy remappés)
?? src/components/ui/Accordion.jsx         (NOUVEAU — accordéon prose partagé)
?? src/components/ui/EcgRail.jsx           (NOUVEAU — rail ECG sticky latéral)
?? src/components/ui/SectionNav.jsx        (NOUVEAU — sommaire sticky ; prop `sticky` ajoutée)
?? src/components/ui/Timeline.jsx          (NOUVEAU — frise parcours, pour About)
?? ETAT-SESSION-DESIGN.md                  (ce fichier ; ne pas committer)
```

---

## 1. RÈGLE ABSOLUE — contenu gelé (YMYL)

Contenu médical rédigé par la cliente (cardiologue), audité mot pour mot
(`../rythmologue/AUDIT-VERBATIM.md`). YMYL. **Aucune chaîne de texte affichée ne
change** : titres, paragraphes, listes, Q/R, `answer`/`meta`, labels nav, chiffres.
On restructure l'habillage autant qu'on veut ; **on ne réécrit JAMAIS une chaîne**.

**Fichiers INTERDITS de modification** (routes + SEO + contenu gelés) :
`src/data/site.js`, `src/data/content.js`, `src/App.jsx`, `src/components/ui/Seo.jsx`.

**Seule exception pratiquée** : suppression/déplacement d'éléments **décoratifs que
nous avions ajoutés** (badges doublons, numéros de kicker, dropdowns). Jamais du
contenu client. Labels UI de chrome (eyebrows, « Sommaire », « Retour à l'accueil »,
titres de colonnes) = design, autorisés — mais on évite d'en ajouter sur les pages
sous revue verbatim stricte.

**Comment prouver le verbatim** (obligatoire à chaque page — voir §8 pour les scripts) :
- Contenu **inline** dans le composant (FA, Ablation, About) : `verbatim-diff.mjs`
  sur snapshot source avant/après (nœuds texte identiques ; seuls commentaires tolérés).
- Contenu venant de `App.jsx` gelé (pages Simple) OU restructuration lourde :
  **diff du texte RENDU** avant/après (`dump-text.mjs` desktop / `dump-dom.mjs` mobile),
  comparé en **normalisant les espaces** (les NBSP ` `/` ` doivent être
  neutralisés avant le diff, sinon faux positifs). Pour un sommaire : le seul écart
  toléré = les titres H2 réutilisés en nav.

---

## 2. Direction artistique actée — Palette 1 « Héritage Bordeaux »

Réf. maquettes (NON versionnées, absentes du worktree → lire en lecture seule dans
`../rythmologue/maquettes/`) : `final/hero-cisele.html`, `iteration6/p2-immersif.html`,
`iteration8-palettes/p1-bordeaux.html`.

**Règle de couleur cardinale** : fond ivoire · **bordeaux dominant** (surfaces +
action) · **or accent**. **Marine/navy = TEXTE UNIQUEMENT** (titres, ghost). **AUCUN
aplat bleu.** Vérif systématique : `grep -rE "(bg|from|to|via)-(ink|marine|navy|slate)" src/` = 0.

### Palette (`tailwind.config.js` + variables CSS `globals.css`)
| Token | Hex | Usage |
|---|---|---|
| `bordeaux` | `#7B1C42` (deep `#5C1030`, soft `#A85875`, glow `#9E3358`) | dominant + action |
| `or` | `#C9A96E` (patine `#9A7526`, clair `#E4C88E`, soft `#E2D2B0`) | accent |
| `craie` | `#FFFDF9` (soft `#FAF7F2`, pure `#FFFFFF`) | fonds ivoire |
| `encre` | `#2B0F1D` (nuit `#1E0A14`) | bandes sombres = bordeaux-noir, **jamais navy** |
| `marine` | `#0E2F47` | **texte seul** (titres, ghost) |
| `ardoise` | `#1D272F` (soft `#3A444E`) | corps de texte |
| `brume` | `#5A6570` (light `#8A94A0`) | légendes / secondaire |

**Contraste or (AA)** : or sur ivoire → **`or-patine` `#9A7526`** (jamais `#C9A96E` en
texte sur clair) ; or sur fond sombre → **`or-clair` `#E4C88E`**.

### Stratégie « tokens legacy remappés » — À CONSERVER
Les anciens tokens sont remappés → nouvelle palette : `signal`/`prune`/`petrole`/`alert`
→ **bordeaux** ; `ink` → **navy #0E2F47** ; `paper` → **ivoire** ; `gold` → **or** ;
`slate` → **brume**. ⇒ les pages non refondues se re-skinnent seules. **Piège** :
`bg-ink`/`bg-*-ink` reste un **aplat navy** (interdit) → toujours vérifier au grep.

### Polices (chargées `index.html`) & acquis
- **Fraunces** = `font-display` · **Inter** = `font-sans` · **Space Mono** = `font-mono`.
- Global `h1,h2,h3` = `font-display text-marine`, `letter-spacing:-0.02em`, `text-wrap:balance`.
- Ombres 2 couches teintées (jamais noires) : `shadow-card/lift/photo/chip/btn/nav`.
- Rayons `rounded-card`(8px)/`xl2`(20px)/`pill`. Largeurs `max-w-prose`(46ch)/`reading`(68ch)/`def`(720px)/`edge`(1160px).
- Easing `[0.22,1,0.36,1]`. Utilitaires CSS : `.bg-ivoire-halo`, `.grain`, `.grain-dark`,
  `.link-underline`, `.scroll-strip`, `.eyebrow`, **`.acc*`** (accordéon, voir §4).
- Animations : `fade-up` (framer-motion `whileInView`), `beat`, ECG `ecg-draw`.

---

## 3. Architecture route → composant (CAPITAL — `App.jsx` est GELÉ)

Le contenu verbatim des pages « Simple » vit **dans `App.jsx`** (props `blocks`,
`title`, `answer`…), pas dans les composants. On ne restyle que le **renderer** ;
une refonte de composant re-skinne plusieurs routes.

| Composant | Routes servies | État |
|---|---|---|
| `Home.jsx` | `/` | ✅ |
| `FibrillationAtriale.jsx` | `/arythmies/fibrillation-atriale` | ✅ |
| `Ablation.jsx` | `/traitements/ablation-catheter` | ✅ |
| **`Simple.jsx`** | `/arythmies/palpitations`, `/arythmies/types-tachycardie`, `/arythmies/holter-implantable`, `/traitements/pacemaker`, `/traitements/defibrillateur`, `/montres-connectees-telesuivi`, `/cardio-check-up`, `/prevention`, `/mentions-legales`, `/politique-confidentialite`, 404 | ✅ (11 routes) |
| `About.jsx` | `/dr-sana-amraoui` | ✅ |
| `Faq.jsx` | `/faq` | ✅ |
| `Hub.jsx` | `/arythmies`, `/traitements` | ✅ (aligné bordeaux) |
| `Contact.jsx` | `/contact` | ✅ restylé — ⚠️ page ORPHELINE, route absente (cf. §9) |
| `Blog.jsx` / `Article.jsx` | `/blog`, `/blog/:slug` | ✅ (habillage léger + fix aplat bleu) |

---

## 4. Composants créés / refondus + API

### Créés (non suivis)
- **`components/ui/Accordion.jsx`** — `<Accordion sections={[{h, body, id?}]} idPrefix="x" />`.
  Pattern accessible : `<h2><button aria-expanded aria-controls>` + panneau `.acc-panel`.
  1ʳᵉ section ouverte (`useState(new Set([0]))`). Contenu **toujours rendu** (jamais monté
  au clic) ; repli visuel via CSS `.acc-panel` (grid-rows 0fr↔1fr). **Forcé déplié ≥1024px.**
  `id` sur le wrapper `.acc` = ancre pour le sommaire.
- **`components/ui/EcgRail.jsx`** — `<EcgRail sticky className />`. Panneau sombre avec 2
  tracés `ECGLine` or superposés. `hidden lg:block` (masqué mobile). Sticky par défaut.
- **`components/ui/SectionNav.jsx`** — `<SectionNav sections={[{h, id}]} sticky />`. Sommaire
  sticky desktop. Réutilise les titres H2 comme ancres, surligne la section active
  (IntersectionObserver). `hidden lg:block`. **Prop `sticky` (déf. `true`)** : passer
  `sticky={false}` quand le sommaire est déjà empilé DANS un bloc sticky parent (montres :
  photo + sommaire dans un même conteneur sticky) → évite un sticky imbriqué qui se battrait
  sur le même offset `top-28`.
- **`components/ui/Timeline.jsx`** — `<Timeline title items={[{year, name, institution}]} />`.
  Frise verticale (fil + points or). **Conserve l'ordre exact** des items. Utilisé par About.

### Refondus (modifiés)
- **`PageHero.jsx`** — hero de page compact partagé : `bg-ivoire-halo`, aligné gauche,
  breadcrumb (slashes or), Eyebrow (filet or) + titre Fraunces marine + answer, ECG
  bordeaux `opacity-12`. **Sans photo.** Props `crumbs, eyebrow, title, answer, variant`.
- **`InlineCTA.jsx`** — bande CTA : `bg-gradient-to-br from-bordeaux to-encre` + `grain-dark`
  + bouton `variant="invert"`. (Avant : aplat navy `bg-ink`.)
- **`primitives.jsx`** — `Button` variantes `primary/signal/ghost/**invert**` (`invert` =
  `bg-craie text-bordeaux`, pour CTA sur bande sombre). Aussi `Container/Section/Eyebrow/Reveal`.
- **`AnimatedStat.jsx`** — `<AnimatedStat value label alert />`. Count-up **seulement** si
  nombre ≥ 1000 ; sinon valeur verbatim. Espace interne des nombres **insécable** (` `
  via `String.fromCharCode(0x00a0)`). Taille `text-[clamp(1.5rem,3vw,2.25rem)]` + `text-wrap:balance`.
  Seul usage = FA (grille stats).
- **`StickyBookingBar.jsx`** — barre mobile site-wide, `bg-bordeaux` (avant navy).
- **`ECGLine.jsx`** — prop `strokeWidth` ajoutée. `stroke` défaut `var(--petrole)`=bordeaux ;
  couleur via prop `stroke` (ex. `#E4C88E`), opacité via className.

### CSS accordéon (`globals.css`, `@layer components`)
```
.acc-panel { display:grid; grid-template-rows:0fr; transition:grid-template-rows .35s … }
.acc-panel[data-open="true"] { grid-template-rows:1fr }
.acc-panel > .acc-panel-inner { overflow:hidden }
.acc-chevron { … carré tourné 45° ; [aria-expanded="true"] → -135° }
@media (min-width:1024px){ .acc-panel{ grid-template-rows:1fr !important } .acc-chevron{display:none} .acc-trigger{cursor:default} }
```

---

## 5. Le pattern densification (feedback Maneesh, validé CEO = directive)

**Desktop « trop de blanc » (centré) → split latéral. Mobile « trop lourd » → accordéon.**

- **Desktop** : alignement latéral — prose à gauche, **rail** à droite (jamais de prose
  centrée en colonne perdue). Le rail varie selon la page (voir tableau ci-dessous).
- **Mobile** : prose longue multi-sections → **accordéon `Accordion`** (1ʳᵉ ouverte,
  contenu dans le DOM). Prose courte (≤3 §) → split simple sans repli.
- **GEO** : le contenu replié reste TOUJOURS dans le DOM (repli CSS, jamais monté au clic).
  Prouvé par `dump-dom.mjs` (textContent mobile contient les sections repliées).

### Répartition des rails PAR PAGE
| Rail | Pages | Règle |
|---|---|---|
| **Sommaire** (`SectionNav`) | FA (9 sect.), types (7), pacemaker (6), defibrillateur (7), holter (4) | `sections ≥ 4`, non-photo |
| **Rail ECG** (`EcgRail`) | palpitations (3), prevention (2), ablation (2), légal/404 | `sections < 4`, non-photo |
| **Photo + sommaire** | montres (photo ET ≥4 sect.) | photo + `SectionNav sticky={false}` empilés dans UN bloc sticky (grid item) |
| **Photo seule** | cardio-check-up (photo, page courte) | photo seule dans le bloc sticky |
| **Panneau ECG intro** | Home (section `#approche`) | cas spécial home |
| **Portrait** | About (portrait détouré sticky = le visuel) | cas spécial |

`Simple.jsx` décide seul : `useAccordion = sections.length>=2 && pCount>=4` ;
`useSommaire = sections.length>=4` ; photo → layout photo.

**À FAIRE plus tard** : rail « voir la vidéo » sur Ablation quand les médias YouTube de
la cliente seront intégrés (elle a une vidéo du déroulement d'une ablation, cf. Notion)
— remplace le rail ECG, média réel, rien d'inventé.

---

## 6. État page par page

### ✅ FAIT (validées CEO, 390 + 1440, verbatim prouvé)
- **Home** : hero immersif (photo `/dr_photo.jpeg` + voile bordeaux, titre blanc/or animé,
  ECG or), bandeau 3 chiffres (13px craie/95 sur `bg-[#1a0410]/55` — lisible), `InfoBar`
  3 cellules (`const INFOBAR_VARIANT`), trust bar, **intro `#approche` en split 2 col**
  (prose gauche + panneau ECG animé droite `hidden lg:block`), cartes symptômes, bande
  sombre traitements (01/02/03), bio, blog, Cardio Check-Up, reconnaissance, CTA bordeaux.
- **FA** : gabarit de référence. Hero compact. Prose = **`FA_SECTIONS`** (9 sections
  verbatim) en `Accordion` + **`SectionNav`** (sommaire). Stats `AnimatedStat` corrigées.
  Mécanisme 2-col, 3 formes, traitements, InlineCTA, à lire aussi.
- **Ablation** : chapô visible + `ABL_SECTIONS` (2 sections) en `Accordion` + **`EcgRail`**.
  Puis mécanisme 2-col, photo plateforme, **cartes énergies** (paraphrasées — NE PAS TOUCHER,
  dédup Kunta), InlineCTA.
- **Simple.jsx** (11 routes) : auto-détection split/accordéon/sommaire/ECG/photo. Vérifiées :
  palpitations, types (screenshots) + holter, pacemaker, defibrillateur, montres,
  cardio-check-up, prevention (captures de contrôle, zéro anomalie).
  **Correctif sticky (2026-07-21)** : le bloc photo est désormais un GRID ITEM sticky (Reveal
  à l'intérieur, cf. §7). Montres (≥4 sect.) empile **photo + sommaire** dans ce bloc sticky ;
  cardio-check-up (court) = photo seule sticky. Vérifié par scroll long 1440 (bloc épinglé puis
  décroché en bas de piste) + mobile 390 (photo + accordéon, sommaire masqué). Verbatim : cardio
  & about IDENTIQUES ; montres = seul ajout = sommaire (H2 réutilisés en nav, écart toléré §1).
- **About** : bio latérale (portrait `/about-amraoui-v2.png` sticky) + section Parcours =
  **2 `Timeline`** (Diplômes | Expériences), **ordre exact conservé**, empilées en mobile.
  Phrase « mention félicitations du jury » verbatim. (Bonus : l'ancien `CategoryDropdown`
  ne rendait pas ses items dans le DOM replié — corrigé.)
- **Faq** : accordéon **`<details>` natif** restylé (exception, voir §7), 1ʳᵉ Q ouverte,
  6 catégories, **schema FAQPage conservé**.

### ✅ FAIT — session 2026-07-21 (suite)
1. **`Hub.jsx`** (`/arythmies`, `/traitements`) — cartes alignées sur l'idiome bordeaux
   (`border-bordeaux/12`, `text-marine`, `text-brume`, flèche/chip bordeaux, `h-full`).
   Alignement vérifié 390/1440 ; section vidéos traitements OK. Verbatim identique.
2. **`Blog.jsx`** — **aplat bleu `bg-marine` (chip filtre actif) → `bg-bordeaux`** ; cartes
   & chips alignés bordeaux. 390/1440 OK, verbatim identique.
3. **`Article.jsx`** — habillage léger : corps `text-ardoise` (lisibilité), titres `text-marine`,
   puces/citation/liens bordeaux, tip normal bordeaux + tip **urgent = accent or** (distinct sans
   rouge/corail). 390/1440 OK, verbatim identique.
4. **`Contact.jsx`** — **restyle complet** (Doctolib bordeaux+or, cartes ivoire bordées bordeaux,
   « Bon à savoir » or-patine, formulaire bordeaux, AA). ⚠️ PAGE ORPHELINE (route absente, cf. §9) :
   vérifié 390/1440 via route temporaire retirée aussitôt (`git diff` App.jsx vide).

### ⏳ RESTANT
- Passe **`ui-ux-pro-max`** (hiérarchie/AA/espacements/hover-focus), responsive **768** en plus,
  **diff de contenu final** vs base (zéro écart attendu).
- **A11y globale — assombrir l'or-patine EN USAGE TEXTE (décidée, à faire d'un coup)** :
  `or-patine #9A7526` sur ivoire ≈ **~4:1**, sous le seuil AA 4.5:1 pour du petit texte.
  Concerne TOUS les usages texte de l'or sur clair : eyebrows (`.eyebrow`), institutions
  des `Timeline` (petites capitales), années/labels or-patine divers. Cible : passer à un
  or texte ~**#8A6A1E / #856520** (≥ 4.5:1) **partout d'un coup**, eyebrows compris — un seul
  patch cohérent (idéalement via la variable `--color-or-patine` / token `or.patine`).
  ⚠️ NE PAS toucher l'or décoratif (filets, nœuds, bordures, or-clair sur fond sombre) : eux
  n'ont pas d'exigence AA texte. Choix acté équipe 2026-07-22 (chips bordeaux + small-caps
  or-patine gardés pour l'instant au nom de la cohérence avec le langage eyebrow existant).
- Décision routage **Contact** (§9) puis, si actée, re-vérif finale de la page en conditions réelles.

---

## 7. Pièges connus (déjà rencontrés — ne pas les refaire)

- **`position:sticky` enveloppé dans `<Reveal>` (framer-motion) = MORT** (bug corrigé 2026-07-21).
  Deux causes cumulées : (1) `Reveal` (motion.div) shrink-wrap → devient le containing block du
  sticky à la hauteur de l'image seule → **zéro course** ; (2) son `transform` d'animation sur un
  ancêtre perturbe le sticky. **Règle** : le `lg:sticky lg:top-28` doit vivre sur le **GRID ITEM**
  (dans une grille `items-start`, le containing block du grid item = la piste pleine hauteur → course
  réelle), et `Reveal` doit être **À L'INTÉRIEUR** de cet élément sticky. Concernait montres/cardio
  (Simple.jsx, photo) et About (portrait). ⚠️ Ne JAMAIS remettre `sticky` sur un enfant d'un `Reveal`.
  NB : SectionNav/EcgRail en rail droit marchaient déjà car leur grille est en `stretch` (défaut, pas
  `items-start`) → le grid item s'étire et le sticky interne a de la course.
- **Token `to-encre-nuit` (PAS `to-nuit`)** : `nuit` est une nuance de `encre`. `to-nuit`
  → dégradé transparent (bug). Toujours `to-encre-nuit`/`from-encre`.
- **`bg-ink` = aplat navy interdit** (remap `ink`→navy). Grep à chaque page.
- **`<details>` natif vs accordéon custom** : Chrome récent masque le contenu des
  `<details>` fermés via `content-visibility` sur un pseudo non surchargeable → on **NE
  PEUT PAS forcer l'ouverture en desktop**. C'est pourquoi la **prose** utilise
  l'`Accordion` custom (grid-rows, déplié ≥1024px). **FAQ fait exception** : c'est un vrai
  accordéon Q/R replié sur *tous* les breakpoints (pas de force-open) → `<details>` natif
  y est correct, et le contenu reste dans le DOM (textContent) + schema FAQPage.
- **Stats NBSP** : le count-up d'`AnimatedStat` mangeait les espaces / cassait « 230 000 ».
  Corrigé : espace interne insécable ` `, count-up ≥1000 seulement, taille adaptative.
  Pour les diffs de texte rendu, **neutraliser les NBSP** (` `/` ` → espace) avant compare.
- **Screenshots + reduced-motion** : les `whileInView` framer-motion ne se déclenchent pas
  sous temps virtuel → capturer avec `--force-prefers-reduced-motion=reduce` (déjà dans les scripts).
- **Capture pleine page > ~7000px** → tuiles (géré par `shot.mjs`, tuile ~6500px).
- **Home desktop 1440 pleine page = HANG** : le `blur(28px)` du fond hero desktop rasterisé
  en software (`--disable-gpu`) sur 1440px × 2 tuiles est ~infini. Contournement :
  `shot-section.mjs` (clip d'une section, GPU actif). ⚠️ Le hero home (`section.grain`)
  hang même avec GPU (blur scale 2) → capturer la home en **mobile 390** (OK) pour le hero,
  ou une région **hors hero** en desktop. Les pages à `PageHero` ivoire-halo (toutes sauf
  home) n'ont pas ce problème → `shot.mjs` direct.
- **`shot-hero.mjs` déforme les hero `vh`** : il fixe le viewport = hauteur de capture, donc
  `min-h-[88vh]` explose. Ne l'utiliser QUE sur des pages sans hauteur `vh`. Préférer
  `shot.mjs` (viewport réaliste 900 + tuiles) ou `shot-section.mjs` (clip d'un sélecteur).

---

## 8. Outillage de vérif (scratchpad de session — À RECRÉER si session neuve)

⚠️ Le scratchpad est **éphémère** (`/private/tmp/claude-501/…/scratchpad/`). Une session
neuve doit **recréer** ces scripts. Méthode commune : **Chrome headless piloté en CDP brut**
via le `WebSocket` global de Node 22+ (`--headless=new --remote-debugging-port=<port>` ;
prendre la cible `type==='page'` sur `GET /json`, PAS `/json/version`).

Chemin de base : `/private/tmp/claude-501/-Users-bens-Desktop-projetDRamraoui/7782effc-b73d-4c12-ab98-bf99d6ae848a/scratchpad/`

| Script | Usage | Rôle |
|---|---|---|
| `shot.mjs` | `node shot.mjs <url> <width> <prefix>` | Capture par tuiles. `deviceScaleFactor` 2 si <640, sinon 1. Viewport réaliste (900) + `captureBeyondViewport`. Le standard. |
| `shot-section.mjs` | `node shot-section.mjs <url> <w> <sélecteur CSS> <out.png> [padTop] [extra]` | Clip d'une **section** (`getBoundingClientRect`), GPU actif → contourne le hang du blur. |
| `shot-hero.mjs` | `node shot-hero.mjs <url> <w> <h> <out.png>` | Capture haut de page (0→h). ⚠️ déforme les hero `vh` (cf. §7). |
| `dump-text.mjs` | `node dump-text.mjs <url> <out.txt>` | `innerText` de `#contenu` (desktop 1280 → accordéons forcés ouverts = texte complet). |
| `dump-dom.mjs` | `node dump-dom.mjs <url> <out.txt> [width]` | `textContent` de `#contenu` (inclut le contenu **replié/masqué** → preuve GEO). |
| `verbatim-diff.mjs` | `node verbatim-diff.mjs <orig.jsx> <new.jsx>` | Diff nœuds texte + littéraux accentués entre 2 **sources** JSX. |
| `measure.mjs` | `node measure.mjs <url> <width>` | `scrollHeight` du DOM (diagnostiquer une hauteur aberrante avant capture). |

**Recette verbatim par page** :
1. Snapshot source (`cp` la source ou `git show d96e9c8:<f>`) + `dump-*` du texte rendu AVANT.
2. Restructurer.
3. `verbatim-diff.mjs` (contenu inline) OU `dump-*` APRÈS + diff normalisé-NBSP (renderer/restructure).
4. Preuve GEO accordéon : `dump-dom.mjs` mobile contient les sections repliées.
5. Grep aplats bleus = 0. Captures 390 ET 1440.

---

## 9. Décisions EN ATTENTE (ne pas trancher seul)

**À soumettre au GROUPE à la preview (listées par le CEO, 2026-07-22) — décisions de
structure/périmètre, ne rien trancher seul :**
- **FAQ dans la navbar** : faut-il ajouter un lien « FAQ » à la nav principale ?
  Décision de structure. **NE PAS l'ajouter** tant que le groupe n'a pas tranché
  (actuellement absente de `primaryNav` ; la FAQ reste accessible via footer/liens).
- **Icônes réseaux sociaux (footer)** : remplacer/compléter les libellés texte
  « LinkedIn · YouTube · Instagram » du footer par des icônes ? À arbitrer.
- **Routage `/contact` + formulaire sans backend** : router `/contact` ou non (cf. page
  orpheline ci-dessous), ET le formulaire de contact n'a pas de backend (pas d'endpoint
  d'envoi) — décider du mécanisme (mailto, service tiers, ou retrait du formulaire).
- **Dédup cartes FA/Ablation** (voir aussi ci-dessous) : cartes paraphrasées qui se
  recoupent entre les deux pages — décision de dédup.
- **Variante InfoBar (home)** : `'bordeaux'` (livré) vs `'ivoire'` — `INFOBAR_VARIANT`.
- **Structure `/en`** (version anglaise du site) : périmètre et arborescence à définir.

**Décision a11y ACTÉE (à exécuter d'un coup plus tard, cf. §6 RESTANT)** : assombrir
l'`or-patine` en usage TEXTE (~4:1 → viser 4.5:1), eyebrows compris.

---

- **Contact.jsx = page orpheline** : aucune route dans App.jsx (`<Route path="/contact">`
  absent — gap PRÉEXISTANT au commit de base d96e9c8, App.jsx inchangé/gelé ; tous les CTA
  « Prendre rendez-vous » pointent vers `DOCTOLIB_URL`). L'ancien site Wix avait un lien
  Contacts cassé (pointait vers la home). **Router `/contact` ou pas = décision de périmètre
  Kunta/Maneesh.** Le restyle Contact est **prêt** si oui (fait 2026-07-21 : classes only,
  verbatim préservé, 0 aplat bleu, AA). Vérifié en 390+1440 via une route `/contact`
  **temporaire** dans App.jsx, retirée aussitôt après capture → `git diff src/App.jsx` **vide**
  (App.jsx byte-identique à la base). Méthode à réutiliser pour re-vérifier Contact tant que
  la route n'est pas actée.

- **Dédup FA/Ablation (Kunta)** : les **cartes paraphrasées** (grille énergies d'Ablation,
  et contenus FA/Ablation qui se recoupent) attendent une décision de dédup. **NE PAS les
  toucher** — répliquer le gabarit tel quel, on ajustera après.
- **Vidéos cliente** : elle a des médias YouTube (dont le déroulement d'une ablation).
  Quand intégrés → rail « voir la vidéo » sur Ablation (§5), et lien vidéo holter déjà en place.
- **Variante InfoBar (home)** : `const INFOBAR_VARIANT` dans `Home.jsx` — `'bordeaux'`
  (bande sombre, livré) ou `'ivoire'` (ivoire bordé or). L'équipe tranche.
- **Photo hero home** : `/dr_photo.jpeg` (portrait souriant, validé). `HERO_PHOTO` en tête de `Home.jsx`.

---

## 10. Interdictions & livraison

- **⚠️ `origin` = repo PUBLIC de Kunta → PUSH BLOQUÉ tant que le repo n'est pas passé
  en privé.** Signalé au groupe dans le message de preview. Commits **locaux uniquement**
  sur `bens/design-immersif` ; **aucune action vers `origin`**. Livraison = **preview Vercel**.
- **Aucun push git** (cf. ci-dessus). Commits locaux OK une fois le GO CEO donné.
- **Aucune** modification de texte, de route, de SEO (fichiers gelés §1).
- **Aucune image stock/générée** (la cliente n'a pas fourni d'images pour les pages
  intérieures — question ouverte de son côté). Ne varier les visuels qu'avec l'existant
  (ECG animé, sommaire, portrait, photos déjà présentes).
- **Aucune nouvelle dépendance** sans demander au CEO.
- **Livraison finale** : `npx vercel --yes` → **PREVIEW uniquement, jamais `--prod`**.

---

## 11. Session « design immersif » (2026-07-22) — état final (avant GO commit/preview)

Tout ci-dessous est **livré, vérifié à l'œil nu et validé par le CEO** par lots successifs.
**Rien n'est commité** : en attente du GO explicite du CEO pour commit + deploy preview.

### Chantier 1 — Prose éditoriale
- **About** : 1er paragraphe en **chapô** (Fraunces, ~1.5rem, marine) ; **exergue magazine**
  = *reprise verbatim* de la phrase « Au-delà de son expertise technique, le Dr Amraoui place
  l'humain et l'écoute au cœur de sa pratique. » (Fraunces italique bordeaux, guillemet « or via
  **pseudo-élément CSS `.exergue::before`** → HORS `textContent`, donc l'exergue est le seul écart).
- **Corps éditorial serif** (Fraunces `text-[1.0625rem]`, `leading-1.72`, couleur **`encre`**
  chaude) appliqué à **tout le contenu narratif non-légal** : About (bio, `text-[1.15rem]`),
  toutes les pages **Simple non-légales**, **FA**, **Ablation**, **réponses FAQ**, **corps
  d'article de blog**. **Pages légales (`/mentions-legales`, `/politique-confidentialite`)
  gardées en Inter sobre** (gate `legal` dans `Simple.jsx` ; prop **`serif`** sur `Accordion`).

### Chantier 2 — Timelines (About), `Timeline.jsx`
Années en **chips bordeaux plein / texte ivoire** (année en **Fraunces semibold**, cf. Corr. A) ;
nœuds pleins **or + halo** ; fil vertical **dégradé or→bordeaux** ; intitulés Fraunces marine ;
institutions **petites capitales `or-patine`** (transform CSS → textContent inchangé) ; carte
ivoire légère au survol desktop. Ordre exact conservé, « félicitations du jury » verbatim.

### Chantier 3 — Heros intérieurs sombres (`PageHero.jsx`) — un seul édit → toutes les pages
Dégradé `#1a0410 → #230816 → #2c0f1e → #431325 (rosé)` + halos or/bordeaux + **fondu bas vers
l'ivoire** (soude à la page). H1/chapô en **craie**, breadcrumb `craie/75`, **eyebrow + filet or
clair**. **Contraste AA vérifié par calcul** (~11:1 min sur le pire fond). **La HOME ne change pas.**
- **ECG or (`#E4C88E`, opacité 0.6)** : **calé DANS la bande basse SOUS le bloc texte** — le
  `pb` garantit qu'il **ne croise JAMAIS** titre/chapô quel que soit le nb de lignes (desktop ET
  390), et il **se dissout dans le fondu ivoire**. (⚠️ Correction bloquante : l'ancienne version
  le posait derrière le texte → illisible.)
- **`Navbar.jsx`** : `onHero = !scrolled` (nav claire en tête de **toute** page, plus seulement la
  home) + underline d'onglet actif **or** sur le hero sombre.

### Correction A — Voix « mono » retirée PARTOUT (`grep font-mono` = 0)
- **Numéraux → Fraunces** : chips années, `AnimatedStat` (grands chiffres, NBSP « 230 000 »
  préservé), kickers `01/02/03` (Home/FA/Ablation), années dropdown.
- **Labels/eyebrows/métadonnées → Inter petites capitales** (`font-sans font-medium uppercase
  tracking-eyebrow`, tailles/couleurs inchangées) : footer, eyebrows, badges, métadonnées blog,
  durées vidéo, téléphone InfoBar.
- **`index.html`** : **Space Mono retiré** du chargement Google Fonts. Le token Tailwind `mono`
  subsiste (inutilisé, fallback `ui-monospace`).
- **Décision CEO** : bandeau chiffres Home + métadonnées blog **restent en Inter petites
  capitales** (ce sont des phrases, pas des nombres) — ne pas passer en Fraunces.

### Correction F — FAQ (`Faq.jsx`)
Questions **Fraunces marine** (`text-lg/xl`), réponses en corps éditorial, **intertitres de
catégorie = ruptures de chapitre** (`mt-16`, **filet or pleine largeur**, un cran au-dessus des
eyebrows). `<details>` conservé (replié, contenu dans le DOM), **schema FAQPage intact**.

### Vérification finale (toutes vertes, 2026-07-22)
- **Verbatim** : dump `textContent` des 19 pages (390) vs **base d96e9c8** (via `git stash` →
  build base → dump → pop) → **aucune phrase médicale perdue** ; Article Holter re-dumpé après
  passage en serif = **identique** (3396 chars). Fichiers gelés byte-identiques.
  **Écarts tolérés = sommaires (H2 réutilisés en nav) + exergue About uniquement.**
- **GEO** : dumps faits en **390** (accordéons repliés) → le contenu replié est bien dans le DOM.
- `grep font-mono` = **0** · `grep` aplats marine/navy = **0** · build OK.
- **Sticky** re-testé (scroll long) : About (portrait, course réelle dans sa section) + 5 rails +
  montres = tous épinglés `top-28`.
- **Captures 1440 + 390 de toutes les pages** dans `_captures-final/` (non suivi, ne pas committer).

### Fichiers de ce lot (design uniquement, aucun texte modifié)
`PageHero.jsx`, `Navbar.jsx`, `About.jsx`, `Timeline.jsx` (nouveau), `Faq.jsx`, `Simple.jsx`,
`Accordion.jsx` (prop `serif`), `Article.jsx`, `FibrillationAtriale.jsx`, `Ablation.jsx`,
`Home.jsx`, `AnimatedStat.jsx`, `CategoryDropdown.jsx`, `Footer.jsx`, `globals.css`
(`.exergue::before`), `index.html`.

### Restant après le GO du CEO
1. `ETAT` déjà à jour. 2. Commit (message à convenir) + `npx vercel --yes` (**preview only**).
3. Puis, plus tard : passe a11y `or-patine` texte (§6/§9), passe `ui-ux-pro-max`, responsive 768,
   et les décisions de structure du groupe (§9).

---

## 12. Session V2 (2026-07-22) — feedback Maneesh (SEO lead) sur la preview v1

Retour Maneesh : trop dense/pavés (« blog ou livre »), pas d'images/vidéos/interactif
sur les pages produit, pas de FAQ sur les pages, police « trop fancy » ; réf design =
`cardio-check-up.com` (serif titres + sans corps, cartes/chips, bandes ivoire, FAQ accordéon).

### Étape 1 — Police corps → Inter (global)
Corps éditorial Fraunces perçu « trop fancy » → **Inter propre, `text-ardoise`, `leading-1.75`**.
Fraunces conservé UNIQUEMENT pour : `h1-h3`, chiffres `AnimatedStat`, chips années `Timeline`,
exergue About (italique), pull-quote article (même dispositif magazine). FAQ : questions **Inter
semibold**, réponses Inter. Pages légales inchangées. Fichiers : `Simple.jsx` (const `proseEditorial`/
`liEditorial`), `Accordion.jsx` (branche `serif`), `About.jsx` (chapô+bio), `Faq.jsx`, `Ablation.jsx`
(chapô), `Article.jsx` (×3). ⇒ `grep "font-display.*text-encre"` = 0 · `grep text-encre` = 0.

### Étape 2 — Formatage anti-pavés (verbatim strict)
**Nouveau `components/ui/LabeledProse.jsx`** : un paragraphe menant par un `<strong>` (motif
`Définition : / Symptômes : / Cause : / Traitement :` + sous-types) → **rangée à picto SVG maison
+ filet or gauche** (`border-l-2 border-or/30 pl-9`). Le `<svg>` est **absolu, aria-hidden, sans
nœud texte** ⇒ `textContent` INCHANGÉ (verbatim/GEO). Pictos : info/ECG/loupe/croix médicale/losange.
- `Simple.jsx` `BlockContent` : `<p>` → `<LabeledProse>` (couvre les 11 routes Simple).
- `LabeledProse.decorateParagraphs(body)` : décore les `<p>` de 1er niveau menés par `<strong>` dans
  un arbre déjà écrit ; branché dans **`Accordion.jsx`** ⇒ FA (`faSecs`) + Ablation (`ABL_SECTIONS`).
  No-op sur les bodies « Simple » (ce sont des composants, pas des `<p>`). **Cartes énergies Ablation
  (`energies.map`, hors accordéon) NON touchées** (dédup Kunta).
- Page témoin `/arythmies/types-tachycardie` validée au CHECKPOINT (GO CEO reçu), puis généralisé.

### Étape 3 — FAQ par page + lien navbar
- **`src/data/faq.js`** (nouveau) : source unique des 20 Q/R (6 catégories, avec `key`), extraites
  de `Faq.jsx` (qui les importe désormais → rendu /faq identique). Mapping **`pageFaq`** (route → Q/R
  **par RÉFÉRENCE**, zéro duplication de chaîne) + helper `faqSchemaFor`.
- **`components/ui/PageFaq.jsx`** (nouveau) : section « Vos questions, nos réponses », `<details>`
  natif (contenu dans le DOM = GEO) + **`<script type="application/ld+json">` FAQPage par page** +
  lien « Voir toutes les questions → /faq ». Branché : `Simple.jsx` (via `path`), `FibrillationAtriale.jsx`,
  `Ablation.jsx`, `Hub.jsx`. Légal/404 sans mapping → rien.
- **Navbar** : item `{ FAQ, /faq }` ajouté à `primaryNav` (⇒ desktop **et** drawer). Nav passée à
  `gap-5 xl:gap-7` → 6 items tiennent à **1024-1280 sans wrap** (vérifié en capture).

### Étape 4 — Vidéos YouTube (existantes de la Dr)
`YouTubeEmbed` (déjà là). URLs réelles dans `content.js` `treatmentVideos`.
- **Ablation** : section « En vidéo » (2 embeds : Comprendre l'ablation `VKK9bjPBDpg` + électroporation
  `BjDfsH-kozo`).
- **Holter** (`/arythmies/holter-implantable`) : embed `XusqaX3z1U8` via map `PAGE_VIDEO` dans `Simple.jsx`.

### Étape 5 — Images : inventaire + placeholder
- **Vraies images déjà en place** : `dr_photo.jpeg` (hero home), `about-amraoui-v2.png` (portrait About),
  `montres-ecg.png`, `cardio-checkup.png`, `ablation-eplab.png`, QR footer. **Dispo non utilisées** :
  `dr_photo_2.jpeg`, `hero-amraoui-v3.png`, `about-amraoui.png`. **contenu-wix** = keyframes vidéo +
  bandeaux getty stock + vignettes 111px (rien de haute-déf réutilisable au-delà de l'existant).
  `Gemini_Generated_Image_*` **absents du disque**.
- **`PhotoFrame.jsx` (no-src) enrichi** = placeholder standard « facile à remplir » : **bloc ivoire
  (`bg-ivoire-halo`) + tracé ECG maison + légende + coins or**. Dès qu'un `src` est fourni → vraie `<img>`.
- Branché en **bande-lead** sur les pages produit sans photo via map `PAGE_IMAGE` (`Simple.jsx`) :
  types-tachycardie, palpitations, pacemaker, defibrillateur, prevention (`src: null` → renseigner plus tard).

### Correctifs cliente (voir bannière en tête)
1. **Titre unifié** (2 heros) — écart verbatim autorisé. 2. **Accroche rejetée** — non remplacée
   (attente). 3. **Adresses** — seule « Hôpital Américain de Paris » dans contenu-wix ; rien modifié.

### Nouveaux fichiers V2
`src/data/faq.js`, `src/components/ui/LabeledProse.jsx`, `src/components/ui/PageFaq.jsx`.
### Modifiés V2
`Simple.jsx`, `Accordion.jsx`, `About.jsx`, `Faq.jsx`, `Ablation.jsx`, `Article.jsx`,
`FibrillationAtriale.jsx`, `Hub.jsx`, `Home.jsx`, `Navbar.jsx`, `PhotoFrame.jsx`, `ETAT-SESSION-DESIGN.md`.
### Gelés — inchangés (re-vérifiés) : `App.jsx`, `site.js`, `content.js`, `Seo.jsx`.
