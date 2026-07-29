# VERIF 29 JUILLET 2026, état commité edf7978 (test/rouge-862634), lecture seule

**8 défauts** : 5 sur le site, 1 écart de teinte couvert par une exception documentée, 2 dans l'outillage de mesure. Aucune modification de source, aucun commit.

Critères relevés AVANT mesure sur les valeurs calculées de `<html>` (live, port 5199) :

* `--or-sur-rouge` = `#f9d99b`, L 72,13 %, teinte 39,6°. Plafond de fond à 4,5 : tout fond portant du petit texte or doit rester sous **L 12,14 %**.
* Bandeaux = `#83373d` (résolu identiquement par `--rouge-bandeau` plat, `--c-encre` et `--c-hero-g4`), **teinte 355,3°, L 7,89 %**. Bande L admise : [7,39 ; 12,14] % (plancher moins 0,5 pt de grain).
* Desktop vs mobile par bandeau : écart de teinte > 3° ou de L > 2 pts = défaut. Teinte < 350° = défaut quel que soit le viewport.

## CE QUI CLOCHE

| # | Route | Viewport | Valeur mesurée | Cause probable | Correctif en une phrase |
|---|-------|----------|----------------|----------------|-------------------------|
| 1 | / (hero) | mobile 390 | Marche verticale dans la rampe à x=46/47 % : `#a4595b` L 15,8 % passe à `#8b4045` L 9,6 % en 4 px, sur toute la hauteur de la copie | Le cap de `--hero-ref-ramp-solid` (stops `#a4595b 46 %, #8b4045 47 %`, dérogation du 28/07) crée une arête nette | Remplacer la marche 46/47 % par une descente progressive (par ex. `#a4595b 46 %` vers `#8b4045 58 %`) qui reste sous L 12,1 partout où vit du texte or. |
| 2 | / (hero) | mobile 390 | Couture horizontale à la jonction photo/rampe : au-dessus `#6b222c` L 4,5 %, en dessous `#8b4045` L 9,6 % à x=85 % (saut de 5,1 pts) | Le fondu bas de la photo va vers `--hero-ref-anchor` `#6a212b` uniforme sur toute la largeur, alors que la rampe en dessous est claire à droite | Fondre la photo vers la couleur locale de la rampe (même dégradé horizontal) plutôt que vers l'ancre uniforme. |
| 3 | / (hero) | les deux | Glyphes de fin d'eyebrow or sur la zone x 38-46 % de la rampe : ratio minimal 3,71 (mobile, fond `#a4595b`) et 3,73 (desktop, fond `#a3595b`), seuil 4,5 | L'eyebrow traverse la bande L 12,9-15,8 % au-dessus du plafond 12,14 ; les runs précédents mesuraient le pixel au centre de l'élément (4,87) et rataient la queue | Raccourcir ou recaler l'eyebrow, ou étendre le cap `#8b4045` dès 38 % sous les zones de texte or. |
| 4 | /traitements/ablation-catheter | les deux | Label « Par champs électriques » en or-patine `#7a5d28` sur fond réel `#e9d8d7` : 4,46, seuil 4,5 | Voile rose de section assombri par le grain multiply : l'or-patine n'a aucune marge sur ce fond | Poser ce label sur un fond sans voile ni grain, ou foncer l'or-patine d'un cran sur cette carte. |
| 5 | /dr-sana-amraoui | mobile 390 | Pastilles « LSE » 4,35 (fond `#e3d8c5`) et « Hôpital Américain » 4,30 (fond `#e1d7c4`), seuil 4,5 | Fond de pastille `bg-or/10` posé sur cream-soft puis assombri par le grain multiply : cumul qui fait passer l'or-patine sous 4,5 | Retirer la teinte `bg-or/10` des pastilles (ou passer leur texte dans un or plus sombre) pour retrouver une marge de 5 %. |
| 6 | / (carte sombre « Avant la maladie ») | les deux | Teintes 0°, 1,3°, 2,6°, 4,6° et 8,8° aux positions 50-100 % de la carte, sous le critère teinte >= 350° | Le dégradé `from-encre` vers `to-encre-nuit` descend vers ink `#2c1810` (19°), hors famille bordeaux ; exception documentée dans bandeau_L.py (« ne pas toucher ») mais contraire au critère strict de la mission | Trancher : soit officialiser l'exception ink dans les critères, soit faire descendre la carte vers un sombre de la famille (teinte >= 350°). |
| 7 | outillage (rouge_audit) | desktop 1440 | Faux échec CTA « Prendre rendez-vous » : 4,16 sur fond `#c75245` ; re-mesure stabilisée en grille 9x5 : minimum 5,09 sur `#c0392b`, dans les deux viewports | Le script ne force pas reduced motion : la capture attrape le bouton en plein fondu Reveal (delay 0,58 s), composé sur le fond clair derrière | Ajouter `reduced_motion='reduce'` au contexte Playwright de rouge_audit.py. |
| 8 | outillage (captures rouge_audit) | les deux | Contenu sous le pli capturé à opacité 0 (sections beiges vides dans les pleines pages) | Les Reveal whileInView se déclenchent au moment du screenshot mais durent 0,6-0,8 s : la capture instantanée les fige au départ | Scroller toute la page puis capturer avec reduced motion (fait dans captures_clean.py, les 42 captures livrées sont régénérées ainsi). |

Fragiles (au-dessus du seuil mais à moins de 5 % de marge, pas des défauts) :

* /traitements/defibrillateur, mobile 390 : fil d'Ariane « Traitements » à 4,72 sur `#873e45`.
* /dr-sana-amraoui, desktop 1440 : pastilles « Columbia » et « Bordeaux » à 4,65 sur `#eadfcc` (même cause que le défaut n° 5, à corriger avec lui).

Notes de lecture du tableau bandeaux : les deux seuls autres points hors critère étaient des artefacts d'échantillonnage identifiés au DOM, pas des défauts (le point 50 % du CTA final mobile tombe sur le bouton blanc `bg-craie` du bandeau ; le point 0 % de la carte sombre tombe sur le filet décoratif `bg-or/50`).

## CE QUI EST PROPRE

* Critères relevés live sur `<html>` avant toute mesure : or `#f9d99b` (L 72,13 %, plafond de fond 12,14 %), bandeaux `#83373d` (355,3°, L 7,89 %), `--c-encre` et `--c-hero-g4` résolvent bien la même valeur.
* profile_check.py : 14/14, les 7 points de la rampe hero passent en desktop et en mobile, dE2000 max 0,72, teintes 352-358°.
* color-check.py : les 13 tokens CCU à 0 FAIL (26/26 en hex et en canal), palette active `ccu` ; les 32 FAIL restants sont exactement les dérivés rouge et or documentés comme dette volontaire dans le commit edf7978 (`--rouge`, `--or-sur-rouge`, voiles ivoire/sable, `--c-encre`).
* rouge_audit.py : 409 couples texte/fond mesurés au pixel, 1 seul échec qui est le faux positif d'outillage n° 7 (re-mesure stabilisée 5,09), 1 fragile listé ci-dessus.
* dump_text.py : diff des 21 routes contre la baseline v2.9 (f0ae354 servie localement depuis `git archive`) : vide, au caractère près.
* vite build : sans erreur, 432 modules transformés.
* Bandeaux desktop 1440 vs mobile 390 : 6 heros internes, footer et CTA final tous conformes (40 points sur 40 hors artefacts), écart maximal mesuré 2,3° de teinte et 0,7 pt de L, toutes les teintes >= 350°, footer strictement identique `#83373d` sur les deux viewports.
* Rampe `.hero-copy-mobile` : le cap `#8b4045` (L 9,6 %) tient de x=60 % à x=97 %, l'or y ferait 5,29 et la craie 6,74.
* Liens du chapô hero : or `#f9d99b` sur desktop, craie `#faf7f2` sur mobile, conformes à l'arbitrage documenté du 28/07 ; sur le pixel réel mobile la craie tient de 5,04 à 12,15 là où l'or tomberait à 3,96.
* Audit or étendu : 184 éléments or mesurés en 1440 et 157 en 390 ; tout passe hors les défauts n° 3, 4, 5 et les fragiles listés.
* Console et pageerror : 0 sur les 21 routes x 2 viewports.
* Débordement horizontal : 0, scrollWidth égal au viewport sur les 42 combinaisons, scroll complet déclenché.
* Ressources et liens : aucune réponse HTTP >= 400 (images lazy déclenchées par scroll complet), tous les liens internes pointent vers une des 21 routes.
* Captures : 42 pleines pages (21 routes x 2 viewports), régénérées avec reduced motion et pré-scroll, dans `/private/tmp/claude-501/-Users-bens-Projets-aimakers-projetDRamraoui/036acb06-ac96-407e-9f9f-49396af66815/scratchpad/captures-final/`.
* Git : worktree rouge propre sur edf7978, node_modules (symlink vers rythmologue-design) et venv `.venv-rouge` fonctionnels après le déplacement, aucune commande git en échec.
