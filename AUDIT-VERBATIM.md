# AUDIT-VERBATIM — Site Dr Sana Amraoui

**Objet** : vérification que le site affiche MOT POUR MOT le contenu médical de la cliente.
**Source de vérité** : `NOTION-FEEDBACK-CLIENTE.md` (626 lignes, blocs 1 à 13).
**Périmètre** : `src/App.jsx`, `src/pages/{Home,About,Faq,FibrillationAtriale,Ablation}.jsx`, `src/data/site.js` + vérif transverse `src/data/content.js` (data affichée sur les pages auditées).
**Nature** : audit en lecture seule. **Aucun fichier modifié hormis la création de ce rapport. Aucune correction appliquée.**
**Date** : 2026-07-21.

> ⚠️ Ce rapport ne tranche pas les points de fond : il liste. Les décisions (C/D/E/F + ambigus) sont regroupées à la fin.

---

## 1. Tableau récapitulatif

| Page (route / fichier) | Blocs source | Verdict |
|---|---|---|
| Accueil — `Home.jsx` | Bloc 1 (A hero, B « Qu'est-ce que la rythmologie ? ») | **OK verbatim** — ajout « et CEO Cardio Check-Up » demandé par la cliente (checkpoint ✓), casse normalisée |
| À propos — `About.jsx` | Bloc 11 | **OK verbatim** — hero = « cheffe d'unité de rythmologie » ✓, bio garde l'ancienne formulation ✓ ; **ambigu** : « mention félicitations » consolidée |
| `/arythmies/palpitations` — `App.jsx` | Bloc 2 | **OK verbatim** (biffage « restent toutefois » bien appliqué) |
| `/arythmies/types-tachycardie` — `App.jsx` | Bloc 3 (7 types) | **OK verbatim** + **B** (« : » retiré du H1 ; italique→gras des intitulés ; « Cause: »→« Cause : » WPW) |
| `/arythmies/holter-implantable` — `App.jsx` | Bloc 5 | **C mineur** (casse H1 « implantable ») sinon verbatim |
| `/traitements/ablation-catheter` — `Ablation.jsx` | Bloc 6 | **OK verbatim** + **B** (jointures) + **C** (ajout « par le Dr Amraoui », validation cliente) |
| `/traitements/pacemaker` — `App.jsx` | Bloc 7 | **OK verbatim** |
| `/traitements/defibrillateur` — `App.jsx` | Bloc 8 | **OK verbatim** ; **E-décision** (« assistant IA » hors source) |
| `/prevention` — `App.jsx` | Bloc 13 | **OK verbatim** — 1re phrase en hero, non répétée dans le corps ✓ |
| `/montres-connectees-telesuivi` — `App.jsx` | Bloc 9 | **OK verbatim** + **B** (jointures) ; **D** : 9,6 / 2,3 / 57 % **absents** ✓ |
| FAQ — `Faq.jsx` | Bloc 12 | **OK verbatim** — 6 sections / 20 Q-R ✓ |
| Fibrillation atriale — `FibrillationAtriale.jsx` | Bloc 4 | **OK verbatim** + **B** (jointures) ; cartes stats → voir **D** |
| Navigation — `site.js` | nav Prévention + FAQ | Prévention **OK** ; **FAQ absente du menu principal** (E-décision) |

**Points de contrôle nommés — tous confirmés :**

| Checkpoint | État |
|---|---|
| Faute « differents » (sans accent) conservée dans le H1 des types | ✅ `App.jsx:78` — graphie intacte |
| About hero = « cheffe d'unité de rythmologie » | ✅ `About.jsx:35` |
| About bio garde l'ancienne formulation (« au département de cardiologie et d'arythmie ») | ✅ `About.jsx:51` — conforme à la source (l.489), écart connu confirmé |
| Home : « Qu'est-ce que la rythmologie ? » présent | ✅ `Home.jsx:165` |
| Home : « L'électricien du cœur » absent | ✅ absent du rendu (survit en data morte, voir F) |
| Home : « et CEO Cardio Check-Up » présent avec lien | ✅ `Home.jsx:107` (lien `/cardio-check-up`) |
| Montres : titre avec « télésuivi » | ✅ `App.jsx:244` |
| Ablation : « par le Dr Amraoui » dans le hero | ✅ `Ablation.jsx:31` (voir C) |
| FAQ : 6 sections / ~20 Q-R identiques | ✅ 6 sections / **20** Q-R |
| DAI : question « assistant IA » exclue | ✅ absente (voir E — hors source) |
| /prevention : 1re phrase en hero, non répétée | ✅ `App.jsx:228` (hero) ; corps démarre au §2 |
| 9,6 % / 2,3 % / 57 % (stats inventées) supprimées partout | ✅ **0 occurrence** (src, meta, data) |

**Contradictions connues — confirmées telles quelles (non corrigées) :**

| Contradiction | État constaté |
|---|---|
| « plus d'un million » vs « 750 000+ » | ✅ les deux présents : `FibrillationAtriale.jsx:61` (corps cliente) vs `Home.jsx:44` + `content.js:62` (cartes stats) |
| « près de 230 000 » vs « 110–230 000 » | ✅ les deux présents : `FibrillationAtriale.jsx:61` vs `content.js:65` |
| « 8 sur 10 après 65 ans » | ✅ présent, verbatim `Home.jsx:173` |
| « 60 % vs 50 % » asymptomatiques | ⚠️ **« 60 % » n'existe nulle part.** Seuls « 50 %/moitié » (arythmie générale) et « un tiers / un patient sur trois » (FA) apparaissent. Voir D-note. |

---

## 2. Détail par page

### Accueil — `Home.jsx` (Bloc 1)

**Contenu cliente (verbatim) — IDENTIQUE :**
- Bloc B, §1 « La rythmologie est la branche de la cardiologie… » — SOURCE l.29 = SITE `Home.jsx:167` → **A. IDENTIQUE** (gras `diagnostique`/`thérapeutique` conservés).
- Bloc B, §2 « Le Dr Amraoui est rythmologue interventionnelle… » — SOURCE l.31 = SITE `Home.jsx:170` → **A. IDENTIQUE**.
- Bloc B, §3 « Le saviez-vous ? Une personne sur quatre… 8 personnes sur 10 après 65 ans… un patient sur trois… » — SOURCE l.33 = SITE `Home.jsx:173` → **A. IDENTIQUE**.
- Titre section « Qu'est-ce que la rythmologie ? » — SOURCE l.27 = SITE `Home.jsx:165` → **A. IDENTIQUE**.

**Hero sous-titre (Bloc 1-A) — ajout autorisé par la cliente :**
- SOURCE l.15 : « Dr Sana Amraoui · Cardiologue rythmologue · Cheffe d'unité, Hôpital Américain de Paris. »
- SOURCE l.17 (consigne cliente) : « il faudrait rajouter **et CEO cardio check-up** (avec maybe lien cardio check-up) ».
- SITE `Home.jsx:107` : « Dr Sana Amraoui · Cardiologue rythmologue · Cheffe d'unité, Hôpital Américain de Paris **et CEO Cardio Check-Up**. » (lien sur « Cardio Check-Up »).
- **Verdict** : addition **explicitement demandée** par la cliente → autorisée (checkpoint validé). Point retiré après « Paris » et casse « cardio check-up » → « **C**ardio **C**heck-**U**p » (normalisation au nom de marque du site). Signalé pour mémoire, non bloquant.

**Chrome design (hors verbatim)** : « L'électricité du cœur. Maîtrisée. » (`Home.jsx:15`) est un slogan d'agence — **à ne pas confondre** avec la phrase barrée « L'électricien du cœur ». Bandeau « 750 000+ » (l.44) = stat d'agence (contradiction connue, voir D). Bio splittée, blog, autorité, CTA = rédaction agence, hors périmètre verbatim.

---

### À propos — `About.jsx` (Bloc 11)

- Hero titre « Une experte du rythme cardiaque, formée à Bordeaux, Londres, New York et à la LSE » — SOURCE l.479 = SITE `About.jsx:34` → **A. IDENTIQUE**.
- Hero réponse « …cheffe d'unité **de rythmologie** à l'Hôpital Américain de Paris. Elle est aussi fondatrice et CEO de Cardio Check-Up. » — SOURCE l.483 (**version non barrée**) = SITE `About.jsx:35` → **A. IDENTIQUE**. La version barrée (l.481, « du département de cardiologie et d'arythmie ») n'est **pas** reprise ici → correct.
- Bio 5 paragraphes — SOURCE l.489/491/493/495/497 = SITE `About.jsx:51/54/57/60/63` → **A. IDENTIQUE** (les 5).
  - Écart connu confirmé : le §1 de la bio conserve « cheffe d'unité **au département de cardiologie et d'arythmie** » (l.489) — c'est la source elle-même ; le site est fidèle. Incohérence interne hero(nouveau)/bio(ancien) **assumée**, non corrigée.
- Diplômes (6) et Expériences (5) — SOURCE l.501-511 / l.517-525 = SITE `About.jsx:15-22 / 7-13` → intitulés, années, institutions **IDENTIQUES**.
- Phrase « Tous ses diplômes ont été obtenus avec la mention félicitations du jury. » — SOURCE l.513 = SITE `About.jsx:72` → **A. IDENTIQUE**.

**Ambigu (à arbitrer)** : la source répète « mention félicitations du jury » sur 4 diplômes individuels (l.501-503) **et** dans la phrase globale (l.513). Le site retire la mention par-diplôme et ne garde que la phrase globale (verbatim). → **Aucune information perdue**, mais techniquement une « coupure » par-item. Classé **ambigu** (info préservée par la phrase globale que la source fournit elle-même).

---

### `/arythmies/palpitations` — `App.jsx` (Bloc 2)

- « Symptômes » — SOURCE l.39 (biffage `~~restent toutefois~~`) → final « Plus de la moitié des arythmies **peuvent être silencieuses**… » = SITE `App.jsx:65` → **A. IDENTIQUE** (biffage correctement appliqué).
- « Diagnostic » §1 — SOURCE l.47 = SITE `App.jsx:66` → **A. IDENTIQUE**.
- « Certaines montres connectées… » — SOURCE l.49 = SITE `App.jsx:67` → **A. IDENTIQUE**.
- Titre « Quels sont les traitements médicamenteux… ? » + intro — SOURCE l.55/57 = SITE `App.jsx:68` → **A. IDENTIQUE**.
- « Les traitements anticoagulants… » — SOURCE l.59 = SITE `App.jsx:69` → **A. IDENTIQUE**.
- « Les traitements anti-arythmiques… » — SOURCE l.61 = SITE `App.jsx:70` → **A. IDENTIQUE**.

**Note (hors C)** : le `answer` du hero (`App.jsx:63`, « …Plus de 50 % des épisodes sont asymptomatiques. ») est un chapô d'agence (lead SEO), pas une phrase du bloc 2. Cohérent avec « plus de la moitié » de la cliente. Optimisation `answer`/meta autorisée (cf. CLAUDE.md §4).

---

### `/arythmies/types-tachycardie` — `App.jsx` (Bloc 3)

- H1 « Les differents types d'arythmie » — SOURCE l.73 « Les differents types d'arythmie**:** » = SITE `App.jsx:78` (**sans** « : ») → **B. écart assumé n°3** (« : » final retiré). Faute « differents » (sans accent) **conservée** ✓.
- `answer` « Les arythmies se classent selon leur origine… » — SOURCE l.75 = SITE `App.jsx:79` → **A. IDENTIQUE**.
- **7 types (35 segments), `App.jsx:81-115`** — comparés un à un aux SOURCE l.79-161 → **A. IDENTIQUE** intégralement, y compris :
  - « à 180 battements par **minutes** » (Bouveret, faute conservée) — SOURCE l.127 = SITE `App.jsx:101` ✓ non corrigé.
  - « un patient sur trois atteint de fibrillation atriale ne ressent aucun symptôme » — SOURCE l.137 = SITE `App.jsx:105` ✓.
- WPW « **Cause :** » — SOURCE l.119 « Cause: » (sans espace) = SITE `App.jsx:98` « Cause : » → **B. écart assumé n°1**.

**B transverse (formatage)** : les intitulés `*Définition :* / *Symptômes :* / *Cause :* / *Traitement :*` (italique en source) sont rendus en **gras** sur le site. Changement de style de police, **pas** de changement de caractères/mots/ponctuation → hors du périmètre « au caractère près ». Signalé une fois.

**Méta non publiés (correct)** : « et si possible encadrer avec de belles couleurs… palette couleur ? » (l.77) et « je pense q'uil faut rajouter un ECG pour chaque paragraphe. » (l.163) → **absents du site** ✓.

---

### `/arythmies/holter-implantable` — `App.jsx` (Bloc 5)

- **H1 « Le Holter implantable »** (`App.jsx:121`) vs SOURCE l.233 titre de chapitre « Le Holter **I**mplantable » → **C. écart de casse** (« Implantable » → « implantable »). Un seul caractère ; graphie minuscule grammaticalement correcte, mais **≠ des 4 écarts B assumés** → classé **C mineur**. Les sous-titres, eux, conservent « Holter **I**mplantable » (`App.jsx:124`, `App.jsx:135`) ✓.
- `answer` — SOURCE l.237 (1re phrase du corps, minuscule) = SITE `App.jsx:122` → **A. IDENTIQUE**.
- 14 blocs (`App.jsx:124-137`) vs SOURCE l.237-269 → **A. IDENTIQUE** intégralement, dont les 6 indications à puces (l.245-255) et le lien YouTube « vous pouvez consulter cette vidéo » (l.261 = `App.jsx:134`, URL `c28UM-JdyQc` conservée).

---

### `/traitements/ablation-catheter` — `Ablation.jsx` (Bloc 6)

- Hero titre — SOURCE l.275 = SITE `Ablation.jsx:30` → **A. IDENTIQUE**.
- **Hero `answer`** — SOURCE l.277 = SITE `Ablation.jsx:31` **+ « , par le Dr Amraoui »** ajouté en fin.
  - **C. AJOUT** (`Ablation.jsx:31`). NB : ajout **demandé par la cliente elle-même** (l.279 : « j'aime beaucoup on va juste rajouter par le Dr Amraoui »). À lister en C **pour mémoire** — part en validation cliente, comme prévu.
- Corps clinique (`Ablation.jsx:38-50`) vs SOURCE l.289-321 → **A. IDENTIQUE** :
  - intro (l.289), Historique 3 § (l.295/297/299), les 3 énergies (l.307/311/317), § Dr Amraoui (l.319), lien SFC (l.321, URL conservée).
- **B. jointures** (`Ablation.jsx:46/47/48`) : intitulés `#### La cryoablation / L'ablation par radiofréquence / L'électroporation : la technologie de référence` (titres H4 en source) → rendus en tête de paragraphe, gras **+ point** → **écarts assumés n°2 et n°4**.
- InlineCTA « Discuter d'une ablation » / « Évaluation de votre arythmie et de la meilleure stratégie thérapeutique » — SOURCE l.281-283 = SITE `Ablation.jsx:142` → **A. IDENTIQUE**. Méta « avec la case rdv : j'aime beaucoup bravo. » (l.285) **non publié** ✓.

**Chrome design (hors verbatim)** : blocs « Neutraliser le court-circuit… » (l.59-70), carte « Cartographie 3D », section photo, cartes « Les 3 énergies » (`content.js` `energies`) = rédaction agence. La ligne agence l.63-64 dit « développées **au CHU de Bordeaux** dès 1992 » (la cliente écrit « **en France** dès 1992 », l.295) — élaboration agence, pas une altération du texte cliente.

---

### `/traitements/pacemaker` — `App.jsx` (Bloc 7)

- Titre (l.327) = `App.jsx:162` ; `answer` (l.329) = `App.jsx:163` → **A. IDENTIQUE**.
- 18 blocs (`App.jsx:165-182`) vs SOURCE l.335-379 → **A. IDENTIQUE** intégralement, chiffres cliente conservés : « entre 60 000 et 70 000 », « environ 700 000 patients », « dépassant 1 000 implantations par million », « cinq principales marques », les 6 sous-sections « Vie quotidienne ».

---

### `/traitements/defibrillateur` — `App.jsx` (Bloc 8)

- Titre (l.383) = `App.jsx:188` ; `answer` (l.385) = `App.jsx:189` → **A. IDENTIQUE**.
- 17 blocs (`App.jsx:191-207`) vs SOURCE l.391-433 → **A. IDENTIQUE** intégralement (« fraction d'éjection… inférieure ou égale à 35 % », « environ 80 000 » porteurs, 5 sous-sections « Vie quotidienne »).
- Méta « Voulez-vous que je vous prépare également une page… flutter atrial… ? » (l.435) **non publié** ✓.
- **E-décision** : la question « **assistant IA** » — **introuvable dans `NOTION-FEEDBACK-CLIENTE.md`** (0 occurrence de « assistant »). Ne peut donc être vérifiée contre cette source ; exclusion volontaire **notée comme décision** (source ailleurs, cf. brief).

---

### `/prevention` — `App.jsx` (Bloc 13)

- Titre « Prévention en rythmologie » (l.605) = `App.jsx:227` → **A. IDENTIQUE**.
- **`answer` = 1re phrase (l.609) verbatim**, `App.jsx:228` → **A. IDENTIQUE**. **Non répétée dans le corps** ✓ (le corps démarre au §2 « Le contrôle de l'hypertension artérielle… »).
- 7 blocs (`App.jsx:230-236`) vs SOURCE l.611-625 → **A. IDENTIQUE** (contrôle des facteurs de risque §2-4, section « L'intelligence artificielle » + 3 §, incl. « pionnière dans l'utilisation de l'intelligence artificielle en santé cardiovasculaire »).

---

### `/montres-connectees-telesuivi` — `App.jsx` (Bloc 9)

- Titre (l.445, avec « télésuivi ») = `App.jsx:244` ; `answer` (1re phrase l.449) = `App.jsx:245` → **A. IDENTIQUE**.
- 6 blocs (`App.jsx:247-252`) vs SOURCE l.449-473 → **A. IDENTIQUE** (dont « un adulte sur quatre à partir de 40 ans », cas clinique « à 190 battements par minute »).
- **B. jointures** (`App.jsx:249/250`) : « **Chez les patients asymptomatiques** » / « **…symptomatiques** » (intertitres gras en source l.459/463) → fondus en tête de paragraphe, gras **+ point** → **écarts assumés n°2/n°4**.
- **D ✅** : les stats inventées « 9,6 % » / « 2,3 % » / « 57 % » (signalées dans CLAUDE.md §6-D) → **0 occurrence** sur cette page et partout ailleurs. Suppression d'hier confirmée tenue.

---

### FAQ — `Faq.jsx` (Bloc 12)

- **Structure : 6 sections / 20 Q-R** — identique à la source (l.531-601) :
  Troubles du rythme (5) · Diagnostic (2) · Rythmologie interventionnelle (4) · Pacemaker (5) · DAI (3) · Suivi (1).
- Les **20 questions et 20 réponses** comparées une à une (`Faq.jsx:10-54` vs SOURCE l.533-601) → **A. IDENTIQUE** intégralement. Libellés des 6 catégories = titres `###` source → **A. IDENTIQUE**.
- **Note (hors C)** : le titre-maître « FAQ – Rythmologie » (l.529) n'est pas repris ; le H1 de page « Le cœur a ses raisons… que nous vous expliquons ici » (`Faq.jsx:79`) est un titre d'agence (chrome), au-dessus du contenu Q-R verbatim. Optimisation Hn/titres autorisée.

---

### Fibrillation atriale — `FibrillationAtriale.jsx` (Bloc 4)

- Hero titre — SOURCE l.165 « …pour mieux la traiter **ok** » = SITE `FibrillationAtriale.jsx:49` (« ok » méta retiré) → **A. IDENTIQUE**.
- Hero `answer` — SOURCE l.167 (« …ses complications. **ok** ») = SITE `:50` (« ok » retiré) → **A. IDENTIQUE**.
- Corps clinique (`:57-89`) vs SOURCE l.177-227 → **A. IDENTIQUE** intégralement :
  Définition, Épidémiologie (« 45 millions… plus d'un million… près de 230 000 »), Physiopathologie (« la FA engendre la FA »), Symptômes (« près d'un tiers »), Formes cliniques (3), Facteurs favorisants, Risques (« multiplie par 4,8 »), Diagnostic, Prise en charge (4 sous-blocs).
- **B. jointures** (`:85/86/87/88`) : « Traitement médicamenteux / Cardioversion électrique / Ablation par cathéter : le traitement de référence / L'électroporation 3D : le traitement phare de la FA » (intertitres gras en source, l.215-225) → fondus en tête de paragraphe, gras **+ point** → **écarts assumés n°2/n°4**.

**Cartes stats (`:99`, data `content.js` `stats`) → voir section D ci-dessous.** Reste de la page (mécanisme, 3 formes, options thérapeutiques, CTA) = chrome agence.

---

### Navigation — `site.js`

- **Prévention** : entrée ajoutée `site.js:66` (`{ label: 'Prévention', href: '/prevention' }`) → **OK** (unique ligne ajoutée au diff).
- **FAQ** : **aucune entrée FAQ** dans `nav` (`site.js:46-71`) ni dans le footer. La page `/faq` existe (route `App.jsx:256`) et n'est liée que depuis Home (« Les questions fréquentes », `Home.jsx:175`). → **E-décision** (placement nav), voir §3.
- Rappel `site.js` : `phones` contient **deux** numéros (`07 55 50 52 58`, `07 61 83 99 92`) ; seul le 1er est affiché (`Home.jsx:374`) et présent dans la source (bloc 9, l.441). Le 2e n'est dans aucune page auditée ni dans la source — point pré-existant déjà noté (CLAUDE.md §8), hors périmètre verbatim.

---

## 3. Décision requise (C / D / E / F + ambigus)

### C — Écarts non autorisés
| # | Fichier:ligne | Écart | Contexte |
|---|---|---|---|
| C1 | `Ablation.jsx:31` | Ajout « , par le Dr Amraoui » au hero | **Demandé par la cliente** (source l.279). Pour mémoire → **validation cliente** attendue. |
| C2 | `App.jsx:121` | Casse H1 : « Le Holter **implantable** » vs source « Le Holter **Implantable** » (l.233) | 1 caractère. Non listé dans les 4 B assumés → C par la règle stricte. Trivial ; sous-titres conservent la majuscule. |

*(Rappel hors tableau : l'ajout « et CEO Cardio Check-Up » sur Home — également demandé par la cliente (l.17) — est traité comme addition autorisée + normalisation de casse, non bloquant.)*

### D — Chiffre / stat absent de sa source
| # | Chiffre | Fichier:ligne (affichage / data) | Statut |
|---|---|---|---|
| D0 | **9,6 % / 2,3 % / 57 %** | — | ✅ **0 occurrence** partout. Suppression confirmée. Rien à faire. |
| D1 | « 750 000+ » | `Home.jsx:44` + `content.js:62` (carte stat `FibrillationAtriale.jsx:99`) | Absent de la source (cliente : « plus d'un million »). **Contradiction connue → laisser en l'état** (attendu). |
| D2 | « 110–230 000 » | `content.js:65` (carte stat `FibrillationAtriale.jsx:99`) | Source cliente : « près de 230 000 ». **Contradiction connue → laisser en l'état** (attendu). |
| D3 | « > 10 % (prévalence après 80 ans) » | `content.js:64` (carte stat `FibrillationAtriale.jsx:99`) | **NON présent dans la source cliente** et **NON listé** parmi les contradictions attendues. La cliente donne « 8 personnes sur 10 après 65 ans » (autre chiffre). → **à sourcer ou remplacer** (règle « never invent data »). |
| — | « ×4,8 » | `FibrillationAtriale.jsx:79/42`, `content.js:63` | ✅ **Sourcé** cliente (« multiplie par 4,8 », l.207). Conforme. |

**D-note (« 60 % vs 50 % »)** : « 60 % » **n'existe nulle part** sur le site. Le taux d'asymptomatiques apparaît comme « Plus de 50 % / plus de la moitié » (arythmie générale : `App.jsx:46/63/65`, verbatim cliente en l.65) et « un tiers / un patient sur trois » (FA : `FibrillationAtriale.jsx:67`, `Home.jsx:173`, `App.jsx:105`). Tension interne 50 % vs 33 % = textes cliente verbatim. **À confirmer** : le « 60 % » attendu par le brief est introuvable (déjà retiré ?).

### E — Passage / décision non intégré
| # | Élément | Statut |
|---|---|---|
| E1 | Question « **assistant IA** » (DAI) | **Introuvable dans `NOTION-FEEDBACK-CLIENTE.md`** (0 occurrence). Exclusion volontaire **notée comme décision** ; ne peut être vérifiée contre cette source (source ailleurs). |
| E2 | **FAQ absente du menu principal** (`site.js` nav + footer) | Le **contenu FAQ est intégré et verbatim** ; seul le lien de navigation manque (accessible uniquement via Home). Décision de **placement nav** (la cliente a demandé « Rajouter une section FAQ », bloc 12). |

> Sens inverse (blocs 1→13) : **chaque bloc de contenu a une destination** sur le site. **Aucun paragraphe orphelin.** (Bloc 10 = instruction « garder les articles du blog de rythmologue.com » → blog présent avec 3 articles `content.js`.)

### F — Commentaire méta publié par erreur
- ✅ **Aucun** commentaire méta publié dans le rendu. Marqueurs testés (« pierre tombale », « cata / design cata », « mes modif », « nchala », « lol », « il faudrait », « maybe », « feedback », « please », « j'aime », « bravo », « othmane », « Hi », « ok », « sup à 1 million », « les carrés », « rythmologue.com ») → **0 occurrence publiée**. Le hit `FibrillationAtriale.jsx:87` est un **faux positif** (sous-chaîne « hi » via `Hi\b`).
- **F-cleanup (à signaler, non publié)** : la phrase barrée **« l'électricien du cœur »** (bloc 1-B, remplacée par la cliente) survit dans `content.js:71` (export `faPagFaq`). Cet export — ainsi que `conditions` et `energies` — est **importé mais jamais rendu** (`Home.jsx:8`, imports morts). → **non affiché** sur le site, mais **code mort recommandé au nettoyage** (hors périmètre verbatim / hors des 7 fichiers). Idem `content.js:25` « Plus de 50 % des arythmies sont silencieuses » (data morte).

### Ambigu (ne pas trancher)
| # | Fichier:ligne | Point |
|---|---|---|
| AMB1 | `About.jsx:15-22` vs source l.501-513 | « mention félicitations du jury » retirée de chaque diplôme, conservée dans la phrase globale (verbatim). Info préservée, mais « coupure » par-item selon la règle stricte. |
| AMB2 | `App.jsx` intitulés types (italique→gras) | Style de police modifié ; caractères identiques → hors « au caractère près ». |

---

## 4. Compte total

- **Passages cliente vérifiés** : ~**218** segments (titres, `answer`, paragraphes, puces, Q-R, diplômes/expériences) sur les 12 pages + navigation.
- **A. Identiques** : ~**205** (l'intégralité du corps médical des 12 pages est verbatim).
- **B. Écarts typographiques assumés** : **11** occurrences — 1× « : » retiré (H1 types) + 1× « Cause: »→« Cause : » (WPW) + 9× jointures intertitre→paragraphe gras+point (FA ×4, Ablation ×3, Montres ×2). *(+ transformation italique→gras des intitulés, hors comptage caractères.)*
- **C. Écarts non autorisés** : **2** — C1 Ablation « par le Dr Amraoui » (demandé cliente, validation), C2 casse H1 Holter.
- **D. Stat hors source** : **1 à décider** (> 10 % après 80 ans) ; **2 contradictions connues confirmées** (750 000+, 110–230 000) ; **9,6/2,3/57 % = 0** (nettoyage tenu).
- **E. Non intégré / décision** : **2** — assistant IA (hors source), FAQ hors nav.
- **F. Méta publié** : **0** ; **1 cleanup** signalé (data morte « électricien du cœur »).

**Conclusion** : le contenu médical rédigé par la cliente est affiché **mot pour mot** sur les 12 pages. Les seuls écarts de texte sont les 4 catégories typographiques déjà assumées (B) + 2 C mineurs (dont 1 demandé par la cliente). Un seul chiffre non sourcé (> 10 % après 80 ans) mérite arbitrage avant push, et la FAQ devrait gagner une entrée de navigation.
