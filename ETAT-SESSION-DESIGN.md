# État session — Refonte design site Dr Amraoui (rythmologue.fr)

> **Document de reprise autonome.** Une session neuve doit pouvoir continuer à
> partir de ce seul fichier, sans autre contexte. Dernière mise à jour : 2026-07-23 (V2.5.1).
>
> **⚑ FIX V2.5.1 (2026-07-23, même jour) — voir fin de §18.** CTA nav « cassé » sur les
> captures Bens = FAUSSE RÉGRESSION : deux serveurs dev PÉRIMÉS (01:19 ::1 et 03:55
> 127.0.0.1, antérieurs à v2.5) servaient un CSS Tailwind SANS les classes v2.5
> (config figée au démarrage du serveur) — le build était correct. Serveurs tués +
> décision produit : **CTA nav en OUTLINE ADAPTATIF** (hero sombre → outline craie ·
> barre claire scrollée → outline `action`, hover rempli) + **Parcours densifié/animé**
> (rangées staggerées, hairlines dessinées, reduced-motion statique). UN commit
> au-dessus de `2f89ecf`. ⚠️ Règle : après tout changement de `tailwind.config.js`,
> REDÉMARRER `npm run dev`.
>
> **⚑⚑⚑⚑⚑⚑⚑⚑ Session V2.5 « feedback Maneesh + Palette B » 2026-07-23 — voir §18.**
> **ÉTAT : FAIT + VÉRIFIÉ, COMMIT LOCAL UNIQUE sur la branche NEUVE `bens/polish-v2.5`
> (créée depuis `7a3f42c` = v2.4 ; `bens/polish-v2.2` reste INTACTE au commit près — le
> Shareable Link du groupe pointe dessus). AUCUN deploy, AUCUN push.** Feedback Slack
> Maneesh sur la preview v2.4 + demande Bens (palette alternative). ⚠️ Le point Maneesh
> « structurally still a lot of visible content » est GELÉ par lui-même (« lets wait for
> doc's input ») — PAS touché, à ne pas traiter tant que la Dr n'a pas donné son retour.
> Livré = **I1** bordeaux d'ACTION lumineux centralisé (token `action` #A32456, hover
> #B73468 — tous les CTA pleins : nav, hero, StickyBookingBar, Button, FloatingCall,
> drawer, Contact) · **I2** display **Source Serif 4** remplace Fraunces (autoritaire ;
> écartées : Newsreader, STIX Two Text, Libre Caslon Text) · **I3** langage « bouton
> outline » systématisé (secondaire blanc sur sombre hover rempli + `ghost` bordeaux sur
> clair ; variantes Button `outline`/`ghost`) · **I4** Diplômes & Expériences refondus en
> 2 PANNEAUX CV premium (rangées hairlines or + colonne années ; mention jury v2.4
> intacte) · **I5** couleurs 100 % centralisées en variables CSS (canaux `--c-*`) +
> **Palette B « Forêt & Or » commutable à chaud via `?palette=b`** (proposition — la
> Palette A bordeaux RESTE le défaut).
> **Verbatim : delta textContent = ZÉRO (17 routes)**, gelés byte-identiques, smoke
> 51/51, scrollWidth=390 ×17, dropdowns/façades/stickies/accordéons OK, AA calculés.
> Captures : `_captures-v25/` (séries A vs B home/FA/About 390/768/1440).
>
> **⚑⚑⚑⚑⚑⚑⚑ Session V2.4 « encadrements premium » 2026-07-23 (retour Bens après
> validation v2.3 sur localhost : « les CADRES sont le problème — bords gris tech
> générique, rebords blancs froids ») — voir §17.** **ÉTAT : FAIT + VÉRIFIÉ, COMMIT
> LOCAL UNIQUE au-dessus de `9ac7f01` (v2.3, jamais amendée) sur `bens/polish-v2.2`.
> AUCUN deploy, AUCUN push.** Livré = **H1** langage d'encadrement signature
> `.frame-premium` (bordure 1px en dégradé fondu bordeaux→or par DOUBLE-BACKGROUND —
> zéro wrapper, zéro risque sticky — + ombres CHAUDES `shadow-warm`/`warm-lift`
> teintées bordeaux) appliqué partout où il y avait un bord gris/neutre : cartes
> RevealList, SectionNav (+ coin or), stats/formes/traitements FA, énergies Ablation,
> cartes hub, 3 familles de cartes Home, hairlines OR sur les variantes flat/FAQ ·
> **H2** carte lecteur `YouTubeEmbed` refondue « encadrement d'atelier » : fond CRÈME
> `--creme #FBF5EA` fondu dans les sections beiges, zone média sombre INSET dans un
> passe-partout crème + liseré or, titre Fraunces, chaîne/durée en or profond AA
> `#856520`, hairline or sous la barre, légende à filet or — mécanique
> façade/YT_META/letterbox INTACTE, partout (FA, holter, hub, ablation, article,
> + cartes /blog alignées) · **H3** holter : layout
> vedette non touché, carte seule · **H5** LeadCard : frame + filet latéral affirmé
> (op. 60) + affordance « Lire » intégrée (hairline or menant au bouton) · **H6**
> About : panneau `--panel`, cartes bio au frame, mention jury en DISTINCTION
> (plaque filet or + losange or + Fraunces italique bordeaux — texte intouché) ·
> **H7** hero home : portrait descendu (`HERO_CROP` commenté : object-position 10→2 %
> desktop / 8→0 % mobile + panneau top:40px + fondu haut 72px) — l'air sous la nav
> aux 4 largeurs, taille photo inchangée.
> **Verbatim : delta textContent = ZÉRO (17 routes, diff avant/après VIDE)**, gelés
> byte-identiques, smoke 51/51, stickies 112, façades 0→1 iframe, dropdowns OK,
> scrollWidth=390 partout.
>
> **⚑⚑⚑⚑⚑⚑ Session V2.3 « finition » 2026-07-23 (retour visuel Bens après validation v2.2
> sur localhost) — voir §16.** **ÉTAT : FAIT + VÉRIFIÉ, COMMIT LOCAL UNIQUE au-dessus de
> `74a0aea` (v2.2, jamais amendée) sur `bens/polish-v2.2`. AUCUN deploy, AUCUN push.**
> Livré = **G1** tracé ECG home réécrit en 3 VRAIES phases (sinusal→FA→sinusal ; l'ancien
> `resolved` COMMENÇAIT en FA et n'avait que 2 phases — la légende mentait) + mise en
> valeur signature (`EcgSignature.jsx` : dessin au scroll par stroke-dashoffset, dégradé
> d'intensité or par phase, EN FLUX au-dessus du titre, statique sous reduced-motion) ·
> **G2** `YouTubeEmbed` devient CARTE LECTEUR (barre de titre = titre/chaîne RÉELS oEmbed
> + durée vérifiée `lengthSeconds`, table `YT_META` en dur ; légende intégrée À la carte ;
> même façade zéro-iframe) — partout · **G3** vidéo carrée FA letterboxée sur SA vignette
> floutée dans la carte 16:9 · **G4** holter : la vidéo de la Dr passe en BLOC VEDETTE
> split média+texte juste après le hero · **G5** hub Traitements : chips durée/audience
> de `content.js` (inventées) PLUS AFFICHÉES · **G6** About « âme » : chips institutions
> sous le portrait, filigrane ECG or 0.09, coin or bas-droit, gaps resserrés, exergue
> ancrée filet or vertical · **G7** dropdowns nav redessinés (carte craie bord bordeaux,
> caret losange, eyebrow or, items filet bordeaux→or au hover, chevron SVG à la place du
> « ▼ » texte) — comportement identique, MobileDrawer filet or.
> **Verbatim RE-PROUVÉ** (17 routes, delta = chrome déclaré §16), gelés byte-identiques,
> smoke 51/51, dropdowns souris+clavier 1024/1280/1440, stickies 112, façades 0→1 iframe.
>
> **⚑⚑⚑⚑⚑ Session V2.2 « polish » 2026-07-23 (feedback visuel Bens sur la preview v2.1) — voir §15.**
> **ÉTAT : FAIT + VÉRIFIÉ, COMMIT LOCAL UNIQUE sur la branche `bens/polish-v2.2`
> (créée depuis le commit v2.1 `597cf3d` — la v2.1 reste récupérable à l'identique sur
> `bens/design-immersif`). AUCUN deploy, AUCUN push : run 100 % LOCAL, validation Bens sur
> localhost.** Livré = **F1** fonds beiges (tokens `ivoire`/`sable` alternés, plus de blanc pur
> en fond de section) · **F2** sommaires `SectionNav` encadrés en carte · **F3** About : panneau
> englobant + filet bordeaux→or traversant reliant portrait et fiches · **F4** TOUT replié par
> défaut sur TOUS les breakpoints (RevealList cards ET flat, Stepper, FAQ/PageFaq `<details>`,
> home `#approche` clampé ; force-open desktop `.acc-*` retiré) · **F5** chapô Ablation encadré
> + replié (`LeadCard`, généralisé au chemin `lead` de Simple) · **F6** défibrillateur en cartes
> + motif ECG · **F7** vidéos DE LA DR avec façade « lecture au clic » (zéro iframe au load) —
> ⚠️ l'ancienne vidéo holter `XusqaX3z1U8` était une **vidéo TIERCE sans rapport** (vlog
> anglophone), remplacée par `c28UM-JdyQc` (elle-même à l'écran) ; FA reçoit `Np_L3jJuDiE`
> (sa chaîne) · **F8** dérive latérale au scroll (`ScrollDrift`, 2 moments sobres).
> **Verbatim RE-PROUVÉ** (multiset 17 routes, delta = chrome déclaré), gelés byte-identiques,
> smoke 51/51 (3 breakpoints × 17 routes, zéro erreur console en DEV, tout replié au load).
>
> **⚑⚑⚑⚑ Session V2.1 « anti-pavés / premium » 2026-07-22 (revue CEO intermédiaire) — voir §14.**
> **ÉTAT : FAIT + VÉRIFIÉ, COMMIT LOCAL v2.1, PREVIEW DÉPLOYÉE.** Le verdict CEO « TROP DE
> TEXTE VISIBLE / des pavés partout » est traité : **réduction drastique du texte visible au
> premier regard** (langage fiches cardio-check-up.com), le verbatim restant **intégral dans le
> DOM** (repli visuel, jamais retiré). Livré = **D1** splits image+texte (5 pages PAGE_IMAGE,
> image alternée G/D — **le run images a livré `/ia/*.png` EN COURS DE SESSION : images BRANCHÉES**
> (ratio split 3/2), plus de placeholder ; revert = 5× `src:null` si besoin, cf. §14) · **D2**
> pavés→interactions, **dispositif VARIÉ par page** (cartes CCU repliées+extrait / `<details>`
> premium plat à chevron or / frise cliquable stepper) · **D3** About corps en révélation
> progressive (chapô + exergue restent visibles) · **D4** Home #approche replié « Lire la suite »
> · **D5** `vercel.json` `X-Robots-Tag: noindex, nofollow` (**À RETIRER au go-live prod**).
> **Verbatim PROUVÉ** : dump `textContent` mobile (390) des **12 pages** avant/après =
> multisets de caractères **identiques** hors chrome (Lire/Réduire/labels About) → §14. Gelés
> (`App.jsx`/`site.js`/`content.js`/`Seo.jsx`) **byte-identiques**. `grep font-mono`=0, aplats
> bleus=0, build OK. Captures 1440+390 : `_captures-v21-antipaves/` (non suivi).
> **⚠️ Deployment Protection Vercel RÉACTIVÉE** → un **Shareable Link** est requis pour ouvrir
> la preview (cf. §14 pour l'URL + le lien).
>
> **Nouveaux composants** : `RevealList.jsx` (variantes `cards`/`flat`), `Stepper.jsx`. CSS
> `.rv-*` (globals) = repli grid-rows collapsé sur TOUS les breakpoints (l'`Accordion` legacy
> se dépliait en desktop = source des pavés desktop ; il n'est plus utilisé). `ReadMore` (local
> Home). Détail complet en §14.
>
> **⚑⚑⚑ Session V2.1 (bugs B1-B4 + pilote About C1) 2026-07-22 — voir §13.** Faits + vérifiés :
> **B1** navbar nowrap/CTA `xl`, **B2** `»` exergue, **B3** ECGLine ∑dy=0 + fondu, **B4** FAQ
> `first:mt-0`, **A1** accroche home (écart autorisé, validation cliente en attente), **C1**
> About langage CCU (portrait N&B, encadrés). Tout repris dans le commit v2.1 ci-dessus.
> Captures : `_captures-v21-bugs/`, `_captures-v21-about/`, `_captures-ccu-ref/` (non suivis).
>
> **⚠️ ÉCART ACCROCHE (A1, validé CEO, itérable avec la cliente).** H1 hero home :
> « L'électricité du cœur. Maîtrisée. » (rejetée) → **« Redonner au cœur son juste rythme. »**
> (`Home.jsx`, `HeroHeadline`, tableau `lines` 3 lignes + `accentWords` = {juste, rythme.} en
> or italique). **Validation CLIENTE en attente** (le CEO a validé, itérable ensuite). Cohérent
> avec la `taglineEn` GELÉE « Restoring the heart's rhythm » (`site.js`, **NON modifiée**).
> Écart verbatim AUTORISÉ, à ajouter à la liste des écarts tolérés.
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

---

## 13. Session V2.1 (2026-07-22) — revue CEO de la preview V2

Deux volets : **bugs de finition** (B1-B4) + **rapprochement du langage design de
cardio-check-up.com** (CCU, l'autre site de la Dr, fait par nous — réf imposée par Maneesh).
Réf CCU screenshotée en 1440 dans `_captures-ccu-ref/` : home (`ccu-home-1440-t*`), **bio Dr
Amraoui `ccu-amraoui.png`** (l'analogue direct de notre About), `ccu-soins.png`. Langage CCU =
fonds ivoire alternés, eyebrows small-caps, titres serif, corps **sans-serif ardoise ~16px**,
**cartes ivoire à filet + fond doux**, et surtout **encadré « Rythmologie interventionnelle » =
filet latéral or + fond doux + paragraphe proéminent** (le pattern « encadré à filet »).

### FAIT + vérifié (non commité) — bugs
- **B1 Navbar** (`Navbar.jsx`) : items nav `whitespace-nowrap` + gap `lg:gap-4 xl:gap-7` ; logo
  `whitespace-nowrap` ; **CTA plein « Prendre rendez-vous » basculé `lg:`→`xl:inline-flex`** et
  **CTA compact « RDV → » étendu `lg:hidden`→`xl:hidden`** (le CTA plein ne tient pas sous 1280
  avec 6 items nav). Vérifié par clip `header` en 1024 (RDV compact) / 1280 / 1440 (CTA plein) :
  zéro wrap, zéro débordement.
- **B2 Exergue** (`globals.css`) : `.exergue::after { content:"»" }` ajouté (miroir de `::before`,
  bas-droite `bottom:-1.25rem right:0`). Guillemets ornementaux **hors textContent** (preuve
  verbatim intacte). Vérifié au clip.
- **B3 ECGLine** (`ECGLine.jsx`) : (1) `fib` réécrit à **∑dy = 0** (avant : −10/segment ×7 = −70 →
  sortait par le haut, coupé net par l'`overflow:hidden` du SVG) → reste centré sur BASE=60,
  amplitude y∈[44,76] dans le viewBox 0-120 ; (2) **fondu de stroke aux 2 extrémités** :
  `<linearGradient>` (objectBoundingBox, `useId`) stops opacité 0→1→1→0 aux offsets 0/.09/.91/1,
  `stopColor` via `style` (résout `var()`). Vérifié FA(resolved)/ablation(irregular)/montres(irregular).
- **B4 FAQ** (`Faq.jsx`) : **root cause = `first:mt-0`** — chaque catégorie seule dans son `<Reveal>`
  → toutes first-child → `mt-0` gagnait partout (marge annulée, d'où « tassés »). Remplacé par
  `className={gi>0?'mt-20':''}`. **gapBefore mesuré = 80px.** Titre catégorie → `<h2>` **Fraunces
  marine** `text-2xl sm:text-[1.75rem]` (un cran au-dessus des questions Inter). textContent inchangé
  (`<p>`→`<h2>`, même texte).
- **A1 Accroche** (`Home.jsx`) : voir bannière en tête. Écart verbatim autorisé, validation cliente
  en attente.

### FAIT + vérifié (non commité) — C1 pilote About (`About.jsx` + une image)
Refonte du **corps** de About en langage CCU, **texte STRICTEMENT verbatim** (prouvé :
`verbatim-diff` HEAD vs working = **7 nœuds texte identiques** ; seuls classNames/commentaires
changent = re-conteneurisation). Heros sombres CONSERVÉS (notre identité).
- **Portrait en carte soignée** : `<img about-amraoui-v2.png>` détouré → **`dr_photo_2.jpeg`**
  (photo N&B éditoriale pleine hauteur) dans une `<figure>` cadrée (`rounded-xl2 border
  border-bordeaux/12 bg-craie-soft shadow-photo max-w-[400px]`) + filet or/bordeaux bas. **Sticky
  préservé** (mesuré : épinglé top=112px sur y 700-1300, décroche en bas de piste — §7 respecté :
  sticky sur grid item, Reveal à l'intérieur).
- **Corps calé CCU** : body `leading-[1.8]`→`leading-[1.7]` (Inter ardoise ~17px).
- **2 encadrés à filet latéral bordeaux→or** (pattern CCU) : paragraphe **P1 (double expertise/LSE)**
  et **P3 (Cardio Check-Up)** enveloppés dans `div.rounded-r-xl2 bg-craie-soft` + `<span>` filet
  gradient `from-bordeaux to-or` à gauche (aria-hidden, sans texte). Les `<p>` internes inchangés.
- **Exergue conservée** avec son `»` réparé (B2). Timelines conservées. Grille `[0.82fr_1.18fr]`.
- Captures : `_captures-v21-about/about-1440.png`, `about-bio-390.png`, `exergue-1440.png`.

### Images (I1 / I2) — inventaire au CHECKPOINT
- **Vraies images non utilisées** (`public/`) : **`dr_photo_2.jpeg`** → désormais utilisée (carte
  portrait About). **`hero-amraoui-v3.png`** + **`about-amraoui.png`** = détourés couleur du
  portrait (quasi-doublons de `about-amraoui-v2`) → **alternates** (ex. version couleur du portrait
  About si le CEO préfère au N&B ; ne rentrent PAS dans les bandes 16/5). 
- **Remplissage centralisé = 1 ligne/page** : map **`PAGE_IMAGE`** (`Simple.jsx`), champ `src`.
- **Emplacements VIDES (`src:null`) à remplir par images IA du CEO — tous ratio `16/5`** (bande-lead
  haute, ~1200×375, via `PhotoFrame`) : `/arythmies/types-tachycardie`, `/arythmies/palpitations`,
  `/traitements/pacemaker`, `/traitements/defibrillateur`, `/prevention`. (Ablation, montres,
  cardio-check-up, home = déjà pourvues.)

### RESTANT V2.1 (après GO CEO du checkpoint About)
- **C2 Dé-centralisation** : sections colonne unique centrée empilant des cartes pleine largeur
  (ex. FA « Du médicament à la guérison » 01/02/03) → **grille 2 col desktop / split latéral** ;
  mobile empilé. Inventorier sur toutes les pages.
- **C3 Sections FAQ par page** (`PageFaq.jsx`) : **split 2 col desktop** — gauche (sticky) eyebrow +
  « Vos questions, nos réponses » + lien /faq ; droite les `<details>`. Mobile empilé. Schema +
  contenu inchangés.
- **I1** : brancher les images (dont bandes 16/5 quand le CEO fournit ses images IA).
- **FIN** : vérifs (verbatim dump vs base — écarts tolérés : sommaires, exergue, 2 titres unifiés,
  **nouvelle accroche**), gelés byte-identiques, `grep font-mono`=0 + aplats marine=0, sticky, build ;
  captures des pages modifiées ; **commit local unique** `design(v2.1): finitions + langage CCU +
  accroche — revue CEO` ; **deploy preview** `npx vercel --yes` (JAMAIS `--prod`) ; smoke test anonyme.

### Fichiers V2.1
Modifiés : `Navbar.jsx`, `globals.css`, `ECGLine.jsx`, `Faq.jsx`, `Home.jsx`, `About.jsx`,
`ETAT-SESSION-DESIGN.md`. Gelés inchangés : `App.jsx`, `site.js`, `content.js`, `Seo.jsx`.

---

## 14. Session V2.1 « anti-pavés / premium » (2026-07-22) — revue CEO intermédiaire

**Verdict CEO sur la preview V2** : « de blog à premium », **TROP DE TEXTE VISIBLE, des pavés
partout, impossible à lire comme un humain ». Réf = **cardio-check-up.com**, pattern fiches
équipe : photo + titre visibles, **texte détaillé CACHÉ derrière l'interaction** (extrait
tronqué + « Lire → », clic qui révèle).

**PRINCIPE DIRECTEUR (remplace C2/C3)** : le verbatim reste **sacré et intégral dans le DOM,
dans l'ordre** ; mais on **RÉDUIT DRASTIQUEMENT le texte visible au premier regard**. Chaque
section = un point d'entrée visuel (image / carte / titre) + le texte complet accessible par
interaction. Un écran = jamais plus d'un tiers de texte.

### Le levier central
L'`Accordion` legacy se **dépliait de force en desktop** (`.acc-panel{grid-template-rows:1fr
!important}` ≥1024px) → c'était **la source des pavés desktop**. Nouveau socle CSS `.rv-*`
(globals, `@layer components`) : repli **grid-rows 0fr↔1fr collapsé sur TOUS les breakpoints**,
contenu **toujours rendu dans le DOM** (jamais monté au clic) → GEO/verbatim intacts. Chevron
or (`.rv-chevron`, pas de triangle natif). Extrait tronqué CCU = `.rv-clamp` (`-webkit-line-clamp`,
tronque VISUELLEMENT, texte complet dans le DOM).

### Nouveaux composants
- **`components/ui/RevealList.jsx`** — `variant='cards'` (fiches ivoire à filet or, titre +
  **extrait tronqué du 1er paragraphe** + « Lire → » ; **repliées d'entrée**, l'extrait fait le
  contenu visible, comme CCU) OU `variant='flat'` (rangées éditoriales à filet, chevron or à
  droite = `<details>` premium ; **1ʳᵉ ouverte** comme ancre de lecture). Exécute
  `decorateParagraphs` (picto rows conservés). Pose `id={s.id}` (ancres SectionNav).
- **`components/ui/Stepper.jsx`** — frise cliquable réutilisant le langage Timeline (fil or→bordeaux
  + nœuds or) pour les **séquences numérotées** ; 1ʳᵉ étape ouverte. Utilisé sur types-tachycardie.
- **`ReadMore`** (local `Home.jsx`) — repli « Lire la suite » (même socle `.rv-panel`).
- `Accordion.jsx` **n'est plus importé** (laissé en place, inoffensif).

### D1 — Splits image + texte (`Simple.jsx`, map `PAGE_IMAGE`)
Les 5 pages produit passent en **split 2 colonnes** : image (colonne visuelle sticky) + prose.
**L'image alterne G/D** (`side`) pour casser la répétition. **Le run images séparé a livré les
6 fichiers `/ia/*.png` en cours de session → images BRANCHÉES** (map `PAGE_IMAGE.src`). Fichiers
natifs ~2,3:1 (bande paysage, sujet centré) → **cadrage split `3/2`** (object-cover centré ;
`4/3` conservé pour les vraies photos portrait montres/cardio). Rendu vérifié 1440 (pacemaker,
défib, types…) = premium, palette respectée (ivoire + bordeaux + or). **Revert placeholder = 5×
`src:null`** si l'équipe préfère revoir la composition sans image.
| Page | side | `src` branché |
|---|---|---|
| `/arythmies/types-tachycardie` | left | `/ia/types-arythmie.png` |
| `/arythmies/palpitations` | right | `/ia/palpitations-holter.png` |
| `/traitements/pacemaker` | left | `/ia/pacemaker.png` |
| `/traitements/defibrillateur` | right | `/ia/defibrillateur.png` |
| `/prevention` | left | `/ia/prevention.png` |
Réserve **NON branchée** : `/ia/consultation-cabinet.png` (home/rendez-vous ; Home garde
`consultation.jpeg` pour l'instant). NB : légende placeholder simplifiée (« — visuel à venir » retiré).

### D2 — Dispositif VARIÉ par page (jamais 2× le même de suite)
`Simple.jsx` map `PAGE_PATTERN` : palpitations=`cards`, types-tachycardie=`stepper`,
holter=`flat`, pacemaker=`cards`, defibrillateur=`flat`, montres=`cards`, prevention=`flat`.
Pages propres : **FA=`cards`** (9 fiches CCU), **Ablation=`flat`** (chapô visible + 2 `<details>`
premium). `useReveal = sections≥2 && pCount≥4` (sinon sections visibles — cardio, court). Pages
courtes/légales inchangées.

### D3 — About (`About.jsx`)
Corps en **révélation progressive** : `bioSections` (P1→P4, `<p>` **strictement verbatim**) rendus
en `RevealList variant='cards'` sous 4 intitulés-chrome **Parcours / Vision / Cardio Check-Up /
Engagement** (fiches à filet qui s'ouvrent). **Chapô visible en entier** ; **exergue reste
visible** (avec son `»`). Portrait N&B en carte, encadrés/timelines conservés (C1).

### D4 — Home (`Home.jsx`)
`#approche` : 1er paragraphe (définition) visible ; les 2 suivants repliés derrière **« Lire la
suite »** (`ReadMore`). Aucun autre pavé > 4 lignes (bio home = paragraphes courts, cards ailleurs).

### D5 — `vercel.json`
Ajout `headers` `[{ source:"/(.*)", headers:[{ key:"X-Robots-Tag", value:"noindex, nofollow" }] }]`.
**⚠️ À RETIRER au go-live production.** (Champ `comment` NON ajouté : le schéma Vercel rejette les
clés inconnues dans un header.)

### Preuve verbatim (méthode §8 « texte rendu avant/après »)
Scripts scratchpad `batch-dump.mjs` (textContent mobile 390, 1 session Chrome), `verify3.mjs`
(multiset de caractères après retrait du chrome page-scopé). **Résultat : les 12 pages ont un
multiset de caractères IDENTIQUE avant/après**, hors chrome ajouté (Lire/Réduire, labels About
Parcours/Vision/Cardio Check-Up/Engagement, « Lire la suite » home) et le retrait volontaire de
« — visuel à venir » des légendes placeholder. → aucune chaîne médicale/cliente perdue ni modifiée.
GEO : dumps faits en 390 (tout replié) → le contenu masqué est bien dans le DOM.

### Écarts verbatim tolérés — cumul V2.1 (à valider groupe)
Sommaires (H2 réutilisés) · exergue About · **TITRE unifié** (2 heros) · **A1 accroche** home
(validation cliente en attente) · AJOUTS chrome : Q/R FAQ par page, légendes vidéo/placeholder,
**affordances « Lire »/« Réduire »/« Lire la suite »**, **4 intitulés de fiche About** (Parcours,
Vision, Cardio Check-Up, Engagement).

### Fichiers de ce lot
Nouveaux : `RevealList.jsx`, `Stepper.jsx`. Modifiés : `Simple.jsx`, `FibrillationAtriale.jsx`,
`Ablation.jsx`, `About.jsx`, `Home.jsx`, `globals.css`, `vercel.json`, `ETAT-SESSION-DESIGN.md`
(+ V2.1 pré-existants : `Navbar.jsx`, `ECGLine.jsx`, `Faq.jsx`). Gelés inchangés : `App.jsx`,
`site.js`, `content.js`, `Seo.jsx`. Commit local unique v2.1 (JAMAIS poussé — `origin` public, §10).

### RESTANT / à décider
- **Brancher les images IA** quand le run séparé livre (`src:null` → chemins `/ia/*` ci-dessus).
- Retirer le `noindex` (D5) au go-live prod.
- Décisions groupe en attente (§9) : FAQ navbar, icônes sociales, routage `/contact`, dédup
  FA/Ablation, variante InfoBar, `/en`, a11y or-patine texte.

---

## 14-bis. RUN 2 (2026-07-22, même session) — finitions premium

Suite immédiate du lot anti-pavés (§14), même commit local v2.1 (AMENDÉ, jamais poussé).

### E1-bis — Poids images
Les 6 `/ia/*.png` (1,7–2,6 Mo) **converties en JPEG** (`sips -Z 1600 q82`) → **182–382 Ko**
(−85 à −90 %, toutes < 500 Ko). `PAGE_IMAGE.src` + Home passés en `.jpg`. Qualité vérifiée sur
capture (bande ECG fine = pire cas JPEG : nette, zéro ringing). **PNG d'origine `git rm`.**
Pas de WebP → JPEG = support universel, aucun `<picture>`/fallback nécessaire.

### E1-ter — consultation-cabinet BRANCHÉE (Home)
`/ia/consultation-cabinet.jpg` (superbe cabinet éditorial : fauteuil bordeaux + toile bordeaux
+ chêne + fenêtre parisienne, palette parfaite) branchée sur la **bande « Cardio Check-Up »** de
la Home : bande passée en **split image + carte sombre** (`grid lg:grid-cols-2`, image `3/2`
`h-full` gauche + bande encre CTA droite). Élève une bande plate en « vraie composition »,
sans surcharge (vérifié capture 1280). Home garde `consultation.jpeg` dans sa section bio.

### E2 — Navbar : FAQ retirée
Item `FAQ` retiré de `primaryNav` (⇒ desktop **et** drawer). **5 items.** `/faq` intacte
(App.jsx gelé), toujours accessible via les `PageFaq` de chaque page **et le footer** (`nav`
slice contient FAQ). **B1 re-mesuré** : le CTA complet « Prendre rendez-vous » **déborde encore
le viewport à 1024** (ctaRight 1037 > 1024) même à 5 items → **cutover `xl` conservé** (« RDV → »
compact 640-1279, CTA complet ≥1280). Gap nav `gap-5 xl:gap-7`. Vérifié 1024 (compact, 0
débordement, `scrollWidth==vw`) / 1280 / 1440 (CTA complet).

### E3 — Footer : réseaux sociaux réels en icônes
Libellés texte LinkedIn/YouTube/Instagram → **icônes SVG inline monochromes** (paths canoniques,
`currentColor`, teinte `text-paper/55` → hover `signal-glow`, `aria-label`, `_blank`+`noopener`).
**Profils CONFIRMÉS via rythmologue.fr** (site de la Dr) — YouTube aussi confirmé dans
`contenu-wix/`. ⚠️ **Le LinkedIn de `site.social` est un slug OBSOLÈTE** (`…-rythmologue`) ;
URL réelle publiée = `…-0414b1211`. URLs **hard-codées** dans `Footer.jsx` (`SOCIALS`) avec
commentaire « à migrer dans site.js au dégel ». CCU/equipe = aucun profil ; Google Business =
non retenu (QR avis déjà présent) ; Doctolib exclu (déjà CTA).

### Vérifs RUN 2
Verbatim `textContent` 12 pages avant/après = **multisets identiques** hors chrome (+ le remplacement
placeholder-légende → `<img>` sur les 5 pages produit, chrome). Gelés byte-identiques (vs base
`d96e9c8`/`07d4d68`). `font-mono`=0, aplats bleus=0, build OK. Fichiers RUN 2 modifiés :
`Simple.jsx`, `Home.jsx`, `Navbar.jsx`, `Footer.jsx` + `public/ia/*.jpg` (6). Captures :
`_captures-v21-antipaves/`, `caps2/` (header 1024/1280/1440, footer, home-CC).

### Restant après RUN 2
- Retirer le `noindex` (D5) au go-live prod. Migrer socials + LinkedIn corrigé dans `site.js` au dégel.
- Décisions groupe (§9) : icônes sociales = **faites** ; routage `/contact`, dédup FA/Ablation,
  variante InfoBar, `/en`, a11y or-patine texte = en attente.

---

## 14-ter. RUN 3 (2026-07-22) — hover CCU sur About (mini-lot F)

Langage fiches équipe cardio-check-up.com : révélation AU SURVOL (desktop). Même commit v2.1 amendé.

### F1 — Hover reveal sur les 4 fiches About
`RevealList` : prop **`hover`** → classe `.rv-hovercard`. CSS (globals, `@media (hover:hover)
and (pointer:fine)`) : au survol desktop, la fiche **révèle son contenu** (un-clamp du 1er §
+ `.rv-panel` ouvert + chevron or tourné + fond craie-soft), **mêmes ressorts que le clic**.
**Purement VISUEL** : `aria-expanded` reste piloté par le clic/clavier (= état ÉPINGLÉ) — le
survol ne le change pas. Clavier (focus + Enter/Espace sur le `<button>`) = pin, inchangé.
Tactile (`hover:none`/`pointer:coarse`) = média non matché → **tap** inchangé. Rien monté/démonté
→ verbatim & GEO intacts. Vérifié : capture 1440 avec `:hover` forcé (CDP `setEmulatedMedia`
hover/pointer + `CSS.forcePseudoState`) → fiche Vision révélée, 3 autres repliées ; About 390 =
inchangée (h=6819, média hover inactif).

### F2 — NON appliqué aux pages produit (décision motivée)
Le hover est **limité à About**. Sur une **liste verticale dense (FA = 9 fiches, pacemaker = 6)**,
le survol ouvrirait chaque carte au passage du curseur → **lecture nerveuse** (layout shift
permanent au scan), exactement le risque signalé par le CEO. Sur About (4 fiches, élément bio
secondaire à côté du portrait) le survol délibéré est élégant. Les cartes produit restent
**clic/tap**. Les listes courtes (montres 4, palpitations 3) pourraient l'obtenir en RUN 4 si souhaité.

### Vérifs RUN 3
Verbatim 12 pages inchangé (hover = CSS/prop, aucun texte). Gelés byte-identiques. `font-mono`=0,
aplats=0, build OK. Fichiers : `RevealList.jsx`, `About.jsx`, `globals.css`.

## 14-quater. RUN 4 (2026-07-22) — About : carte-portrait CCU (lot G)

Le VRAI pattern CCU (réf carte Pr. Fabien Doguet sur cardio-check-up.com/equipe) : **la PHOTO
EST la carte**, nom/rôle en surimpression bas ; **au survol/tap le panneau texte MONTE depuis
le bas** (la photo se réduit en bandeau haut). Même commit v2.1 amendé. **0 push. SSO intacte.**

### Nouveau composant — `src/components/ui/PortraitCard.jsx`
Carte-portrait `aspect-[2/3]` (= ratio natif de `dr_photo_2.jpeg` 721×1080 → **aucun crop**),
`max-w-[380px]`, `overflow-hidden`. Structure : `<img>` plein cadre (z-auto) · plaque
`figcaption` ancrée `bottom-0` (`.pc-plaque`, grandit vers le HAUT = hauteur du contenu) avec
**nom + rôle toujours visibles** + chevron or · panneau `.pc-reveal` (grid-rows 0fr↔1fr) portant
le **chapô** (`children`) · `<button>` overlay transparent `inset-0 z-30` = bascule tap/clic/clavier.
- **Révélation = purement VISUELLE** : `.pc-reveal` grid-rows + la plaque qui monte, **rien monté/
  démonté** → chapô **INTÉGRALEMENT dans le DOM** en permanence (verbatim & GEO intacts).
- **A11y** : `<button>` natif focusable → **Enter/Espace** toggle · `aria-expanded`/`aria-controls`
  cohérents (= état ÉPINGLÉ, piloté par clic/clavier). Le **survol** (`@media (hover:hover) and
  (pointer:fine)`) ouvre visuellement mais **NE touche PAS `aria-expanded`** — carte cliquée reste
  ouverte sans survol. Tactile (`hover:none`) → survol inactif, le **tap** toggle.

### G1 — Chapô dans la carte
Le chapô (`<p>` STRICTEMENT verbatim, aucune chaîne modifiée) **quitte la colonne droite** et
vit dans `PortraitCard` (révélé au survol/tap). Plaque nom/rôle = **chrome neuf** : `Dr Sana
Amraoui` + `Cardiologue · Rythmologue` (1 instance chacun ; tracés en §écarts).

### G2 — Réagencement
Colonne droite libérée du chapô → les **4 fiches (Parcours/Vision/Cardio Check-Up/Engagement)
remontent** au niveau de la carte (`lg:items-start`, alignées en haut ; carte à gauche `0.82fr`,
fiches à droite `1.18fr`). **Hover des fiches (lot F) conservé.** Exergue + timelines + CTA + reste
**inchangés**. Mobile : carte-portrait pleine largeur d'abord, fiches ensuite ; tap-reveal
n'entrave pas le scroll (tap vs drag natif).

### G3 — Teaser tronqué : NON retenu (jugement)
Au repos la carte montre **photo + nom + rôle + chevron** = lit comme une carte-portrait, **pas
vide** → pas besoin d'afficher une 1ʳᵉ phrase tronquée. Bonus : évite de dupliquer des lettres du
chapô (preuve verbatim reste nette). Captures repos à l'appui.

### CSS ajouté (`globals.css`, layer components)
`.pc-plaque` (fond `rgba(20,8,13,0.95)` = bordeaux-noir, **PAS** Tailwind : le modificateur
d'opacité sur la couleur imbriquée `encre.nuit` **ne générait pas** `bg-encre-nuit/92` — cf. bug
ci-dessous) + `.pc-plaque::before` (fondu haut plaque→photo). `.pc-reveal` (grid-rows), `.pc-chevron`
(or, pivote à l'ouverture) + bloc `@media (hover:hover) and (pointer:fine)`.
> **Piège Tailwind noté** : `bg-encre-nuit/92`, `from-encre-nuit/92`, `to-encre-nuit/70` **non
> générés** par le JIT (couleur imbriquée + opacité) → plaque transparente au 1er rendu (chapô
> illisible sur photo claire). Corrigé en **fond CSS explicite**. Au dégel, préférer une couleur à
> plat ou un fond CSS pour toute plaque sombre à opacité.

### F2 → G : hover produit toujours About-only
Le hover des cartes produit (FA/pacemaker/montres/palpitations) reste **non appliqué** (lecture
nerveuse sur listes denses, cf. §14-ter). Rien changé côté pages produit ce lot.

### Vérifs RUN 4
- **Verbatim 12 pages** (`verify3.mjs`, dump #contenu mobile 390, multisets lettres+chiffres) :
  🎯 **INTACT** — About équilibre exactement après strip du chrome carte (`Dr Sana Amraoui`×1,
  `Cardiologue`×1, `Rythmologue`×1) → chapô médical préservé, seule la plaque est neuve.
- **Gelés** `App.jsx`/`site.js`/`content.js`/`Seo.jsx` **byte-identiques** (git diff `d96e9c8` vide).
- `font-mono`=0 · aplats bleus=0 (plaque = bordeaux-noir) · **build OK**.
- **Captures** (CDP, `run4cap.mjs`) : 1440 **repos** (plaque nom/rôle, fiches alignées haut) +
  1440 **survol forcé** (`forcePseudoState hover` → chapô monté, photo en bandeau, `aria-expanded`
  **reste false**) ; 390 **replié** (carte 1ʳᵉ, fiches ensuite) + 390 **tap** (clic bouton →
  `aria-expanded` **= true**, chapô entier lisible, tient dans la carte). Pleine page 1440 :
  timelines/exergue/CTA/footer sans régression.
- **Fichiers** : `PortraitCard.jsx` (neuf), `About.jsx`, `globals.css`.

---

## 15. Session V2.2 « polish » (2026-07-23) — feedback visuel Bens sur la preview v2.1

**Run 100 % LOCAL** (garde-fou absolu : zéro `vercel`, zéro `git push`). Branche neuve
**`bens/polish-v2.2`** créée depuis le HEAD v2.1 (`597cf3d`) → la v2.1 reste récupérable à
l'identique sur `bens/design-immersif`. **Commit local unique.** Validation = Bens sur
localhost (`npm run dev` puis http://localhost:5173).

### F1 — Fonds beiges (fin du blanc pur)
Deux nouveaux tokens de FOND DE SECTION (tailwind + variables CSS) : **`ivoire` `#FAF4E9`**
(crème claire) et **`sable` `#F2E9D8`** (crème soutenue), **alternés verticalement** sur toutes
les pages (Home, FA, Ablation, About, Simple, Faq, Hub, Contact ; `PageFaq`=sable). `body` passe
en `bg-ivoire`. Les cartes restent `craie-pure`/`craie` → elles se détachent sur fond chaud (fin
du blanc-sur-blanc). `bg-ivoire-halo` réchauffé (base `#fcf8f0→#f5eddd`) ; fondu bas de
`PageHero` passe `to-craie`→`to-ivoire`. ⚠️ Les tokens `craie*` sont INCHANGÉS (utilisés en
texte-sur-sombre et en fonds de carte) — ne pas les remapper.

### F2 — Sommaires encadrés
`SectionNav.jsx` : le sommaire est enveloppé dans une carte `rounded-xl2 border-bordeaux/12
bg-craie px-6 py-6 shadow-card` (fond plus clair que la section beige, bord fin, padding
généreux). S'applique partout (FA, types, pacemaker, défib, holter + montres via
`sticky={false}` dans le bloc photo). Le sticky reste sur le wrapper interne — inchangé.

### F3 — About : panneau englobant (solution retenue)
Parmi les options du brief (fond commun / rappel de filet / chevauchement / bande traversante),
retenu : **fond commun + filet traversant combinés** — un panneau `rounded-xl2 border-bordeaux/10
bg-craie-soft/70 shadow-card` englobe les DEUX colonnes (carte-portrait + fiches), avec un
`<span>` filet dégradé bordeaux→or sur son bord haut qui répond au filet de la carte photo et
aux filets latéraux des fiches. **⚠️ PAS d'`overflow-hidden` sur ce panneau** (ancêtre clippé =
sticky du portrait mort, §7) ; le filet porte son propre `rounded-t-xl2`. Sticky portrait
re-mesuré : épinglé top=112. Parcours passe sur `sable`.

### F4 — TOUT replié par défaut (nouvelle règle générale)
Plus AUCUN bloc long déplié d'office, sur AUCUN breakpoint :
- `RevealList` : `openSet` initial **vide** pour `cards` ET `flat` (avant : flat ouvrait la 1ʳᵉ).
- `Stepper` : idem (avant : 1ʳᵉ étape ouverte).
- `PageFaq` + `Faq.jsx` : `<details>` **tous fermés** (avant : 1ʳᵉ Q ouverte).
- Home `#approche` : le 1er paragraphe (définition) est désormais **clampé à 2 lignes**
  (`ReadMore` accepte un nœud `lead` + `.rv-clamp`) — titre + accroche + « Lire la suite ».
- CSS : le bloc `@media ≥1024px` qui **forçait `.acc-panel` déplié en desktop est SUPPRIMÉ**
  (l'`Accordion` legacy n'est plus importé ; la règle vaut pour tout réemploi futur).
DOM toujours intégral (repli visuel uniquement) — vérifié : 0 `aria-expanded="true"`,
0 `details[open]` au chargement sur 390/768/1440 × 17 routes.

### F5 — Chapô encadré + replié (`LeadCard.jsx`, NOUVEAU)
Pour les intros « jetées nues sur le fond » : carte au même langage que RevealList (filet
latéral bordeaux→or, extrait clampé 2 lignes, affordance « Lire »/« Réduire » à chevron or,
`aria-expanded`/`aria-controls`). Branché : **Ablation** (le paragraphe « L'ablation par
cathéter constitue… ») et **généralisé au chemin `lead` de `Simple.jsx`** (si `useReveal`) —
dormant aujourd'hui (aucune page Simple n'a de bloc sans titre avant la 1ʳᵉ section, vérifié
dans App.jsx), actif dès qu'un contenu en aura un.

### F6 — Défibrillateur
`PAGE_PATTERN` : `flat` → **`cards`** (sections encadrées, extraits visibles). Nouvelle map
**`PAGE_DECOR`** (`Simple.jsx`) : `'ecg'` → tracé `ECGLine variant="irregular"` discret
(op. 0.08) dessiné à l'entrée dans le **padding haut** de la section (ne croise jamais le
texte). Fonds beiges + reveals déjà couverts par F1/RevealList.

### F7 — Vidéos de la Dr + façade « lecture au clic »
**`YouTubeEmbed.jsx` RÉÉCRIT en façade** : au repos = vignette `i.ytimg.com/vi/<id>/hqdefault.jpg`
(lazy) + bouton lecture bordeaux/or + « Lire la vidéo » ; le clic remplace la façade par
l'iframe `youtube-nocookie` en `autoplay=1`. **AUCUNE iframe chargée au load** (perf). Prop
`ratio` pour les formats non-16:9. Le placeholder sans `url` est conservé.
**Audit oEmbed + vignettes des IDs** (fait ce run, preuves scratchpad `yt/`) :
- Chaîne de la Dr (`@drsanaamraoui`) : `AL7txVLVVX8` (montres 2023 — **elle face caméra**),
  `IBlYw1HpJcA` (facteurs FA, animation), `g9TSvoYX-j0` (palpitations, animation),
  `f6KyLmnrcmU` (cas clinique montre), `Np_L3jJuDiE` (« FA Evolutive », infographie carrée).
  `c28UM-JdyQc` = chaîne Medical Talent : **la Dr à l'écran ET à l'oral** (holter implantable,
  Hôpital Américain). `g7MSRphy-Fw` = anglophone tierce, EXCLUE.
- **⚠️ ERREUR HÉRITÉE v2 CORRIGÉE** : la vidéo holter branchée (`XusqaX3z1U8`) était un vlog
  perso anglophone « 24 HRS HOLTER MONITORING » (chaîne Debbie Santos) — remplacée par
  **`c28UM-JdyQc`** (légende chrome mise à jour : Medical Talent · HAP).
- **FA** : `Np_L3jJuDiE` intégrée dans la section « Les 3 formes » (comme l'ancien site,
  ratio 1/1, façade clic). Elle n'y apparaît pas à l'écran (infographie de SA chaîne) — la
  seule vidéo d'elle en personne étant celle du holter, déjà placée au bon endroit.
- **⚠️ À ARBITRER (groupe)** : les vidéos de `content.js` `treatmentVideos` (GELÉ) sont
  TIERCES : `VKK9bjPBDpg` (Hôpital de Bâle), `BjDfsH-kozo` (Boston Scientific FARAPULSE),
  `tzG7RqOk1IU` (St Joseph) — affichées sur Ablation (×2) et le hub Traitements (×4) avec des
  titres gelés. Pertinentes médicalement mais pas d'elle. `AL7txVLVVX8` (elle face caméra)
  reste disponible pour la page montres si le groupe veut une 3ᵉ intégration.

### F8 — Animations scroll (`ScrollDrift.jsx`, NOUVEAU)
Dérive latérale liée au scroll (réf rythmopole.paris), **2 moments** : rangée symptômes Home
(x −28→+28) et rangée « 3 énergies » Ablation (sens inverse +28→−28). Implémentation **rAF +
listener scroll PASSIF + getBoundingClientRect** (PAS `useScroll` de framer : rendait un
transform figé en test CDP) → zéro scroll-jacking par construction, transform only,
`prefers-reduced-motion` ET <1024px = rendu statique sans listener. Vérifié en CDP : x évolue
(−28 → +5.9) avec le scroll.

### Correctif bonus (préexistant v2/v2.1, dev-only)
Warning React « unique key prop » sur FA/About en `npm run dev` : `toNodes()` retournait
`[body]` SANS clé pour les sections à `<p>` unique → `Children.toArray` généralisé
(`RevealList`, `Stepper`, `LeadCard` via `Children.toArray(rest)`). 51/51 smoke dev sans
warning.

### Vérifications V2.2 (toutes vertes, 2026-07-23)
- **Verbatim** : dump `textContent` **17 routes** (390) AVANT (build v2.1) / APRÈS →
  **delta de multiset = EXACTEMENT le chrome déclaré** (script `verify-v22.mjs`) : façades
  « Lire la vidéo », légendes vidéo FA/holter (holter : ancienne légende remplacée), 1 « Lire »
  LeadCard Ablation, 6 « Lire » defib (flat→cards). Tout le reste : delta zéro.
- **Gelés** `App.jsx`/`site.js`/`content.js`/`Seo.jsx` byte-identiques (diff vs `d96e9c8` vide) ;
  `vercel.json` (noindex) non touché.
- **Smoke 51/51** (17 routes × 390/768/1440, serveur DEV) : zéro erreur console, zéro
  `aria-expanded="true"`, zéro `details[open]` au chargement.
- **Interactions CDP** : sticky FA sommaire=112 · About portrait=112 (panneau F3 sans
  overflow-hidden) · montres épinglé à 112 dans sa course (course raccourcie car tout replié
  — normal) ; toggle carte FA (aria true/false + rows) ; façade holter 0 iframe → 1 au clic
  (`autoplay=1`) ; LeadCard clamp=2 lignes → ouvert au clic ; drift x progressif.
- `grep font-mono`=0 · aplats bleus=0 · build OK (CSS 48,5 kB · JS 479 kB).
- **Captures 390/768/1440** de toutes les pages modifiées : `_captures-v22/` (non suivi).
  Home 1440 = clips de section (`#approche`, symptômes) — hang blur hero connu (§7).
- NB captures pleine page : les vignettes YouTube `loading="lazy"` sous la ligne de flottaison
  n'apparaissent pas dans les captures (fallback sombre propre) — elles chargent en usage réel.

### Fichiers V2.2
Nouveaux : `LeadCard.jsx`, `ScrollDrift.jsx`. Modifiés : `tailwind.config.js`, `globals.css`,
`RevealList.jsx`, `Stepper.jsx`, `SectionNav.jsx`, `PageFaq.jsx`, `PageHero.jsx`,
`YouTubeEmbed.jsx`, `Simple.jsx`, `Ablation.jsx`, `FibrillationAtriale.jsx`, `About.jsx`,
`Home.jsx`, `Faq.jsx`, `Hub.jsx`, `Contact.jsx`, `ETAT-SESSION-DESIGN.md`.
Gelés inchangés : `App.jsx`, `site.js`, `content.js`, `Seo.jsx`, `vercel.json`.

### Restant après V2.2
- Validation visuelle Bens sur localhost, puis décision deploy (rien n'est parti en preview).
- Décisions groupe §9 toujours ouvertes + **nouveau point** : vidéos tierces de
  `treatmentVideos` (cf. F7) et éventuelle intégration de `AL7txVLVVX8` sur montres.
- A11y or-patine texte (§6) toujours à faire d'un coup.

---

## 16. Session V2.3 « finition » (2026-07-23) — retour visuel Bens sur la v2.2 localhost

**Run 100 % LOCAL** (zéro `vercel`, zéro `git push`). UN commit au-dessus de `74a0aea`
(v2.2, jamais amendée) sur `bens/polish-v2.2`. Validation = Bens sur localhost.

### G1 — Tracé ECG home : le path mentait, il raconte maintenant les 3 phases
**Verdict : la légende mentait bien.** `resolved` = `4×fib + 4×beat` → commençait en pleine
FA, 2 phases seulement, alors que la légende promet « part d'un rythme normal, traverse la
fibrillation, puis retrouve son ordre ». Corrigé dans `ECGLine.jsx` : `2×beat + 4×fib +
2×beat` (∑dy≈0 conservé). `buildPath`/`W`/`BASE` exportés + `RESOLVED_PHASES` (bornes des
phases en fraction de largeur, 0.261/0.739) pour caler le dégradé.
**Mise en valeur** : nouveau **`components/brand/EcgSignature.jsx`** — le tracé du bandeau
« Du diagnostic à la correction du rythme » est désormais EN FLUX au-dessus du titre
(plus jamais derrière le texte), height 118, stroke 2.25, **dessiné progressivement au
scroll** (stroke-dashoffset piloté par rAF + listener scroll passif + getBoundingClientRect,
même mécanique que ScrollDrift — PAS framer useScroll, cf. piège v2.2) avec **dégradé
d'intensité or par phase** (or posé → or voilé pendant la FA → or-clair éclatant au retour
du rythme) + fondu d'extrémités. `prefers-reduced-motion` → statique complet, aucun
listener (prouvé : toutes les captures shot.mjs forcent reduced-motion et montrent le tracé
entier). Interdits respectés : pas de puce bpm, pas de label. NB : tous les usages de
`variant="resolved"` (hero home, panneau #approche, EcgRail, FA, Article) héritent des 3
phases — cohérent partout.

### G2 — `YouTubeEmbed` réécrit en CARTE LECTEUR (partout)
Carte `rounded-xl2 border-bordeaux/15 bg-craie-pure shadow-card` : **barre de titre**
(pastille lecture bordeaux + titre réel + chaîne en small-caps + durée tabulaire), zone
média 16:9, **légende éditoriale intégrée** (`captionTitle`/`caption` — plus AUCUNE
figcaption orpheline sous les cartes). Façade v2.2 conservée (0 iframe au load, clic →
youtube-nocookie autoplay, « Lire la vidéo »).
**`YT_META`** (en dur dans le composant) = titres + chaînes récupérés par **oEmbed** et
durées lues sur la page watch (`lengthSeconds`) PENDANT le run — jamais inventés :
`VKK9bjPBDpg` Bâle 3:45 · `BjDfsH-kozo` Boston Scientific 3:31 · `tzG7RqOk1IU` St Joseph
3:12 · `fw8CV0Hq2Lo` Rythmo_fr 6:52 · `c28UM-JdyQc` Medical Talent 1:59 · `Np_L3jJuDiE`
Dr Sana Amraoui 0:20. **Une vidéo absente de YT_META n'affiche NI barre NI durée** —
volontaire pour `XusqaX3z1U8` (vidéo tierce héritée encore référencée par le GELÉ
content.js dans l'article blog Holter — seule intégration vidéo restante non « de la
Dr », à traiter au dégel de content.js). Seul écart au verbatim oEmbed : emoji ⌚️ du
titre montres retiré à l'affichage. Appliqué : Hub, Ablation, FA, Article, Simple.

### G3 — Vidéo carrée FA : letterbox composé (choix retenu)
La zone média reste 16:9 ; le carré est centré (`aspect-square h-full`, ring craie/15) sur
un fond fait de **sa propre vignette en cover + blur-xl + voile encre/45**. Le carré
devient un objet composé, plus un pavé nu. Alternative « format réduit + description en
split » écartée : le letterbox garde la carte pleine largeur (max-w-2xl centré) et la
légende intégrée suffit — prouvé en capture (`fa-video-card-loaded-1440.png`).
NB : `object-cover` du carré sur la vignette 4:3 crope naturellement les bandes noires
YouTube — le carré affiché est net et plein.

### G4 — Holter : la vidéo de la Dr en VEDETTE
Le bloc quitte le bas de page → **split média+texte juste après le hero** (`Section`
ivoire pt-14 : carte lecteur 1.05fr à gauche, à droite Eyebrow « En vidéo » + h2 chrome
« Le holter implantable, expliqué par le Dr Amraoui » + légende v2.2 conservée + byline
small-caps or « Programme Medical Talent · Hôpital Américain de Paris »). Sommaire et
ordre verbatim des sections INTACTS (seul le chrome média bouge). `PAGE_VIDEO` porte
désormais `heading`/`caption`.

### G5 — Hub Traitements : métadonnées inventées retirées
Les chips durée (« 2–4 min »…) et audience (« Patients »…) de `content.js` (gelé, données
jamais vérifiées) ne sont PLUS RENDUES — on affiche titre + desc (légende intégrée carte)
+ les métadonnées RÉELLES de la barre G2. content.js non modifié (on choisit ce qu'on
affiche).

### G6 — About « âme » (une itération, cumul sobre)
Dans le panneau englobant : **chips institutions** (LSE · Hôpital Américain · Columbia ·
Bordeaux, mêmes libellés/style que la home) sous la carte-portrait · **filigrane ECG or**
(calm, stroke or-patine, opacité 0.09) en pied de panneau · **coin or bas-droit** (écho
PhotoFrame) · **gaps resserrés** (grid 12→9, lg 16→12 ; exergue my-9→my-8) · **exergue
ancrée** (filet or vertical `left-[3px] top-14` prenant le relais du « ornemental, sous
le glyphe pour ne pas le croiser). Captures avant/après : `BEFORE-about-*` vs `about-*`.

### G7 — Dropdowns nav premium (Navbar.jsx)
Popover redessiné : carte `rounded-xl2 border-bordeaux/15 bg-craie shadow-lift`, **caret
losange** (carré 45° borduré) sous le trigger, **eyebrow de section** (label du parent en
small-caps or-patine + filet or), items `rounded-lg` avec **filet latéral dégradé
bordeaux→or apparaissant au hover** + fond craie-soft + texte bordeaux + micro
translate-x. Trigger : « ▼ » texte remplacé par **chevron SVG** qui pivote selon l'état
OUVERT (openMenu), plus au simple hover. **Comportement 100 % conservé** (hover+timer
120 ms, focus ouvre, Escape ferme, aria-haspopup/expanded, fermeture au changement de
route). MobileDrawer : filet des sous-items `craie/15` → `or/30` (écho). Vérifié aux 3
largeurs avec ÉVÉNEMENTS RÉELS (cf. piège ci-dessous) : hover ouvre (aria true, 4 items,
eyebrow), clic navigue, sortie ferme, focus ouvre, Escape ferme, nav 40px de haut (1
ligne), zéro débordement horizontal.

### 🐛 Bug attrapé pendant le run (introduit par G2, corrigé avant commit)
**Débordement horizontal mobile** : les grilles `grid gap-6 md:grid-cols-2` SANS template
de base ont une colonne `auto` en <768 → elle prend le **min-content du titre `truncate`
(nowrap !)** de la barre lecteur → page large de 715px à 390 (hub/ablation ; holter 545
via le split `lg:`). Symptôme initial : les captures 390 dsf2 HANGAIENT. Fix :
**`grid-cols-1` explicite** (= `repeat(1, minmax(0,1fr))`) sur les 3 grilles concernées
(Hub, Ablation, bloc vedette Simple). **Règle à retenir : toute grille contenant un
élément `truncate`/nowrap doit déclarer `grid-cols-1` en base.**

### Pièges nouveaux (à ajouter au réflexe §7)
- **`ECGLine` porte `width="100%"`** : le poser en `absolute inset-x-*` est SUR-CONTRAINT
  (left+width gagnent, right ignoré) → déborde à droite. L'envelopper dans un div
  positionné (About filigrane corrigé ainsi). Le legacy `inset-x-8` du panneau #approche
  home survit grâce à l'overflow-hidden parent.
- **Tester les dropdowns React au CDP** : `dispatchEvent(new MouseEvent('mouseenter'))` et
  `FocusEvent('focus')` ne déclenchent PAS les handlers React (délégation mouseover/
  focusin) → utiliser `Input.dispatchMouseEvent` (souris réelle) et `el.focus()` ;
  `KeyboardEvent('keydown')` dispatché fonctionne, lui (scripts `dropdown-v23.mjs`).

### Vérifications V2.3 (toutes vertes, 2026-07-23)
- **Verbatim** : dumps 17 routes AVANT (v2.2) / APRÈS, multiset — delta = EXACTEMENT le
  chrome déclaré (`verify-v23.mjs`) : barres YT_META (FA, ablation ×2, hub ×4, holter),
  bloc vedette holter (« En vidéo », h2, byline), chips About, MOINS chips hub retirées
  (« Patients » ×3, « Patients & confrères », « 2–4 min », « 3–5 min », « 2–4 min »,
  « 2–3 min »). Nav hors `#contenu` → hors dump (▼→SVG et eyebrows dropdown sans effet).
- **Gelés** byte-identiques (diff HEAD vide : App.jsx, site.js, content.js, Seo.jsx,
  vercel.json). Aucune commande vercel/push.
- **Smoke 51/51** (17 routes × 390/768/1440, dev) : 0 erreur console, tout replié au load.
- **Interactions** : façades 0 iframe → 1 au clic (holter vedette, FA letterbox, hub) ·
  EcgSignature : dasharray 1948, offset 1948→508 au scroll (SANS reduced-motion) ;
  statique complet AVEC · dropdowns 3 largeurs souris+clavier · sticky FA 112 / About 112.
- **Débordement horizontal** : scrollWidth == 390 sur les 6 routes touchées (après fix).
- **Captures** : `_captures-v23/` (non suivi) — BEFORE-* (about 390/1440, hub, fa,
  holter), after 390/768/1440 (holter, hub, fa, about), home-traitements 390/768/1440
  (clips section), `fa-video-card-loaded-1440.png` (letterbox vignette chargée),
  `dropdown-ouvert-1440.png`.

### Fichiers V2.3
Nouveau : `EcgSignature.jsx`. Modifiés : `ECGLine.jsx`, `YouTubeEmbed.jsx`, `Navbar.jsx`,
`MobileDrawer.jsx`, `Home.jsx`, `Hub.jsx`, `Ablation.jsx`, `FibrillationAtriale.jsx`,
`Article.jsx`, `Simple.jsx`, `About.jsx`, `ETAT-SESSION-DESIGN.md`.
Gelés inchangés : `App.jsx`, `site.js`, `content.js`, `Seo.jsx`, `vercel.json`.

### Restant après V2.3
- Validation visuelle Bens sur localhost (`npm run dev` → http://localhost:5173), puis
  décision deploy.
- **Vidéo tierce `XusqaX3z1U8`** toujours référencée par le GELÉ content.js (article blog
  Holter) — sans barre de titre volontairement ; à remplacer au dégel.
- Décisions groupe §9 inchangées + vidéos tierces `treatmentVideos` (cf. §15 F7) ;
  a11y or-patine texte (§6) toujours à faire d'un coup.

---

## 17. Session V2.4 « encadrements premium » (2026-07-23) — retour Bens sur la v2.3 localhost

**Run 100 % LOCAL** (zéro `vercel`, zéro `git push`). UN commit au-dessus de `9ac7f01`
(v2.3, jamais amendée) sur `bens/polish-v2.2`. Diagnostic transversal de Bens : **les
CADRES étaient le problème** (bords gris/neutres « tech générique », rebords blancs
froids) — pas les fonds ni les contenus. Run ~100 % stylistique : **delta textContent
= ZÉRO prouvé sur les 17 routes** (diff avant/après vide, NBSP normalisés).

### H1 — LE SYSTÈME DE CADRE (à réutiliser tel quel)
**`.frame-premium`** (globals.css, @layer components) : bordure 1px en **dégradé fondu
bordeaux→or** + fond de carte, par la technique **DOUBLE-BACKGROUND** :
```css
border: 1px solid transparent;
background:
  linear-gradient(var(--frame-bg), var(--frame-bg)) padding-box,
  linear-gradient(150deg, rgba(123,28,66,.38), rgba(158,51,88,.26) 28%,
                  rgba(201,169,110,.58) 60%, rgba(201,169,110,.16) 100%) border-box;
```
**Pourquoi ce choix** : (1) ZÉRO wrapper ajouté → aucun risque sticky/overflow (§7) —
un wrapper p-px aurait été un ancêtre de plus autour des stickies About/montres ;
(2) compatible `border-radius` (⚠️ `border-image` l'IGNORE — jamais border-image ici) ;
(3) rétrofit pur classes sur les cartes existantes.
**Modificateurs** : `--soft` (fond craie-soft, carte ouverte) · `--creme` (#FBF5EA,
carte lecteur H2) · `--panel` (#FAF6EF, panneau About = équivalent opaque de l'ancien
craie-soft/70 sur ivoire) · `--strong` (dégradé renforcé, état ouvert) ·
`frame-premium-hover` (renfort au survol des cartes-liens).
**Ombres chaudes** (tailwind.config.js) : `shadow-warm` / `shadow-warm-lift` — portée
bordeaux basse opacité, remplacent card/lift sur les cartes au frame.
**⚠️ PIÈGES du double-background (à retenir)** :
- un utilitaire **`bg-*` Tailwind sur le même élément est RECOUVERT** par la couche
  padding-box → le fond se pilote UNIQUEMENT via `--frame-bg` ;
- même chose pour `background-color` en CSS : le hover `.rv-hovercard` a été réécrit
  (il posait background-color !important → invisible) : il change `--frame-bg` ET
  re-déclare le background complet ;
- `hover:border-*` devient invisible (le border est transparent sous le dégradé
  border-box) → remplacé par `frame-premium-hover` ;
- le changement de `--frame-bg` n'est PAS transitionnable (dégradés) — assumé, les
  autres ressorts (rail, chevron, ombre) animent toujours.
**Appliqué à** : cartes RevealList (cards), LeadCard, SectionNav (+ coin or bas-droit
écho PhotoFrame, fil `border-or/30`), stats + formes + traitements (non-hot) FA,
énergies (non-badge) Ablation, cartes-liens Hub, Home (symptômes, blog,
reconnaissance), panneau About. Les cartes ACCENT bordeaux (hot/badge/« Cartographie
3D »/« Le bon moment ») gardent leur langage — c'est voulu, elles ne sont pas neutres.
**Hairlines OR** au lieu des filets gris : RevealList flat, PageFaq, Faq
(`divide-or/25 border-or/30`), rail sommaire. Rails latéraux des cartes repliables :
opacité 60 fermé → 100 ouvert (filet affirmé).
**NON touchés volontairement** : Stepper (langage fil+nœuds Timeline, pas de carte),
Timeline, PortraitCard, InfoBar, bandes sombres, Blog/Article/Contact.

### H2 — Carte lecteur YouTubeEmbed « encadrement d'atelier »
Fini le tech gris : carte `frame-premium --creme` (**#FBF5EA**, décliné du beige qui
se FOND dans les sections ivoire/sable — demande explicite de Bens), **zone média
sombre INSET dans un passe-partout crème** (`px-3/4`, media `rounded-card ring-1
ring-or/30`) — le sombre reste pour la vidéo mais son cadre fond dans le beige.
Barre : titre **Fraunces** marine 15px, chaîne small-caps et durée tabulaire en
**or profond `#856520`** (4,99:1 sur crème = AA ; PAS or-patine ≈3,9:1 — c'est le ton
déjà ciblé par la passe a11y or-texte actée §6), **hairline `border-or/25`** (plus de
séparateur neutre), pastille `bg-bordeaux/[0.08]` ring-or. Légende : filet or `w-10` puis captionTitle/caption. Sans YT_META (article
blog XusqaX3z1U8) : ni barre ni durée, passe-partout avec pt — inchangé. Placeholder
sans url : frame --creme. **Mécanique INTACTE** : 0 iframe au load, clic →
youtube-nocookie autoplay, letterbox carré FA (G3) conservé tel quel.
Appliqué PARTOUT via le composant : FA, holter (layout vedette G4 non touché = H3),
hub Traitements ×4, Ablation ×2, article blog.

### H5 / H6 — LeadCard & About
- **LeadCard** : frame + rail 60→100 + affordance intégrée : `mt-4 flex` avec
  **hairline or fondue `flex-1` qui MÈNE au bouton « Lire »** (droite). Ouvert :
  `--soft --strong`. Labels inchangés (« Lire »/« Réduire » = chrome v2.2).
- **About** : panneau → `frame-premium --panel` + shadow-warm (toujours SANS
  overflow-hidden, sticky §7 revérifié épinglé 112). Cartes bio via RevealList.
  **Mention jury** (verbatim INTOUCHÉ) : sortie du gris `text-sm text-brume` → plaque
  `border-or/45 bg-or/[0.07] rounded-card` + **losange or** sur le filet gauche (écho
  nœuds Timeline, span vide → hors textContent) + **Fraunces italique bordeaux**
  17px, `max-w-2xl` alignée au pied de la colonne Diplômes. Contraste ≈8:1.

### H7 — Hero home : cadrage portrait
Const **`HERO_CROP`** en tête de Home.jsx (la photo peut changer → 4 valeurs à
ajuster, rien d'autre) : `desktopY '2%'` (object-position vertical, était 10 %),
`mobileY '0%'` (était 8 %), `desktopTop 40` (le panneau photo passe
`inset-y-0`→`bottom-0 + top:40px`, le fond flouté remplit derrière), `desktopFade 72`
(mask vertical sur l'IMG — cumulable avec le mask horizontal du CONTENEUR — dissout
le bord haut de la photo nette dans le flou). Vérifié 1280/1440/1728 + 390 : tête
dégagée sous la nav (« À propos »/CTA ne la touchent plus), taille et bas de cadrage
inchangés, aucun seam. NB : la photo source a ≈9 % de marge au-dessus de la tête.

### Vérifications V2.4 (toutes vertes, 2026-07-23)
- **Verbatim** : dumps `textContent` 17 routes (390) avant/après → **diff VIDE
  partout** (zéro exception — run 100 % stylistique).
- **Gelés** byte-identiques (diff HEAD vide sur App.jsx/site.js/content.js/Seo.jsx/
  vercel.json). Aucune commande vercel/push.
- **Smoke 51/51** (17 routes × 390/768/1440, dev) : 0 erreur console, tout replié.
- **Overflow** : scrollWidth = 390 sur les 12 routes touchées (find-overflow ; seuls
  faux positifs connus : ping FloatingCall en fixed, trust-bar scroll-strip).
- **Stickies** (sweep multi-scrollY) : FA sommaire 112 (900→1700), About portrait 112
  (700–800), montres 112 (700) — courses raccourcies « tout replié » normales.
- **Interactions** : façades 0→1 iframe (holter/FA/hub) · LeadCard aria false→true→
  false, clamp libéré, --strong appliqué · carte FA rows 0→315px · dropdowns
  souris+clavier 1024/1280/1440 (dropdown-v23, événements réels) · EcgSignature
  dessine (1948→517).
- **AA** : corps sur crème #FBF5EA — brume 5,5:1 ✓, marine ~12:1 ✓ ; jury bordeaux
  sur or/7 % ≈8:1 ✓ ; chaîne/durée barre lecteur **#856520 = 4,99:1 ✓** (corrigé
  après revue — voir ci-dessous). La dette or-patine ≈3,9:1 (eyebrows, « Lire »,
  institutions) reste PRÉEXISTANTE, à corriger site-wide d'un coup (§6/§9).
- `grep font-mono`=0 · aplats bleus=0 · build OK (CSS 52,7 kB · JS 485 kB).

### Revue adversariale multi-agents (avant commit) — 7 findings confirmés, 7 traités
5 lentilles (double-bg, sticky/overflow, JSX/DOM, responsive, régressions) + un
sceptique par finding (18 agents). AUCUN finding réfuté — les 7 confirmés et leur sort :
1. **`bg-bordeaux/8` = classe MORTE** (pastille barre lecteur) : /8 hors échelle
   d'opacité Tailwind 3.4 (pas de 5), classe silencieusement non générée → **corrigé**
   `bg-bordeaux/[0.08]` (syntaxe crochets, vérifié compilé dans dist).
   **💡 Découverte associée, CAPITALE** : les `/12` et `/8` du codebase v2.2/v2.3
   (`border-bordeaux/12`, `border-ardoise/8`…) n'ont JAMAIS compilé — les « bords gris
   tech » que Bens voyait étaient le **`#e5e7eb` du preflight Tailwind**, pas un
   bordeaux pâle. Le frame-premium les remplace sur toutes les cibles du run ; les
   morts restants hors périmètre : Contact.jsx (page orpheline sans route),
   `hover:bg-or/8` InfoBar Home, chip `bg-bordeaux/12` badge énergies — préexistants,
   pour une passe de nettoyage dédiée. **Règle : opacité Tailwind = multiples de 5,
   sinon crochets `[0.xx]`.**
2. **Transitions cassées par le double-bg** (`background` gradients non
   interpolables) : **corrigé** par `@property --frame-bg { syntax:'<color>' }`
   (hors @layer, fin de globals.css) + `transition: --frame-bg .3s` dans
   .frame-premium → le FOND des cartes fond à nouveau en 300 ms à l'ouverture/survol.
   Le dégradé de BORDURE 1px, lui, change d'un coup (assumé, imperceptible) ;
   navigateurs sans @property : simple snap.
3. **`transition-shadow` inerte** sur les cartes RevealList (box-shadow constant) :
   **retiré** (le fondu vit désormais dans .frame-premium).
4. **Contraste chaîne/durée barre lecteur** (brume→or-patine = régression AA
   NOUVELLE, 3,9:1) : **corrigé** en or profond `#856520` (4,99:1 sur crème).
5. **`<figure>` sans figcaption** autour de la mention jury (rôle figure sans nom
   dans l'arbre a11y = delta sémantique) : **corrigé** — simple `<div>`, mêmes classes.
6. **Colonnes du bloc vedette holter faussées** : pistes `1.05fr/0.95fr` nues
   (min:auto) élargies par le min-content du titre nowrap de la barre → **corrigé**
   `lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]` (Simple.jsx). Ratio mesuré
   après fix : **1,105 exact à 1024/1280/1440**. **Règle (complète celle de v2.3) :
   pas seulement la base — TOUTE piste fr côtoyant un truncate/nowrap doit être
   `minmax(0,·)`, breakpoints compris.**
7. **Cartes /blog oubliées** (même objet que les teasers Home, bord réellement gris
   preflight) : **converties** au frame-premium (Blog.jsx). Contact reste en l'état
   (orpheline, décision de routage §9 pendante).
- **Captures** : `_captures-v24/` (non suivi) — BEFORE-*/AFTER-* : home hero
  (390/1280/1440/1728), FA vidéo (390/768/1440), holter (390/768/1440), hub
  (390/768/1440), ablation LeadCard fermé+OUVERT (390/1440) + vidéos, About
  (390/768/1440) + zoom jury (390/1440), blog 390/1440 (AFTER — converti en fix de
  revue, pas de BEFORE dédié).

### Fichiers V2.4
Modifiés (15, classes/CSS uniquement) : `globals.css`, `tailwind.config.js`,
`RevealList.jsx`, `LeadCard.jsx`, `SectionNav.jsx`, `PageFaq.jsx`, `YouTubeEmbed.jsx`,
`FibrillationAtriale.jsx`, `Ablation.jsx`, `Hub.jsx`, `Home.jsx`, `About.jsx`,
`Faq.jsx`, `Simple.jsx` (minmax bloc vedette), `Blog.jsx` (cartes au frame — fix
revue) (+ ce doc). Gelés inchangés. Aucun nouveau composant, aucune dépendance.

### Restant après V2.4
- Validation Bens sur localhost (`npm run dev` → http://localhost:5173), décision deploy.
- Dette or-patine texte (§6/§9) : les nouveaux small-caps (chaîne/durée lecteur)
  suivront la même correction globale le moment venu.
- Points groupe §9 inchangés ; vidéo tierce `XusqaX3z1U8` (article) au dégel de content.js.

## 18. Session V2.5 « feedback Maneesh + Palette B » (2026-07-23)

**Run 100 % LOCAL** (zéro `vercel`, zéro `git push`). **Branche NEUVE `bens/polish-v2.5`**
créée depuis `7a3f42c` (v2.4) — **`bens/polish-v2.2` INTACTE au commit près** (le
Shareable Link du groupe pointe dessus, la Dr peut l'ouvrir à tout moment). UN commit.
Entrées : feedback Slack de Maneesh sur la preview v2.4 (verbatim ci-dessous) + demande
Bens d'une palette alternative prête à proposer.

**⚠️ POINT GELÉ (ne pas traiter sans retour de la Dr)** : Maneesh a aussi écrit
« structurally still a lot of visible content » puis « lets wait for doc's input » →
ce point est EXPLICITEMENT en attente du retour de la Dr. Interdiction d'y toucher.

### I1 — CTA « rdv » plus lumineux (« this "rdv" button, please make it a bit brighter, it looks pale »)
Diagnostic : le CTA hero était `bg-bordeaux-soft` **#A85875** (rosé DÉSATURÉ = le
« pale ») et la nav en bordeaux dominant #7B1C42 (sombre). Livré : **token `action`
centralisé** (tailwind `action`/`action-hover` → canaux `--c-action`/`--c-action-hover`) :
- **`#A32456`** (bordeaux framboise, nettement plus lumineux/saturé, blanc **7,0:1**) ·
  hover **`#B73468`** (encore plus lumineux, blanc **5,6:1** — AA partout).
- Appliqué à TOUS les CTA primaires pleins : Navbar (2 CTA), hero home, StickyBookingBar,
  MobileDrawer, FloatingCall (+ ping), `Button` variantes `primary`/`signal`, Contact
  (orpheline). Un seul canal à changer pour tout re-régler. Le liseré d'onglet actif nav
  reste bordeaux dominant (accent, pas un CTA).

### I2 — Serif display autoritaire (« too "bookish" and cute. but the site has to be authoritative »)
**Source Serif 4** remplace Fraunces PARTOUT (token `font-display` + `.exergue` en
globals.css + chargement index.html, axes `ital,opsz,wght 0,8..60,400..600 ; 1,…400..600`
= graisses/italiques réellement utilisées : semibold titres/années, medium, italiques
exergue/jury/accent hero). **Évaluation sur rendu réel** (script `eval-font.mjs` :
injection Google Fonts + override à chaud, captures hero home 390 / About 1440) :
- **Retenue — Source Serif 4** : transitionnelle institutionnelle (voix « presse/
  institution médicale »), titres fermes, italique élégante mais retenue.
- Écartées : **Newsreader** (délicate aux corps intermédiaires, italique calligraphique →
  même reproche « cute », voix magazine littéraire) · **STIX Two Text** (voix Times/
  article scientifique, générique, italique banale) · **Libre Caslon Text** (sur pièces :
  400/700 seulement — pas de 500/600 utilisés — et Caslon = la voix « livre » qu'on quitte).
- Vérifs chasse : nav 5 items **sans wrap ni chevauchement à 1024/1152/1280/1440**
  (mesures logo/nav/CTA), heros mobiles sans débordement (scrollWidth=390 ×17),
  letter-spacing global -0.02em conservé (rendu vérifié).

### I3 — Langage « bouton outline » décliné (« I like the last white "rdv" button on the homepage »)
Le bouton aimé = outline blanc du hero home. Systématisé en **CTA secondaire** :
- **Sur sombre** : outline fin `border-craie/45`, fond transparent, **hover REMPLI craie**
  (texte bordeaux/dominante — 9,9:1 A · 10,7:1 B). Appliqué : hero home « Découvrir mon
  approche » (hover or→rempli), bande CCU sombre « Découvrir Cardio Check-Up » (était
  outline or), CTA final home (le tél. devient bouton outline à côté du primaire craie).
- **Sur clair** : variante `ghost` redéfinie = outline bordeaux, hover rempli bordeaux ;
  StickyBookingBar « Appeler » aligné (`border-bordeaux/40`).
- **Hiérarchie systématique** : clair → `primary` (action plein) + `ghost` (outline) ·
  sombre → `invert` (craie plein) + `outline` (blanc). Variantes disponibles dans
  `primitives.jsx` (`Button`). Heros internes (PageHero) : AUCUN CTA n'y existe → rien à
  décliner (constaté, pas oublié). InlineCTA garde son unique primaire `invert`.

### I4 — Diplômes & Expériences repensés (« the diplome et experience section we can rethink »)
La frise verticale fil+nœuds (Timeline v2.1) devient **2 PANNEAUX CV PREMIUM**
(`Timeline.jsx` réécrit, même API/usage About) : carte `frame-premium` + ombre chaude,
rangées **année | intitulé | institution** séparées par des **hairlines `divide-or/25`**,
**colonne années alignée** (6,75 rem, display semibold bordeaux/dominante) ≥ sm, année
au-dessus de l'intitulé en mobile ; coin or bas-droit (écho SectionNav). Côte à côte
dès **lg** seulement (avant : trop étroit pour la colonne années), empilés sinon.
Choix vs autres pistes : grille de cartes = 11 tuiles fragmentées ; frise horizontale
scrollable = contenu caché + ordre chronologique illisible. **Ordre verbatim conservé**
(mêmes nœuds texte, même ordre DOM), **mention jury v2.4 INTACTE** (plaque filet or +
losange + italique), vérifié 1440/390 en A ET B.

### I5 — Centralisation couleurs + Palette B « Forêt & Or » commutable
**a) Centralisation (prérequis)** : TOUTE la couleur vit en canaux CSS « R G B »
`--c-*` dans `globals.css` (:root) ; `tailwind.config.js` consomme via
`rgb(var(--c-*) / <alpha-value>)` (opacités `/25`, `/[0.08]` intactes), **ombres
comprises** (`--c-shadow-cool/warm`). Zéro hex en dur restant dans les composants
(SVG → `var(--color-*)` ou `rgb(var(--c-*))`, heros/voiles → canaux `--c-hero-*`/
`--c-veil-*`, arbitraires Tailwind → tokens `hero-*`, `encre-lift*`, `creme`,
`or-profond`…). Rendu Palette A vérifié IDENTIQUE après refactor (styles calculés).
**Nouveaux tokens tailwind** : `action`, `creme`, `or-profond`, `hero.g1-g4/home/home2`,
`encre.lift/lift2`.
**b) Palette B** (bloc `html[data-palette='b']` dans globals.css) : **vert forêt profond
+ or** — dominante #1E4438 (deep #122E26), action #266353/hover #2F7A66, bandes sombres
forêt-noir #12241E/#0B1915, titres #14382E, heros/voiles déclinés forêt, ombres teintées
forêt. **FAMILLE OR INCHANGÉE** (signature conservée : filets, ECG, frame-premium
identiques). Fonds ivoire/crème INCHANGÉS. Écartées sur rendu réel : marine+laiton
(bascule tout l'or en laiton froid = rupture de signature ; famille navy déjà écartée
par décision CEO pour A) · ardoise+cuivre (voix corporate tech). **AA Palette B** :
blanc/action 6,9:1 · hover 5,1:1 · titres/ivoire 11,7:1 · craie/encre 15,9:1 ·
or-clair/hero 10,4:1 · la dette or-patine ≈3,9:1 reste IDENTIQUE à A (passe a11y §6
à faire d'un coup, valable pour les deux palettes).
**c) Bascule (pour le screen record)** :
1. `npm run build && npx vite preview --port 5180 --strictPort --host 127.0.0.1`
   (ou `npm run dev` → http://localhost:5173).
2. Ouvrir **n'importe quelle URL avec `?palette=b`** (ex. `http://localhost:5173/?palette=b`)
   → Palette B s'active et **PERSISTE** (localStorage) sur toute la navigation, même sans
   le paramètre. Retour : **`?palette=a`**. Zéro UI, zéro flash (script inline dans
   `index.html` AVANT la feuille de styles). Vérifié en session réelle (activation,
   persistance après navigation, retour A).

### Vérifications V2.5 (toutes vertes, 2026-07-23)
- **Verbatim : dumps `textContent` 17 routes (390) avant/après → diff VIDE partout**
  (NBSP normalisés) — run 100 % stylistique.
- **Gelés byte-identiques** (diff vs 7a3f42c VIDE sur App.jsx/site.js/content.js/
  Seo.jsx/vercel.json). Aucune commande vercel/push (garde-fou respecté).
- **Smoke 51/51** (17 routes × 390/768/1440) : 0 erreur console, tout replié au load.
- **Overflow** : scrollWidth=390 sur les **17 routes** (nouvelle fonte comprise).
- **Nav** : 5 items sans wrap/chevauchement à 1024/1152/1280/1440 (mesuré).
- **Interactions** : dropdowns souris+clavier+Esc 1024/1280/1440 (`dropdown-v23.mjs`,
  événements réels) · façades vidéo 0→1 iframe (holter/FA/hub) · LeadCard ablation
  aria false→true→false, panneau 63→221 px · carte FA 60→208 px · EcgSignature dessine
  (1948→633) · stickies FA sommaire + About portrait épinglés à 112 · **hover outline
  I3 vérifié en événement réel** (rempli craie, texte bordeaux en A / forêt en B).
- **AA** (calculés, `contrast.mjs`) : action 7,0/5,6 (A) · 6,9/5,1 (B) · cf. I5b.
- **Captures `_captures-v25/`** (non suivi) : séries **A vs B** home hero + FA + About
  (390/768/1440), parcours I4 (1440/390 × A/B), home 390 pleine page, BEFORE-*
  (Fraunces, CTA v2.4) et EVAL-* (candidates fontes + palettes écartées).

### Fichiers V2.5
Modifiés (18, styles/chrome uniquement) : `globals.css` (canaux + palette B + frame/halos
var-isés), `tailwind.config.js` (tokens → canaux, action, ombres), `index.html` (fonte +
script palette), `primitives.jsx` (Button action + outline/ghost), `Navbar.jsx`,
`StickyBookingBar.jsx`, `MobileDrawer.jsx`, `FloatingCall.jsx`, `Footer.jsx`,
`EcgSignature.jsx`, `EcgRail.jsx`, `PageHero.jsx`, `Stepper.jsx`, `YouTubeEmbed.jsx`,
`Timeline.jsx` (réécrit — panneaux CV), `Home.jsx`, `About.jsx`, `Contact.jsx`
(+ ce doc). Gelés inchangés. Aucun nouveau composant, aucune dépendance.

### Restant après V2.5
- Validation Bens sur localhost (screen record A puis B : `?palette=b` / `?palette=a`).
- Décision équipe/Dr sur la Palette B (proposition — A reste le défaut acté).
- Point Maneesh « visible content » GELÉ en attente du retour de la Dr.
- Dette or-patine texte (§6/§9) inchangée, valable pour A et B (un seul canal à corriger
  par palette désormais : `--c-or-patine`).
- Points groupe §9 inchangés.

### Correctif V2.5.1 (2026-07-23) — CTA nav outline adaptatif + Parcours densifié/animé

**J1 — « CTA nav cassé » : CAUSE RACINE (diagnostiquée avant tout fix).** Sur les
captures Bens, le bouton nav était pâle/translucide, texte illisible sur barre claire.
Diagnostic CDP : en **preview build (5180)**, le CTA calculait un fond OPAQUE correct
dans TOUS les états (repos/scrollé/après nav SPA, A/B, 1024/1440) → pas un bug CSS.
En **dev (5173)** : `bg: rgba(0,0,0,0)` alors que la variable `--c-action` résolvait.
Explication : **DEUX serveurs `vite dev` PÉRIMÉS tournaient sur le port 5173** —
PID 93022 lancé à 01:19 sur `[::1]` (celui auquel l'onglet Chrome de Bens était
connecté via `localhost`) et PID 1942 lancé à 03:55 sur `127.0.0.1` — **tous deux
antérieurs au run v2.5**. Vite sert les JSX à la demande (donc les classes v2.5
`bg-action` étaient dans le DOM) mais `tailwind.config.js` est chargé AU DÉMARRAGE du
serveur : les utilitaires nouveaux de la v2.5 (`bg-action`…) n'existaient pas dans le
CSS servi (prouvé : `curl …/globals.css | grep bg-action` = 0 sur le serveur périmé)
→ bouton sans fond + texte craie ≈ blanc = le « fantôme » des captures. **Remède :
les deux serveurs tués, port libéré. Règle : redémarrer `npm run dev` après tout
changement de `tailwind.config.js`** (globals.css, lui, est bien relu à chaud).

**J1 — décision produit (Bens, aligne le point Maneesh « white rdv button »).** Le CTA
nav (complet xl + compact sm-xl) passe au **langage outline** avec bascule pilotée par
l'état existant `onHero` (`const ctaCls`, Navbar.jsx) :
- hero sombre (haut de page) → `border-craie/45 text-craie`, hover **rempli craie**
  texte bordeaux (9,9:1 A · 10,7:1 B) ;
- barre claire scrollée → `border-action/50 text-action` (7,0:1 A · 6,9:1 B sur
  craie/ivoire), hover **rempli action** texte craie — un outline blanc sur ivoire
  serait invisible, c'est la bascule qui rend le langage viable ;
- même géométrie/graisse/rayon dans les deux états, `transition-all 300ms ease-calm`
  (l'œil perçoit UN bouton qui s'adapte) ; `shadow-accent` retiré (une ombre sous un
  bouton transparent ferait une plaque fantôme). **Drawer mobile** (fond `encre-nuit`
  sombre) : même outline craie, hover rempli.
- Vérifié (CDP, événements réels) : 12/12 états desktop (haut/scrollé × home/FA/About
  × A/B) + hover rempli dans chaque état + drawer A/B. Captures :
  `_captures-v25/v251-{a,b}-nav-{home,fa,about}-{haut,scrolle}.png` (12).

**J2 — Parcours densifié + animé (texte INTACT — typo/densité seulement).**
`Timeline.jsx` : intitulés `text-base` (était 17px), institutions en caption 11px
(`text-[0.6875rem]`), années compactes 13px (colonne `6rem` ≥sm), paddings/interlignes
resserrés (`py-2.5`, panel `px-4/6 pt-5/6`) — densité CV, les intitulés longs passent
de 3 à 2 lignes à 1440. Animations (pattern Reveal : `whileInView` + `once` + marge
-40px) : **rangées en cascade** (stagger 70 ms, fade + translate-y 12px), **hairlines
or qui se dessinent** (`scaleX` 0→1 origin-left, spans aria-hidden — plus de
`divide-y`), **hover crème chaud** par rangée (`hover:bg-or/[0.07]`, rounded).
`useReducedMotion` → tout STATIQUE (vérifié : opacité 1 et hairlines pleines dès le
chargement sous `--force-prefers-reduced-motion`). Le `Reveal` englobant d'About est
RETIRÉ sur ces deux panneaux (un double fade+translate parent/enfant brouillerait la
cascade). Mention jury inchangée. Captures `v251-{a,b}-parcours-{1440,390}.png`.

**Vérifs v2.5.1 (toutes vertes)** : dumps 17 routes avant/après → **diff VIDE** ·
smoke **51/51** (0 erreur console) · gelés byte-identiques · aucune commande
vercel/push · A ET B vérifiées sur chaque changement.
**Fichiers** : `Navbar.jsx`, `MobileDrawer.jsx`, `Timeline.jsx`, `About.jsx` (+ ce doc).

## 19. Session V2.6 « Autorité & Révélation » (2026-07-23)

**Run 100 % LOCAL** (zéro `vercel`, zéro `git push`), branche `bens/polish-v2.5`, UN
commit au-dessus de v2.5.1 (`d79adc1`). `bens/polish-v2.2` intouchée. Entrées : trois
retours Bens sur la v2.5.1 (diplômes/expériences « présentation » + mention jury qui
fait tache · trop de texte visible, à réduire par RÉVÉLATION sans rien retirer du DOM ·
corps des cartes About trop générique pour un site « authoritative »). Note assumée :
le point Maneesh « visible content » reste GELÉ côté contenu — K2 ne retire RIEN du
DOM (pattern de révélation pur), donc compatible avec un retour ultérieur de la Dr.

### K1 — Diplômes & Expériences : composition éditoriale (fin des « panneaux slide »)
`Timeline.jsx` réécrit (nouvelle API `flows`/`closing`, seul About l'utilise) : les
2 panneaux CV symétriques (v2.5 I4) deviennent **UNE composition asymétrique** façon
CV de presse — **années en manchette de marge** (display semibold, alignées à droite
contre une **colonne vertébrale or** qui se dessine au scroll), **rangées une-ligne**
(intitulé display marine + institution en caption or DANS la ligne), hairlines or
entre rangées, labels Diplômes/Expériences en **notes de marge** (petites capitales
dans la colonne des années + filet filant) — plus d'eyebrows de panneau, plus de
frame-premium, plus d'ombres : la section respire sur le sable, bornée `max-w-[52rem]`
avec la droite laissée blanche (asymétrie assumée). Pistes écartées : entrelacement
chronologique des 2 flux (lisible mais fragile pour la preuve d'ordre verbatim, gain
faible) · détail au survol des institutions (cacherait de l'info clé d'un CV, et le
langage hover est déjà porté par K2). Mobile <sm : année au-dessus de l'intitulé,
labels à filet court, spine masquée. **Animation** : cascade v2.5.1 adaptée — stagger
CONTINU sur les deux flux (compteur global, plafonné 0,5 s), hairlines scaleX, spine
scaleY 1,4 s ; reduced-motion → tout statique.
**Mention jury** : l'encadré filet or + losange (v2.4 H6) est RETIRÉ — la phrase
(INTOUCHABLE, au mot près, désormais passée en prop `closing` depuis About.jsx) clôt
la composition **dans le flux** : italique display bordeaux alignée au texte des
entrées, sous un court filet or — signature de la section.
**Preuve d'ordre** (`k1-order.mjs`) : 36 chaînes (label + year/name/institution × 11
+ jury) à index **strictement croissants** dans le textContent de la section, et
longueur de section = concaténation attendue EXACTE (1067 = 1067 caractères).

### K2 — Révélation au survol : cartes en mode « titre seul »
Généralisation du langage de la carte-portrait About (référence Bens) à TOUTES les
cartes RevealList `variant="cards"` (About ×4, FA ×9, pacemaker, défibrillateur,
palpitations, montres) : au REPOS **titre + « Lire » seulement** — l'extrait clampé
2 lignes vit dans un repli `.rv-peek` (grid-rows 0fr↔1fr, ~280 ms) et se révèle au
**SURVOL** (pointeur fin) ou au **FOCUS clavier** (`:focus-within`, hors media query) ;
le **clic ouvre toujours le texte complet** (clamp levé, état épinglé aria-expanded).
- **Tactile (décision documentée)** : pas d'état intermédiaire — le **premier tap
  OUVRE directement le texte complet** (comportement unique, aucun piège double-tap ;
  c'est le comportement v2.5 conservé).
- **Reduced-motion** : révélation instantanée (transition écrasée par la règle
  globale — vérifié 1e-05s).
- **DOM intégral en permanence** (repli purement visuel) → verbatim & GEO intacts.
- `.rv-hovercard` (lot F, About seul, révélation TOTALE au survol) est retiré,
  remplacé par `.rv-card` (hover = teaser clampé, plus progressif). Le prop `hover`
  de RevealList disparaît.
- **Non traités (jugés page par page)** : LeadCard/chapôs (l'extrait clampé reste
  visible : c'est le point d'entrée de la page, la masquer viderait l'écran au repos) ·
  sommaires & FAQ (déjà compacts, consigne) · variante `flat` et Stepper (déjà
  titre seul).
- Preuves CDP événements réels (`k2-verify.mjs`, About/pacemaker/FA) : repos peekH=0 ·
  hover révèle (aria inchangé, teaser CLAMPÉ) · départ souris replie · focus révèle ·
  clic ouvre complet · tactile émulé (hover:none) repos masqué + 1er tap ouvre ·
  reduced instantané. Régression : LeadCard ablation 63→221 px (identique v2.5),
  carte FA 0→232 px (repos 60→0 = K2 voulu).

### K3 — Corps About en Source Serif 4 (voix autoritaire)
Nouveau prop `face="serif"` sur RevealList (About uniquement) : les <p> des fiches
Parcours/Vision/CCU/Engagement passent d'Inter 17px à **Source Serif 4 18px /
interligne 1,66** (graisse 400, déjà chargée — zéro coût réseau, cohérence
display/corps). Chapô de la carte-portrait aligné (serif 15px/1,62 sur plaque sombre,
craie/90). **PORTÉE (décision documentée)** : About SEULEMENT — About est la page
identitaire/éditoriale (la voix serif y répond au display et à l'exergue) ; les corps
des pages cliniques longues RESTENT Inter (lisibilité médicale, assumé « deux
registres » : éditorial serif sur About, clinique Inter ailleurs — pas d'incohérence
constatée sur rendu réel, les deux ne cohabitent jamais dans une même vue). Le hero
(PageHero.answer) reste Inter partout : c'est du chrome système commun aux 17 routes.
Contraste : ardoise sur craie inchangé (AA large).

### Vérifications V2.6 (toutes vertes, 2026-07-23)
- **Verbatim : dumps textContent 17 routes (390) avant/après → diff VIDE partout.**
- **Ordre K1 prouvé** (dump ciblé section, cf. K1). **Gelés byte-identiques**
  (App.jsx/site.js/content.js/Seo.jsx/vercel.json). Aucune commande vercel/push.
- **Smoke 51/51** (17 routes × 390/768/1440) : 0 erreur console, tout replié au load.
- **Overflow** : scrollWidth=390 sur les 17 routes.
- **K2 CDP** : cf. ci-dessus (3 pages × 6 états + tactile + reduced).
- **K3 calculé** : fiches About « Source Serif 4 » 18px · PortraitCard serif ·
  FA resté Inter 17px.
- **Palettes A ET B** : parcours K1 (1440/390) + About repos/hover/ouvert + FA
  repos/hover — B = forêt & or, famille or/fonds inchangés, rien de cassé.
- **Captures `_captures-v26/`** (non suivi) : v26-{a,b}-parcours-{1440,768,390} ·
  v26-{a,b}-about-repos-1440 + a-390 · v26-a-about-{hover,ouvert}-1440 ·
  v26-{a,b}-fa-repos-1440 · v26-a-fa-hover-1440.
- Serveur dev Bens (5173, PID 19224, démarré APRÈS le commit v2.5.1) laissé en vie —
  tailwind.config.js n'a PAS été touché ce run → HMR suffit, pas de redémarrage requis.

### Fichiers V2.6
Modifiés (5, styles/chrome uniquement) : `Timeline.jsx` (réécrit — composition
éditoriale), `RevealList.jsx` (rv-peek + face serif), `PortraitCard.jsx` (chapô serif),
`About.jsx` (Timeline flows/closing + face serif), `globals.css` (.rv-peek/.rv-card,
retrait .rv-hovercard) (+ ce doc). Gelés inchangés. Aucun nouveau composant, aucune
dépendance. Validation : `npm run build && npx vite preview --port 5180 --strictPort
--host 127.0.0.1` (ou dev 5173) → `/dr-sana-amraoui`, puis `?palette=b` / retour
`?palette=a`.

### Restant après V2.6
- Validation Bens sur localhost (About : parcours K1, cartes K2 au survol/clic, corps
  serif K3 ; FA/pacemaker : cartes K2).
- Décisions en attente inchangées : Palette B (proposition) · point Maneesh « visible
  content » gelé côté CONTENU (K2 est un traitement de surface compatible) · dette
  or-patine (§6/§9) — notamment institutions K1 en or-patine sur sable ≈3,5:1, même
  dette connue.

## 20. Session V2.7 « Lisibilité & finition pro » (2026-07-23)

**Run 100 % LOCAL** (zéro `vercel`, zéro `git push`), branche `bens/polish-v2.5`, UN
commit au-dessus de v2.6 (`f4c54c1`). `bens/polish-v2.2` intouchée. Entrées : quatre
retours Bens après revue localhost de la v2.6 (CTA nav translucide illisible à
l'arrêt · types-tachycardie à encadrer/dé-génériser/alléger · vidéo holter à replier
façon About · finitions About : trait qui déborde, panneau à contraster).

### L1 — CTA nav : blanc opaque au repos (fin du translucide)
**Cause diagnostiquée au CDP** (computed styles, chargement frais, zéro interaction) :
la variante `onHero` de `ctaCls` (Navbar, v2.5.1 J1) posait un OUTLINE translucide —
`background transparent + border craie/45 + texte craie` (backdrop-filter: none, donc
pas un blur : c'était la cascade voulue de J1, illisible sur hero à photo claire). Le
blanc plein n'existait qu'au hover (`bg-craie text-bordeaux`). **Fix à la racine** :
l'état repos sur hero devient `bg-craie text-action border-craie + shadow-btn` —
blanc/craie 100 % opaque dès le chargement (prouvé : `rgb(255,253,249)`, opacity 1,
backdrop none, sur home/FA/About/types × 1024/1280/1440 × palettes A et B). Le hover
devient une variation légère : craie chaude (`craie-soft`) + ombre accrue
(`shadow-btn-hover`), lift -translate-y conservé. **État scrollé INCHANGÉ** (outline
action sur barre givrée, hover rempli action), transition douce. Le CTA du DRAWER
mobile (même langage translucide sur fond encre-nuit) reçoit le même traitement
(`bg-craie text-action`, hover craie-soft) — prouvé au CDP drawer ouvert. AA : action
sur craie 7,0:1 (pal A) · 6,9:1 (pal B).

### L2 — /arythmies/types-tachycardie : encadrée, dé-générisée, allégée
`Stepper.jsx` réécrit (seul usage : cette page) :
- **Frame-premium englobante** : la liste des 7 types vivait NUE sur l'ivoire ; elle
  vit désormais dans UNE carte `frame-premium` (bordure dégradée bordeaux→or, fond
  craie, ombre chaude, coins 20px) — le langage d'encadrement du site.
- **Fin des puces PowerPoint** : le fil vertical + nœuds ronds or pleins (v2.2) sont
  RETIRÉS. Marqueur retenu : **numérotation en manchette** (langage des années K1) —
  le numéro DÉJÀ PRÉSENT dans le titre verbatim (« 1. Bradycardie ») est détaché en
  colonne de marge (display semibold, or-patine, aligné à droite w-8) par un **split
  purement visuel** : deux `<span>` + le nœud espace d'origine re-rendu tel quel →
  textContent strictement identique (prouvé par diff). Intitulé display marine à
  côté ; hairlines `or/25` entre rangées ; chevron or à droite. Pistes écartées :
  losange or (déjà utilisé par les puces sous-types LabeledProse → confusion) ·
  hairline seule (perd la séquence).
- **Révélation K2** : au repos TITRE SEUL ; extrait clampé 2 lignes au survol
  (pointeur fin, `.st-row:hover`) ou au focus clavier (`:focus-within`) ; clic =
  texte complet épinglé (aria-expanded) ; tactile = premier tap OUVRE (aucun
  double-tap) ; reduced-motion instantané. Mêmes replis `.rv-peek`/`.rv-panel` que
  les cartes — règles `.st-row` ajoutées dans globals.css (sans le fond hover des
  cartes : les rangées vivent dans une carte commune).
- **Photo ECG : RETIRÉE de cette page (choix documenté)** — l'asset IA
  `/ia/types-arythmie.jpg` (bande ECG posée sur du bois) est décoratif, pas du
  contenu cliente ; sa tonalité bois sort de la palette et il « faisait tache » en
  tête de colonne (retour Bens). Le fichier reste dans `public/ia` (usage éditorial
  futur possible). La page passe en composition prose + sommaire en rail droit
  (langage holter). **⚠️ Preuve verbatim préservée** : l'ancienne colonne visuelle
  plaçait le Sommaire AVANT le contenu dans le DOM → nouveau `PAGE_RAIL_FIRST`
  (Simple.jsx) : le SectionNav reste PREMIER dans le DOM et s'affiche à droite via
  `lg:order-2` (chrome pur, textContent d'ordre identique). Sticky : sur l'ITEM de
  grid + `lg:items-start` (pattern §7 — le sticky interne de SectionNav ne colle pas,
  l'item non étiré colle ; prouvé 112px constant avec rangées ouvertes ; même
  comportement qu'avant sur cette page — le rail holter/FA, hérité, est hors lot).

### L3 — /arythmies/holter-implantable : bloc vidéo replié façon About
La DESCRIPTION (« En vidéo : la Dr Amraoui explique… ») passe en révélation façon
carte-portrait About : repliée au repos (`.vd-peek` grid-rows 0fr + inner opacity 0 /
translateY 6px), elle SORT EN FONDU (~340 ms) au survol du bloc titre (pointeur fin)
ou au focus clavier ; le titre devient un bouton (chevron or) qui ÉPINGLE au clic
(aria-expanded) ; tactile : premier tap ouvre (K2 §19) ; reduced-motion instantané.
Restent visibles : carte vidéo, eyebrow « En vidéo », titre, ligne programme. La `<p>`
reste dans le DOM À SA PLACE (entre titre et ligne programme — ordre verbatim intact).
État React `vidOpen` dans Simple.jsx ; classes `.vd-*` dans globals.css.

### L4 — About : finitions pro
1. **Trait bordeaux : cause + fix.** Le filet `inset-x-0 top-0 h-[3px] rounded-t-xl2`
   (v2.2 F3) était posé au bord du padding-box, SOUS la bordure du frame : avec 3px de
   haut, son `border-radius: 20px 20px 0 0` est écrasé par la règle CSS de
   proportionnalité (rayon plafonné ≈3px) → extrémités quasi carrées qui débordaient
   de la courbe des coins 20px du panneau (mesuré : left:1/right:1 du bord, visible
   surtout à gauche côté bordeaux plein ; à droite il chevauchait la retombée du coin).
   Un filet pleine largeur ne PEUT PAS s'inscrire dans ces coins à cette hauteur →
   **SUPPRIMÉ** (option prévue par la demande) : la bordure dégradée bordeaux→or du
   frame-premium porte seule le signal de tête, en épousant les coins par
   construction. Vérifié 1024/1280/1440/1728 + 390, palettes A et B.
2. **Contraste du panneau.** `--c-panel` passait inaperçu (#FAF6EF ≈ ivoire de section
   #FAF4E9). Nouveau : **#F6EEE0** (246 238 224), un cran plus CHAUD/dense que
   l'ivoire — les fiches craie et le portrait se détachent enfin. Bordure renforcée
   (`frame-premium--strong`, alphas .55/.8 au lieu de .38/.58) + ombre chaude plus
   présente (`shadow-warm-lift`). Sobre : aucun nouveau wrapper, palettes A/B via
   canaux (famille or et fonds inchangés en B).

### Vérifications V2.7 (toutes vertes, 2026-07-23, build final + dev)
- **Verbatim : dumps textContent 17 routes (390) avant/après → diff VIDE partout**
  (types re-prouvé après le déplacement du sommaire : 11 439 = 11 439).
- **Gelés byte-identiques** (App.jsx/site.js/content.js/Seo.jsx/vercel.json — git
  diff vide). Aucune commande vercel/push.
- **Smoke 51/51** (17 routes × 390/768/1440, build final) : 0 erreur console, tout
  replié au load. **Overflow** : scrollWidth=390 sur les 17 routes.
- **L1 prouvé CDP** : repos frais (zéro interaction) = bg rgb(255,253,249) opaque,
  texte action, backdrop none — home/FA/About/types × 1024/1280/1440 × palettes A/B ;
  hover = craie-soft ; scrollé = outline action inchangé ; drawer = blanc opaque.
- **L2/L3 CDP événements réels (verify-v27.mjs)** : 21 checks verts (repos masqué ·
  hover teaser clampé aria inchangé · départ souris replie · focus clavier révèle ·
  clic ouvre complet/épingle · autres rangées intactes · tactile émulé 1er tap ouvre ·
  drawer blanc) + 4 checks reduced-motion (transitions 1e-05s, révélation
  instantanée). **Régression K2/K3 v2.6 (k2-verify.mjs)** : 36 checks verts (About/
  pacemaker/FA cards + fontes) sur le build final.
- **Sticky sommaire types** : 112px constant au scroll avec rangées ouvertes.
- **Captures `_captures-v27/`** (non suivi) : avant/ et apres/ — l1 (repos/hover/
  scrollé × pages × palettes × largeurs), l2, l3, l4 (panneau + coins gauche/droit ×
  4 largeurs + 390).
- Serveur dev Bens (5173, PID 19224) laissé en vie — tailwind.config.js non touché,
  HMR suffit. Preview 5180 relancé sur le build v2.7.

### Fichiers V2.7
Modifiés (6, styles/chrome uniquement) : `Navbar.jsx` (ctaCls repos blanc opaque),
`MobileDrawer.jsx` (CTA drawer idem), `Stepper.jsx` (réécrit — carte frame-premium,
manchettes, K2), `Simple.jsx` (PAGE_RAIL_FIRST + bloc vidéo vd-card + useState),
`About.jsx` (trait retiré, panneau strong/warm-lift), `globals.css` (--c-panel,
règles .st-row/.vd-*) (+ ce doc). Gelés inchangés. Aucun nouveau composant, aucune
dépendance. Validation : `npm run build && npx vite preview --port 5180 --strictPort
--host 127.0.0.1` (ou dev 5173) → home (CTA repos), `/arythmies/types-tachycardie`,
`/arythmies/holter-implantable`, `/dr-sana-amraoui`, puis `?palette=b` / retour
`?palette=a`.

### Restant après V2.7
- Validation Bens sur localhost (les 4 lots).
- Décisions en attente inchangées : Palette B (proposition) · point Maneesh « visible
  content » gelé côté CONTENU · dette or-patine (§6/§9) — les manchettes L2 sont en
  or-patine semibold ≥19px (large text, ≈3,5:1 ≥ 3:1 AA large — dans la dette connue
  mais au-dessus du seuil large) · rail sommaire holter/FA au sticky interne inerte
  (hérité, à traiter si souhaité).

## 21. Session V2.8 « Retours Dr + rebrand CCU » (2026-07-23)

**Run 100 % LOCAL** (zéro `vercel`, zéro `git push`), branche `bens/polish-v2.5`,
**DEUX commits** au-dessus de v2.7 (`1ff999f`) : `content(v2.8)` = `629bd79` puis
`design(v2.8)`. Entrées : **feedback ÉCRIT de la Dr Amraoui du 23/07** (source
d'autorité du lot — gel de contenu PARTIELLEMENT levé, uniquement pour les deltas
M1 a→e) + 2 directives Maneesh (couleurs/polices = cardio-check-up.com ; tracé ECG
remplacé sur tout le site).

### M1 — Contenu Dr (commit `content(v2.8)` 629bd79)
a) **Byline hero home** : le texte cible (« …Cheffe d'unité au département de
   cardiologie et d'arythmie, Hôpital Américain de Paris et CEO Cardio Check-Up »)
   était DÉJÀ en place depuis v2 — delta appliqué = « Hôpital Américain de Paris »
   devient lien EXTERNE (american-hospital.org/trouver-un-medecin/sana-amraoui,
   `target="_blank" rel="noopener noreferrer"`), même langage discret que le lien
   interne /cardio-check-up existant (or-clair semibold, hover souligné — 11,3:1
   sur le hero). Vérifié au CDP (attributs + routes).
b) **Titre harmonisé** « Cheffe d'unité au département de cardiologie et
   d'arythmie » — inventaire COMPLET des occurrences : l'ancienne forme « cheffe
   d'unité de rythmologie » n'existait NULLE PART dans ce worktree ; les formes
   COURTES « cheffe d'unité à l'Hôpital Américain » ont été harmonisées :
   `Seo.jsx` (physicianSchema.description + **ajout d'un champ `jobTitle`**, le
   schéma n'en avait pas), `Footer.jsx` (signature), `content.js` (credentials[0],
   donnée NON consommée par les pages — harmonisée par cohérence), About.jsx
   (meta description), Home.jsx (meta description + bio « je traite les troubles
   du rythme… »), `index.html` (meta description). Déjà conformes (aucun
   changement) : byline home, hero About (answer), chapô carte-portrait About,
   entrée Expériences 2020–Présent.
c) **Diplômes** : + « European certification in cardiac pacing » / EHRA — **2018**,
   inséré entre 2015 et 2021 (habillage v2.6 inchangé : année en manchette,
   intitulé display, institution en caption). Aucun autre diplôme modifié.
d) **Expériences** : + « Fellowship à Londres et MBA à London School of
   Economics » — **2018 – 2020** (format de dates aligné sur les entrées
   existantes, « 2018/2020 » écrit par la Dr), inséré entre « 2020 – Présent » et
   « 2012 – 2016 ». Entrée SANS institution → `Timeline.jsx` rend le caption
   institution conditionnel (aucun span vide).
e) **Blog ablation** : « une technique éprouvée » → « une technique **approuvée** »
   (sa demande porte « aprouvée », coquille corrigée à deux p). Un seul mot.
f) L'accroche « Redonner au cœur son juste rythme. » est RESTÉE en place (swap
   ultérieur v2.8.x après validation cliente).
**Preuve** : dumps textContent 19 routes (17 + article ablation + blog) avant/après
→ diff = EXACTEMENT ces deltas (home : bio harmonisée ; about : 2 ajouts ;
article : 1 mot ; 16 routes : diff VIDE). Diffs conservés en scratchpad de session.

### M2 — ECG signature FA → sinusal (commit `design(v2.8)`)
Verdict Dr : l'ancien tracé « ne représente pas un rythme cardiaque ». Les
primitives `beat`/`fib` en zigzag d'`ECGLine.buildPath` sont RETIRÉES, remplacées
par une morphologie médicale (ondes ARRONDIES en quadratiques, ∑dy=0, jamais de
plat prolongé = pas d'asystolie) :
- **Cycle sinusal** (120 px, R-R constant) : P arrondie (~6 px) → QRS fin (q 7 px,
  R 42 px, s sous la ligne) → ST court → T arrondie → repos court.
- **Segment FA** : AUCUNE onde P ; ondes f = petites bosses quadratiques serrées à
  amplitudes/largeurs inégales (tables fixes déterministes) ; QRS fins et hauts à
  hauteur légèrement variable ; **R-R franchement irréguliers** (74/137/58/116/95 px
  ≈ ratios 0.7/1.3/0.55/1.1/0.9 du moyen) ; petite T arrondie après chaque QRS.
- **`resolved` = LA signature demandée** : moitié gauche FA → moitié droite
  sinusal (lecture avant/après traitement), transition sobre au point médian.
  `RESOLVED_PHASES` → {0, 0.5} ; le dégradé d'`EcgSignature` raconte or voilé
  (FA) → or clair/éclatant (sinusal). Dessin progressif au scroll CONSERVÉ
  (prouvé : dashoffset 2337 → 628 en vue) + reduced-motion statique complet.
- `calm` = cycles sinusaux · `irregular` = FA pure.
**Inventaire « across the website » (exhaustif, zéro survivance)** — tout passe
par `buildPath` + 2 glyphes redessinés :
1. Home hero byline (`resolved`) ; 2. Home #approche : texture `calm` + `resolved`
loop ; 3. Home bande traitements : `EcgSignature` (resolved, scroll) — la LÉGENDE
sous le titre (« part d'un rythme normal, traverse la fibrillation… », copie
DESIGN équipe décrivant l'ancien décor 3 phases) devenait factuellement FAUSSE →
alignée : « Le tracé ci-dessus part d'une fibrillation, puis retrouve son ordre :
l'image même de ce que permet une prise en charge bien menée. » (SEUL texte modifié
hors deltas Dr — chrome descriptif du décor, à signaler à la relecture) ;
4. `EcgRail` (ablation/palpitations/prevention/légal/404) : `calm` + `resolved` ;
5. `PageHero` toutes pages internes (variant par page : calm/irregular/resolved) ;
6. Footer : `calm` — sa couleur SARCELLE #2E8A8F (hors palette) passe à la famille
or (`--c-ecg-footer` → canaux or, toutes palettes) ; 7. About filigrane panneau :
`calm` or ; 8. Décor defibrillateur (`PAGE_DECOR` ecg) : `irregular` ;
9. `PulseMarker` (puces listes Simple/Ablation) : zigzag → micro-QRS crédible ;
10. Logo nav (`LogoMark`) : zigzag → micro-QRS. Aucun remplacement par filet
neutre nécessaire : chaque occurrence décline la nouvelle signature.

### M3 — Rebrand CCU (même commit)
**Relevé d'identité sur le site LIVE cardio-check-up.com** (curl HTML +
`/assets/index-B1adhE96.css` + rendu headless computed, 23/07/2026, consigné AVANT
application ; relevé complet : scratchpad `ccu/releve-computed.json` + capture) :
- **Polices** : display **Cormorant Garamond** (h1 72px/600, h2 48px/600 ; poids
  hébergés 400i/400/500/600/700, woff2 AUTO-HÉBERGÉS) · corps **Inter** (300–700) ·
  variables `--font-display`/`--font-sans`.
- **Couleurs** (`--color-*`) : burgundy **#7B1C42** / burgundy-deep **#5C1030**
  (= NOS bordeaux, IDENTIQUES — la palette A venait déjà de là) · gold **#C9A96E**
  (= notre or) · gold-deep **#7A5D28** · cream **#F5F0E8** (body) · cream-soft
  **#EFE7D8** · offwhite **#FAF7F2** · ink **#2C1810** (texte, brun chaud) · muted
  **#6C6458** · **signal #C0392B / signal-deep #A93226** = le CTA rouge « Prendre
  rendez-vous » (rounded-full, Inter 600, hover assombrit).
**Application** :
1. **Palette `ccu` = DÉFAUT** — bloc `html[data-palette='ccu']` dans globals.css
   (canaux surchargés : action rouge signal, fonds cream/offwhite, ink/muted
   chauds, or-patine → gold-deep) ; script index.html : défaut `ccu`,
   **`?palette=a` (bordeaux v2.5) et `?palette=b` (forêt) INTACTS et commutables**
   (vérifié au CDP : bascule + persistance + retour).
2. **Typo** : `font-display` → Cormorant Garamond (tailwind + .exergue
   globals.css) ; Google Fonts `ital,wght@0,400;0,500;0,600;1,400` + Inter
   400–700 (poids réellement utilisés uniquement ; CCU auto-héberge, nous restons
   sur Google Fonts — mêmes familles/poids, différence documentée). **h1–h3 passent
   en graisse 600 par défaut** (la graisse des titres CCU ; Cormorant 400 serait
   spectrale). **Compensation optique** (hauteur d'x Cormorant < Source Serif 4) :
   années Timeline 13→15px, intitulés 15→17px, corps serif About 18→19px, chapô
   carte-portrait 15→17px.
3. **Dérivés** : CTA/action → rouge signal partout (token unique v2.5) ; hovers
   → signal-deep (CCU assombrit, remplace l'éclaircissement v2.5) ; frame-premium,
   ECG, focus rings, ::selection → inchangés car déjà en canaux bordeaux/or =
   les canaux CCU. Chasse hex : zéro couleur en dur restante (seuls des masques
   alpha #000). Bandes sombres/heros : restent la déclinaison bordeaux-noir de
   burgundy-deep (CCU n'a pas d'équivalent sombre — choix documenté).
4. **AA (calculés, 18 paires — TOUTES ≥ 4,5:1)** : blanc/action 5,4 · hover 6,6 ·
   action sur craie 5,1 / sur cream 4,8 · ink titres/cream 14,9 · corps/craie 15,8 ·
   muted/cream 5,1 · **or-patine (gold-deep)/cream 5,4 · /sable 5,0 · /panel 4,9 —
   la DETTE OR-PATINE HISTORIQUE (§6, ≈3,9:1) est SOLDÉE en palette ccu** ·
   liens byline or-clair/hero 11,3 · aucun token CCU n'a dû être corrigé.

### Vérifications V2.8 (toutes vertes, build final)
- **Dumps 19 routes** : avant→après = deltas M1 exacts + légende ECG home (M2),
  RIEN d'autre. **Gelés stricts byte-identiques** (checksums avant/après App.jsx,
  site.js, vercel.json) ; content.js/Seo.jsx modifiés UNIQUEMENT au commit
  content(v2.8), diffs archivés. Aucune commande vercel/push.
- **Smoke 57/57** (19 routes × 390/768/1440) : 0 erreur console, 0 overflow
  (scrollWidth = largeur).
- **CDP** : EcgSignature dessin au scroll (2337→628) + statique reduced-motion ·
  K2 tap mobile (repos replié h=0, 1er tap ouvre complet, clamp levé) · palettes
  ccu/a/b (bascule + persistance) · liens byline (externe _blank
  noopener+noreferrer, interne /cardio-check-up).
- **Captures `_captures-v28/`** (non suivi) : home hero 1440+390 (byline liée +
  nouvel ECG + CTA rouge), bande signature 1440, About parcours 1440+390 (2 ajouts
  visibles, chronologie et mention jury OK), article ablation 1440+390 (le mot),
  FA hero, types, cardio-check-up 390.

### Fichiers V2.8
Commit content(v2.8) `629bd79` (7) : index.html, Footer.jsx, Seo.jsx, Timeline.jsx
(caption conditionnel), content.js, About.jsx, Home.jsx.
Commit design(v2.8) (11) : index.html (palette défaut + fonts), tailwind.config.js
(font-display), globals.css (palette ccu + ecg-footer or + h1-h3 600 + exergue),
ECGLine.jsx (réécrit — morphologie médicale), EcgSignature.jsx (dégradé 2 phases),
PulseMarker.jsx (micro-QRS), Navbar.jsx (logo micro-QRS), Timeline.jsx,
RevealList.jsx, PortraitCard.jsx (compensations Cormorant), Home.jsx (légende ECG
+ commentaire) (+ ce doc). Aucun nouveau composant, aucune dépendance.

### Restant après V2.8
- Review Bens sur localhost puis PREVIEW faite par Bens (jamais par l'agent).
- **Signaler à la relecture** : la légende ECG home reformulée (seul texte hors
  deltas Dr — chrome design descriptif, cf. M2.3) · le champ `jobTitle` ajouté au
  JSON-LD · l'entrée expérience 2018–2020 laissée sans caption institution (phrase
  Dr verbatim entière en intitulé).
- Accroche home : swap en attente de la validation cliente (v2.8.x).
- Décisions §9 inchangées · point Maneesh « visible content » toujours gelé côté
  contenu · dette or-patine : soldée en palette ccu (défaut), subsiste telle quelle
  en palettes a/b (comparaison interne uniquement).
