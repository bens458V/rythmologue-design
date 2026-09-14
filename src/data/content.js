// Clinical + editorial content data — sourced from dr_amraoui_website_content.md
// and the live-site audit. Kept structured so pages stay thin and GEO-friendly.

export const credentials = [
  { label: 'Cheffe d’unité au département de cardiologie et d’arythmie', org: 'Hôpital Américain de Paris' },
  { label: 'Executive MSc / MBA', org: 'London School of Economics' },
  { label: 'Fellowship', org: 'St Thomas’ Hospital · Londres' },
  { label: 'Fellowship', org: 'Columbia Memorial Health · NYC' },
  { label: 'Fondatrice & CEO', org: 'Cardio Check-Up' },
  { label: 'Mention félicitations du jury', org: '× tous les diplômes' },
]

export const conditions = [
  {
    slug: 'fibrillation-atriale',
    name: 'Fibrillation atriale',
    symptom: 'Cœur emballé, irrégulier',
    blurb: 'L’arythmie la plus fréquente au monde, et la plus traitable aujourd’hui.',
    flag: 'Risque d’AVC ×4,8',
  },
  {
    slug: 'palpitations',
    name: 'Palpitations',
    symptom: 'Le cœur qui s’emballe',
    blurb: 'Plus de 50 % des arythmies sont silencieuses. Savoir, c’est déjà se protéger.',
  },
  {
    slug: 'types-tachycardie',
    name: 'Tachycardies',
    symptom: 'Rythme trop rapide',
    blurb: 'Comprendre le type exact d’arythmie pour choisir le bon traitement.',
  },
  {
    slug: 'holter-implantable',
    name: 'Malaises & syncopes',
    symptom: 'Pertes de connaissance',
    blurb: 'Le Holter implantable détecte ce que les examens courts ne voient pas.',
  },
]

export const energies = [
  {
    name: 'Radiofréquence',
    by: 'Par la chaleur',
    desc: 'Cartographie 3D du cœur pour localiser et neutraliser précisément les zones pathologiques. La cartographie avancée améliore l’efficacité et réduit les complications.',
  },
  {
    name: 'Cryoablation',
    by: 'Par le froid (−70 °C)',
    desc: 'Utilisée notamment pour la fibrillation atriale paroxystique. Sans cartographie électrique : moins optimale pour les arythmies complexes.',
  },
  {
    name: 'Électroporation',
    by: 'Par champs électriques',
    badge: 'Innovation',
    desc: 'Champs électriques à haute tension, ciblés, qui épargnent les structures cardiaques environnantes. Efficacité démontrée par de nombreuses études.',
  },
]

// Statistics presented as standalone, citable facts (GEO).
export const stats = [
  { value: 'Plus d’un million', label: 'de patients atteints de FA en France' },
  { value: '×4,8', label: 'risque d’AVC sans prise en charge, précisément ce que le traitement prévient' },
  { value: '1 sur 4', label: 'adultes de plus de 40 ans développeront une FA' },
  { value: 'Près de 230 000', label: 'nouveaux cas de FA par an en France' },
]

export const faPagFaq = [
  {
    q: 'Quelle est la différence entre un cardiologue et un rythmologue ?',
    a: 'Le rythmologue est un cardiologue sur-spécialisé. Là où le cardiologue généraliste s’occupe de la santé globale du cœur (artères, tension), le rythmologue est l’expert exclusif de l’électricité du cœur : l’électricien du cœur. Il diagnostique et traite les troubles du rythme : fibrillation atriale, bradycardies, tachycardies.',
  },
  {
    q: 'Quand dois-je consulter un spécialiste du rythme cardiaque ?',
    a: 'Consultez si vous ressentez des palpitations, des essoufflements anormaux, des malaises ou des pertes de connaissance (syncope). Une consultation est aussi recommandée si votre médecin détecte une anomalie sur votre ECG, ou en cas d’antécédents familiaux de mort subite.',
  },
  {
    q: 'Faut-il une lettre du médecin traitant pour prendre rendez-vous ?',
    a: 'Idéalement oui. Pour respecter le parcours de soins et bénéficier d’un meilleur remboursement, il est préférable d’être adressé par votre médecin généraliste ou votre cardiologue de ville. Cela nous permet aussi de recevoir vos premiers examens (ECG, échographie) avant la consultation.',
  },
]

// Seeded from the live blog (Actualités) + planned cornerstone Guides.
// Educational videos in the Treatments area (Change 5).
// URLs intentionally empty until the real YouTube links are supplied.
export const treatmentVideos = [
  {
    title: 'Comprendre l’ablation par cathéter',
    desc: 'En quoi consiste l’intervention, comment elle se déroule, et ce qu’elle permet.',
    audience: 'Patients',
    duration: '2–4 min',
    url: 'https://www.youtube.com/watch?v=VKK9bjPBDpg',
  },
  {
    title: 'L’électroporation, une énergie de nouvelle génération',
    desc: 'Le principe des champs électriques pulsés et pourquoi ils ménagent les tissus voisins.',
    audience: 'Patients & confrères',
    duration: '3–5 min',
    url: 'https://www.youtube.com/watch?v=BjDfsH-kozo',
  },
  {
    title: 'Vivre avec un pacemaker ou un défibrillateur',
    desc: 'Le quotidien après la pose d’un dispositif implantable, en pratique.',
    audience: 'Patients',
    duration: '2–4 min',
    url: 'https://www.youtube.com/watch?v=tzG7RqOk1IU',
  },
  {
    title: 'Montres connectées : bien suivre son rythme',
    desc: 'Ce que l’ECG d’une montre détecte vraiment, et comment l’utiliser utilement.',
    audience: 'Patients',
    duration: '2–3 min',
    url: 'https://www.youtube.com/watch?v=fw8CV0Hq2Lo',
  },
]

// The blog's five fixed categories (Change 4c).
// Blog categories present on the solo site (apnée removed).
export const blogCategories = [
  { key: 'examens', label: 'Examens & Diagnostic' },
  { key: 'traitements', label: 'Traitements & Interventions' },
  { key: 'prevention', label: 'Prévention & Conseils' },
]

export const categoryLabel = (key) =>
  blogCategories.find((c) => c.key === key)?.label ?? key

// Real articles sourced from the Cardio Check-up Actualités (Dr Amraoui's own clinic content).
export const articles = [
  {
    "slug": "comment-savoir-hypertension-arterielle",
    "category": "examens",
    "kind": "Guide",
    "title": "Comment savoir si je fais de l'hypertension artérielle ?",
    "excerpt": "Vous avez un chiffre en tête et vous voulez savoir s'il est élevé. Voici le repère, ce qu'il vaut, et pourquoi une seule mesure prise au cabinet ne suffit jamais à décider.",
    "read": "13 min",
    "date": "Septembre 2026",
    "author": "Dr Sana Amraoui",
    "body": [
      {
        "type": "p",
        "text": "Vous repartez de consultation avec deux nombres. Le premier vous inquiète, ou au contraire il vous rassure. Dans les deux cas, il ne suffit pas à dire si votre tension est réellement élevée. C'est pourtant sur lui qu'on décide parfois d'un traitement qui durera des années."
      },
      {
        "type": "h2",
        "text": "L'hypertension artérielle en chiffre"
      },
      {
        "type": "p",
        "text": "L'hypertension artérielle (HTA) se définit par une pression artérielle systolique ≥135 mmHg et/ou diastolique ≥85 mmHg, mesurée en automesure ou en MAPA (mesure ambulatoire) diurne."
      },
      {
        "type": "p",
        "text": "Elle touche aujourd'hui environ 1,4 milliard d'adultes de 30 à 79 ans dans le monde, soit 33 % de la population de cette tranche d'âge, avec deux tiers des hypertendus vivant dans des pays à revenu faible ou intermédiaire."
      },
      {
        "type": "p",
        "text": "Plus préoccupant encore, 44 % des hypertendus ignorent leur maladie, et seuls 23 % ont une hypertension maîtrisée, ce qui en fait l'une des premières causes de décès prématuré dans le monde. En France, la maladie est tout aussi fréquente : près de 30 % des adultes sont hypertendus, soit environ 17 millions de personnes, et en 2021 plus de 55 000 décès étaient attribuables à l'HTA, soit 8,5 % des décès survenus en France."
      },
      {
        "type": "p",
        "text": "C'est une pathologie silencieuse, le plus souvent asymptomatique, mais qui peut se manifester par des céphalées, vertiges, acouphènes, palpitations ou saignements de nez lors de poussées importantes ; ses complications majeures sont l'AVC, l'infarctus du myocarde, l'insuffisance cardiaque, l'insuffisance rénale chronique et les troubles cognitifs. Les principales causes sont l'âge, le surpoids et l'obésité, une consommation excessive de sel, la sédentarité, le tabac, l'alcool, le stress chronique et des facteurs génétiques, l'HTA dite « essentielle » (sans cause identifiable) représentant la grande majorité des cas."
      },
      {
        "type": "h2",
        "text": "Pourquoi une prise de tension artérielle isolée n'est pas suffisante"
      },
      {
        "type": "p",
        "text": "La tension artérielle n'est pas une valeur fixe : c'est un paramètre physiologique qui varie en permanence, minute après minute, sous l'effet du système nerveux autonome qui régule en continu le tonus des vaisseaux et le débit cardiaque. Elle s'élève naturellement à l'effort physique, sous le coup d'une émotion (stress, anxiété, appréhension liée à la consultation, le fameux « effet blouse blanche »), après la prise de café, de thé ou une cigarette, ou encore lors d'une douleur. À l'inverse, elle diminue au repos et surtout pendant le sommeil, où elle suit un rythme circadien avec un point bas nocturne physiologique. Deux mesures prises à dix minutes d'intervalle chez la même personne, dans les mêmes conditions, peuvent déjà différer de plusieurs mmHg, simplement du fait de cette variabilité spontanée. C'est pourquoi une seule mesure, prise à un instant donné, ne permet pas d'affirmer ou d'écarter un diagnostic d'hypertension : elle ne reflète qu'un instantané, pas la tendance de fond."
      },
      {
        "type": "p",
        "text": "Les conditions de la mesure comptent autant que la qualité de l'appareil utilisé. Pour une mesure fiable, il faut rester assis au calme pendant plusieurs minutes avant de commencer, dos appuyé contre le dossier, jambes non croisées, pieds à plat au sol, bras posé et soutenu à hauteur du cœur (et non pendant dans le vide), vessie vide, sans avoir fumé, bu du café ou fait d'effort dans les 30 minutes précédentes, et sans parler pendant le gonflage du brassard. Le brassard doit également être adapté à la circonférence du bras : un brassard trop petit surestime systématiquement les chiffres. C'est l'ensemble de ces précautions (répétition des mesures et rigueur du protocole) qui permet d'obtenir une estimation fiable de la tension artérielle réelle, plutôt qu'une valeur ponctuelle faussée par le contexte du moment."
      },
      {
        "type": "h2",
        "text": "Deux pièges concernant la prise de tension artérielle en cabinet"
      },
      {
        "type": "p",
        "text": "Le premier est bien connu : c'est l'effet blouse blanche. Chez certaines personnes, la seule présence d'un soignant, l'appréhension de la consultation ou le simple cadre médical suffisent à déclencher une réaction de stress et à faire monter la tension artérielle de façon transitoire. La pression artérielle mesurée au cabinet est alors élevée, alors que celle prise en dehors (au domicile, au travail, dans la vie quotidienne) reste normale. Ce phénomène concerne une proportion non négligeable de patients, plus fréquemment chez les personnes âgées et les femmes. Il ne faut pas pour autant en conclure à une absence de risque et se dispenser de tout suivi : ces personnes présentent en réalité un profil cardiovasculaire intermédiaire, et une partie d'entre elles développera avec le temps une véritable hypertension artérielle permanente. Il est donc recommandé de mettre en place un suivi médical régulier, avec des mesures répétées en dehors du cabinet (automesure ou MAPA), de surveiller les autres facteurs de risque cardiovasculaire, et d'adopter d'ores et déjà les mesures hygiéno-diététiques de prévention, notamment ne pas consommer de sel en excès, maintenir une activité physique régulière et limiter l'alcool."
      },
      {
        "type": "p",
        "text": "Le second piège est l'inverse, et il est nettement plus préoccupant. La tension artérielle mesurée au cabinet peut être parfaitement normale, alors que celle prise à la maison, dans les conditions de vie réelles, est en réalité élevée. On parle alors d'hypertension artérielle masquée. Ce piège est plus dangereux que le précédent car il est silencieux : le patient et le médecin sont rassurés à tort par des chiffres normaux en consultation, alors que l'organisme est exposé en permanence à une pression artérielle excessive. En l'absence de diagnostic et donc de traitement, les organes cibles s'altèrent progressivement et silencieusement : le cœur s'hypertrophie et peut évoluer vers une insuffisance cardiaque, les artères se rigidifient, et les reins subissent une atteinte progressive de leur fonction filtrante pouvant conduire à une insuffisance rénale chronique. Le risque d'accident vasculaire cérébral et d'infarctus du myocarde est également accru, à un niveau comparable à celui d'une hypertension classique non traitée. Dans cette situation, seul un enregistrement de la tension artérielle réalisé en dehors du cabinet (par automesure tensionnelle à domicile selon la règle des 3 mesures matin et soir pendant 3 jours, ou par MAPA sur 24 heures) permet de poser un diagnostic fiable et d'initier, si nécessaire, une prise en charge adaptée."
      },
      {
        "type": "h2",
        "text": "La première étape, c'est souvent chez vous"
      },
      {
        "type": "p",
        "text": "Avant tout examen approfondi au cabinet, la façon la plus simple et la plus accessible de suivre sa tension artérielle au quotidien reste l'automesure à domicile. Elle présente un double avantage : elle s'affranchit de l'effet blouse blanche et reflète les chiffres tensionnels dans les conditions réelles de vie, sur plusieurs jours plutôt qu'à un instant unique. Pour être fiable, elle nécessite un tensiomètre validé cliniquement (la liste des appareils validés est disponible auprès des sociétés savantes), à utiliser au niveau du bras plutôt qu'au poignet, ce dernier étant plus sensible aux erreurs de position et moins précis. Le brassard doit être adapté à la circonférence du bras."
      },
      {
        "type": "p",
        "text": "La règle à retenir est simple, c'est la « règle des 3 » : trois mesures le matin, avant le petit-déjeuner et avant la prise des traitements, si traitement il y a ; trois mesures le soir, avant le coucher ; et ce, pendant trois jours consécutifs, idéalement en semaine pour refléter un rythme de vie habituel. Chaque mesure doit être prise à une ou deux minutes d'intervalle, assis, au calme, après quelques minutes de repos, sans parler. L'ensemble des valeurs obtenues, et non une moyenne calculée à la main ni les valeurs « choisies », doit être noté sur une feuille de relevé (ou directement mémorisé si le tensiomètre dispose d'une mémoire intégrée), puis rapporté au médecin pour interprétation. C'est cette moyenne sur 18 mesures qui permet de poser un diagnostic fiable d'hypertension artérielle, bien plus qu'une seule mesure ponctuelle au cabinet."
      },
      {
        "type": "h2",
        "text": "Pourquoi un enregistrement de votre tension artérielle sur 24 heures ?"
      },
      {
        "type": "p",
        "text": "Il s'agit d'un petit brassard tensionnel, relié à un boîtier enregistreur porté à la ceinture, que vous gardez pendant 24 heures consécutives. L'appareil se gonfle automatiquement à intervalles réguliers (en général toutes les 15 à 20 minutes le jour, et toutes les 30 minutes la nuit) pendant que vous poursuivez vos activités normales, dans votre environnement personnel et professionnel habituel. On appelle cet examen la MAPA (Mesure Ambulatoire de la Pression Artérielle), aussi appelé holter tensionnel."
      },
      {
        "type": "p",
        "text": "Son intérêt est double. D'une part, il apporte une précision inégalée sur la courbe tensionnelle réelle, de manière totalement passive : c'est l'appareil qui prend les mesures, sans intervention ni biais de votre part, y compris pendant le sommeil, une période impossible à évaluer par l'automesure classique et pourtant essentielle au diagnostic. Normalement, la tension artérielle baisse d'au moins 10 % la nuit par rapport au jour (profil dit « dipper ») ; l'absence de cette baisse nocturne, voire une élévation paradoxale de la tension pendant le sommeil, est un profil à risque cardiovasculaire accru, que seule la MAPA permet de détecter. D'autre part, l'examen renseigne sur la variabilité tensionnelle au fil de la journée, sur l'existence de pics hypertensifs, ainsi que sur leur horaire de survenue (au réveil, à l'effort, en période de stress professionnel, etc.), autant d'informations précieuses pour adapter au mieux la prise en charge, notamment le moment de prise des traitements antihypertenseurs."
      },
      {
        "type": "p",
        "text": "Le déroulé complet de l'examen, la pose du brassard, les consignes à suivre pendant les 24 heures et la restitution des résultats sont détaillés sur la page du Cardio Check-Up consacrée au holter tensionnel, où le rendez-vous peut également être pris directement."
      },
      {
        "type": "h2",
        "text": "Ce que votre cardiologue lit sur le tracé"
      },
      {
        "type": "p",
        "text": "Contrairement à une mesure au cabinet, la MAPA ne fournit pas une valeur isolée, mais des dizaines de mesures réparties sur 24 heures, une centaine en moyenne, entre le jour et la nuit. Ce sont d'abord leurs moyennes, calculées séparément sur chaque période, qui font référence pour poser le diagnostic, bien davantage que telle ou telle valeur ponctuelle qui peut toujours être artificiellement élevée ou basse (mouvement du bras, stress passager, effort)."
      },
      {
        "type": "p",
        "text": "Les seuils d'hypertension artérielle diffèrent en effet selon la période de la journée, car la physiologie tensionnelle n'est pas la même en activité et au repos :"
      },
      {
        "type": "list",
        "items": [
          "on recommande une tension artérielle diurne moyenne inférieure ou égale à 135/85 mmHg, période où l'activité, les émotions et l'effort font naturellement monter les chiffres ;"
        ]
      },
      {
        "type": "list",
        "items": [
          "on recommande une tension artérielle nocturne moyenne inférieure ou égale à 120/70 mmHg, la tension devant physiologiquement baisser pendant le sommeil."
        ]
      },
      {
        "type": "p",
        "text": "Au-delà de ces deux moyennes, le cardiologue s'intéresse également à la moyenne des 24 heures dans leur ensemble (seuil généralement fixé à 130/80 mmHg), à l'amplitude de la baisse nocturne par rapport au jour, ainsi qu'à la présence de pics tensionnels ponctuels et à leur horaire de survenue. C'est la confrontation de l'ensemble de ces éléments, et non un seul chiffre, qui permet d'établir un diagnostic précis et de guider, le cas échéant, l'adaptation du traitement."
      },
      {
        "type": "h2",
        "text": "Ce que la nuit raconte"
      },
      {
        "type": "p",
        "text": "Chez un sujet sain, la tension artérielle diminue physiologiquement pendant le sommeil, de l'ordre de 10 à 20 % par rapport aux valeurs diurnes, c'est ce qu'on appelle le profil « dipper ». Cette baisse nocturne n'est pas anodine : elle correspond à un véritable temps de repos cardiovasculaire, pendant lequel le cœur et les vaisseaux se relâchent et récupèrent de la charge de pression subie tout au long de la journée. Lorsque cette baisse est insuffisante (profil « non-dipper »), absente, voire inversée avec une tension plus haute la nuit que le jour (profil « riser »), on parle d'hypertension artérielle nocturne. Cette situation est associée à un risque cardiovasculaire significativement plus élevé (atteinte cardiaque, rénale et vasculaire, accident vasculaire cérébral), indépendamment même des chiffres tensionnels diurnes, qui peuvent parfois paraître rassurants."
      },
      {
        "type": "p",
        "text": "Il est important de noter qu'une hypertension artérielle, en particulier nocturne, peut être causée ou aggravée par un syndrome d'apnées du sommeil, souvent méconnu du patient lui-même. Les épisodes répétés d'obstruction des voies aériennes pendant la nuit entraînent des micro-réveils et des décharges du système nerveux sympathique, qui empêchent la tension artérielle de baisser normalement, voire la font remonter par à-coups. Ainsi, en présence d'une hypertension artérielle nocturne objectivée à la MAPA, associée à des ronflements nocturnes, une fatigue diurne avec un sommeil non réparateur malgré une durée suffisante, ou des pauses respiratoires nocturnes rapportées par l'entourage, un syndrome d'apnées du sommeil doit être systématiquement recherché, notamment par une polygraphie ventilatoire (PGV)."
      },
      {
        "type": "cta",
        "text": "Vous pouvez prendre rendez-vous pour une MAPA ici :",
        "label": "Prendre rendez-vous pour une MAPA",
        "href": "https://www.doctolib.fr/cardiologue/paris/sana-amraoui/booking?pid=practice-711205&speciality_ids[]=551&telehealth=false&vmids[]=14905693"
      },
      {
        "type": "cta",
        "text": "Vous pouvez prendre rendez-vous pour une polygraphie ventilatoire (PGV) ici :",
        "label": "Prendre rendez-vous pour une polygraphie",
        "href": "https://www.doctolib.fr/cardiologue/paris/sana-amraoui/booking?pid=practice-711205&speciality_ids[]=551&telehealth=false&vmids[]=14709083"
      },
      {
        "type": "h2",
        "text": "À qui doit-on proposer un holter tensionnel ?"
      },
      {
        "type": "p",
        "text": "Le holter tensionnel, ou MAPA, n'est pas réservé aux hypertendus déjà connus : il trouve sa place dans de nombreuses situations où la mesure au cabinet ne suffit pas à trancher. Il est recommandé en première intention devant toute suspicion d'effet blouse blanche, c'est-à-dire une tension élevée en consultation chez une personne autrement à faible risque cardiovasculaire, afin d'éviter un traitement inutile. À l'inverse, il est tout aussi indiqué en cas de suspicion d'hypertension artérielle masquée : tension normale au cabinet mais facteurs de risque associés (surpoids, diabète, antécédents familiaux, tabagisme) faisant redouter des chiffres élevés au quotidien. La MAPA est également l'examen de référence devant une hypertension artérielle qui semble résistante malgré plusieurs traitements bien conduits, afin de vérifier si les chiffres restent réellement élevés sur 24 heures ou si un effet blouse blanche persiste malgré le traitement."
      },
      {
        "type": "p",
        "text": "Elle est aussi proposée lorsque les mesures au cabinet sont variables ou limites d'une consultation à l'autre, pour objectiver une tendance sur la durée plutôt que sur un instantané. Elle permet en outre d'évaluer précisément le profil nocturne de la tension artérielle (recherche d'une absence de baisse physiologique pendant le sommeil, associée à un risque cardiovasculaire accru) et d'orienter, le cas échéant, vers la recherche d'un syndrome d'apnées du sommeil en présence de ronflements, de fatigue diurne ou de pauses respiratoires nocturnes rapportées par l'entourage. D'autres situations justifient également sa réalisation : hypertension artérielle chez la femme enceinte, évaluation de l'efficacité réelle d'un traitement antihypertenseur récemment introduit ou modifié, malaises ou vertiges évoquant un excès de traitement, dysautonomie suspectée, ou encore chez le patient âgé chez qui la variabilité tensionnelle est plus marquée. Dans toutes ces situations, la MAPA apporte une information que ni la mesure au cabinet ni même l'automesure à domicile ne peuvent fournir avec la même précision."
      },
      {
        "type": "tip",
        "tone": "urgent",
        "title": "Une réserve",
        "text": "En présence d'une hypertension artérielle importante (en général pression artérielle systolique supérieure à 180 mmHg), et souvent accompagnée de symptômes (mal de tête violent, troubles de la vue, douleur dans la poitrine, essoufflement soudain ou faiblesse d'un côté du corps), contactez le 15."
      },
      {
        "type": "h2",
        "text": "Et après ?"
      },
      {
        "type": "p",
        "text": "Quatre situations peuvent se présenter à l'issue de l'examen, et chacune appelle une réponse claire."
      },
      {
        "type": "p",
        "text": "La tension artérielle est normale sur les 24 heures. Si aucun traitement n'était en cours, on n'en instaure pas : on poursuit la surveillance et on travaille sur les mesures hygiéno-diététiques : alimentation, activité physique, gestion du sel et du stress. Si un traitement était déjà en place, ce résultat normal signifie qu'il fait correctement son travail : ce n'est en aucun cas une raison de l'arrêter, même si l'on se sent bien, car c'est précisément le traitement qui maintient les chiffres dans la norme."
      },
      {
        "type": "p",
        "text": "La tension artérielle est élevée. Un traitement est alors mis en place, et cette fois avec des repères précis : on sait sur quelle période de la journée agir, avec quelle amplitude, et on dispose d'une référence chiffrée pour évaluer l'efficacité du traitement lors d'un futur contrôle."
      },
      {
        "type": "p",
        "text": "Un traitement est déjà en place et l'enregistrement révèle un creux ou un pic tensionnel à un moment particulier de la journée ou de la nuit. On ajuste alors les doses, et parfois simplement les horaires de prise du traitement, un ajustement qu'aucune mesure isolée, au cabinet ou même en automesure, ne permettrait de repérer avec la même finesse."
      },
      {
        "type": "p",
        "text": "Une quatrième piste s'ouvre parfois : lorsque la tension artérielle ne baisse pas normalement pendant le sommeil, on recherche un syndrome d'apnées du sommeil, qui entretient à la fois l'hypertension artérielle et certains troubles du rythme cardiaque, et dont la prise en charge améliore souvent les deux à la fois."
      },
      {
        "type": "p",
        "text": "Chaque situation est différente, et les chiffres seuls ne suffisent jamais à eux seuls à conclure. Seule une consultation permet de déterminer si cet examen est indiqué pour vous, et d'en interpréter les résultats à la lumière de votre histoire médicale et de vos facteurs de risque personnels."
      },
      {
        "type": "p",
        "text": "Cet article est informatif et ne remplace pas une consultation médicale."
      }
    ]
  },
  {
    "slug": "docteur-j-ai-des-extrasystoles",
    "category": "examens",
    "kind": "Guide",
    "title": "Docteur, j'ai des extrasystoles",
    "excerpt": "Une extrasystole est un battement cardiaque anticipé, qui survient avant le battement attendu dans le cycle cardiaque normal.",
    "read": "6 min",
    "date": "Septembre 2026",
    "author": "Dr Sana Amraoui",
    "body": [
      {
        "type": "h2",
        "text": "1. Définition"
      },
      {
        "type": "p",
        "text": "Une extrasystole est un battement cardiaque anticipé, qui survient avant le battement attendu dans le cycle cardiaque normal. Elle naît d'un foyer électrique situé en dehors du nœud sinusal (le « chef d'orchestre » naturel du cœur) et qui se déclenche de façon prématurée et indépendante. On distingue deux grandes familles selon leur origine : les extrasystoles auriculaires (ESA), qui naissent dans les oreillettes, et les extrasystoles ventriculaires (ESV), qui naissent dans les ventricules. Cette distinction est importante, car leur retentissement et leur signification pronostique ne sont pas les mêmes. Les extrasystoles sont extrêmement fréquentes dans la population générale, y compris chez des sujets sains sans aucune cardiopathie sous-jacente, et leur simple présence ne signe pas, à elle seule, une maladie du cœur."
      },
      {
        "type": "h2",
        "text": "2. Les symptômes"
      },
      {
        "type": "p",
        "text": "Les extrasystoles peuvent être totalement silencieuses et découvertes fortuitement sur un électrocardiogramme ou un holter rythmique réalisé pour une autre raison. Lorsqu'elles sont ressenties, les patients décrivent le plus souvent une sensation de « raté » ou de « saut » dans la poitrine, un cœur qui « s'arrête puis repart », une impression de coup dans la poitrine ou dans la gorge, parfois une simple sensation de battement plus fort que les autres. Ces perceptions correspondent en réalité à la pause qui suit l'extrasystole, puis au battement suivant, plus ample, qui la rend perceptible. Selon leur fréquence, elles peuvent s'accompagner d'une fatigue, d'une anxiété liée à leur caractère imprévisible, voire de palpitations ressenties comme désagréables au repos, en position allongée ou en fin de journée."
      },
      {
        "type": "h2",
        "text": "3. Les facteurs favorisants"
      },
      {
        "type": "p",
        "text": "Plusieurs éléments peuvent favoriser la survenue ou augmenter la fréquence des extrasystoles : le stress et l'anxiété, la fatigue et le manque de sommeil, la consommation excessive de café, de thé ou de boissons énergisantes, l'alcool, le tabac, certains stimulants ou drogues, ainsi que les périodes hormonales particulières (cycle menstruel, grossesse, ménopause). Un déséquilibre électrolytique, notamment une carence en magnésium ou en potassium, peut également abaisser le seuil de déclenchement des foyers ectopiques. Enfin, certaines pathologies sous-jacentes (dysthyroïdie, anémie, syndrome d'apnées du sommeil, cardiopathie structurelle) peuvent également favoriser leur apparition ou leur majoration."
      },
      {
        "type": "p",
        "text": "Le holter rythmique est l'examen clé pour évaluer la charge extrasystolique réelle sur 24 à 48 heures, ainsi que certains paramètres électriques qui permettent d'apprécier le caractère potentiellement malin ou bénin des extrasystoles ventriculaires, notamment leur morphologie, leur caractère mono ou polymorphe, leur couplage au battement précédent, et l'existence de salves."
      },
      {
        "type": "h2",
        "text": "4. Les comorbidités ou risques associés"
      },
      {
        "type": "p",
        "text": "Chez un patient au cœur par ailleurs sain, des extrasystoles peu nombreuses restent le plus souvent bénignes et ne nécessitent pas de prise en charge spécifique en dehors d'une réassurance. La situation est différente lorsque les extrasystoles sont très fréquentes, en particulier lorsqu'elles représentent une part importante du nombre total de battements sur 24 heures : au-delà d'un certain seuil, une charge extrasystolique élevée et prolongée peut à la longue retentir sur la fonction du cœur et entraîner une cardiomyopathie dite rythmique, avec une dilatation et un affaiblissement progressif du muscle cardiaque. Les extrasystoles ventriculaires méritent une attention particulière en présence d'une cardiopathie sous-jacente (séquelle d'infarctus, cardiomyopathie), de certaines morphologies évocatrices à l'électrocardiogramme, ou d'antécédents familiaux de mort subite, qui peuvent alors s'associer à un risque rythmique plus sérieux justifiant une évaluation cardiologique/rythmologique approfondie."
      },
      {
        "type": "h2",
        "text": "5. La prise en charge thérapeutique"
      },
      {
        "type": "h3",
        "text": "La consultation de cardiologie/rythmologie"
      },
      {
        "type": "p",
        "text": "Face à des extrasystoles, la consultation spécialisée constitue une étape essentielle, dont l'objectif principal est d'évaluer le risque associé et de distinguer les formes bénignes, très largement majoritaires, des formes qui nécessitent une surveillance ou une prise en charge plus poussée. Elle repose d'abord sur un interrogatoire minutieux : circonstances de survenue des symptômes, facteurs déclenchants, antécédents personnels et familiaux (en particulier la recherche d'antécédents de mort subite ou de cardiopathie dans la famille), prise de traitements ou de substances pouvant favoriser les extrasystoles, et retentissement sur la qualité de vie. Cet interrogatoire est complété par un examen clinique cardiovasculaire complet."
      },
      {
        "type": "p",
        "text": "Des examens complémentaires viennent ensuite préciser le diagnostic. L'électrocardiogramme (ECG) de repos permet une première analyse de la morphologie des extrasystoles et recherche d'éventuelles anomalies électriques sous-jacentes. Le holter rythmique, réalisé sur 24 à 48 heures, quantifie la charge extrasystolique réelle sur le nychtémère et précise les caractéristiques électriques évoquées plus haut (morphologie, caractère mono ou polymorphe, couplage, salves). L'échographie cardiaque est systématique : elle recherche une cardiopathie structurelle sous-jacente et évalue la fonction du cœur, notamment en cas de charge extrasystolique élevée pouvant faire craindre un retentissement myocardique. Enfin, en présence d'extrasystoles ventriculaires, en particulier lorsqu'elles sont nombreuses, polymorphes, ou associées à une anomalie à l'échographie, une IRM cardiaque est souvent demandée : elle permet une analyse fine du muscle cardiaque à la recherche d'une fibrose ou d'une cardiopathie sous-jacente non visible en échographie, et affine ainsi l'évaluation du risque rythmique. C'est l'ensemble de ces éléments, cliniques et paracliniques, qui permet de définir une stratégie de prise en charge adaptée à chaque patient."
      },
      {
        "type": "h3",
        "text": "Le suivi"
      },
      {
        "type": "p",
        "text": "La première étape est toujours d'objectiver la charge réelle d'extrasystoles, leur origine et leur retentissement, grâce à un électrocardiogramme et surtout à un holter rythmique de 24 à 48 heures, voire plus prolongé si les symptômes sont intermittents. Cet enregistrement permet de quantifier précisément le nombre d'extrasystoles sur la journée, d'en préciser le caractère mono ou polymorphe, et de rechercher une éventuelle cardiopathie sous-jacente par une échographie cardiaque."
      },
      {
        "type": "h3",
        "text": "Le traitement médicamenteux"
      },
      {
        "type": "p",
        "text": "Lorsqu'un traitement est nécessaire (en cas de symptômes gênants ou de charge extrasystolique élevée), il repose en première intention sur les bêtabloquants, qui réduisent l'excitabilité des foyers ectopiques et atténuent la perception des symptômes. D'autres classes anti-arythmiques peuvent être proposées dans des situations plus spécifiques, toujours après une évaluation cardiologique/rythmologique complète."
      },
      {
        "type": "h3",
        "text": "L'ablation par cathéter"
      },
      {
        "type": "p",
        "text": "Il s'agit d'une intervention mini-invasive. Lorsque les extrasystoles sont très nombreuses, mal tolérées malgré le traitement médical, ou responsables d'un retentissement sur la fonction cardiaque, une ablation du foyer arythmogène peut être proposée. Cette procédure consiste à repérer précisément, par cartographie électrique 3D, le point d'origine des extrasystoles, puis à le détruire par une source d'énergie délivrée par un cathéter introduit par voie veineuse, habituellement par la veine fémorale. Elle permet, dans une large proportion des cas, une disparition durable des extrasystoles et, lorsqu'une cardiomyopathie rythmique s'était installée, une récupération souvent complète de la fonction cardiaque."
      },
      {
        "type": "h2",
        "text": "6. Le suivi"
      },
      {
        "type": "p",
        "text": "Après la mise en place d'un traitement ou la réalisation d'une ablation, un suivi cardiologique régulier est recommandé, associant consultation clinique, électrocardiogramme et, selon les cas, un nouveau holter rythmique à distance pour vérifier la réduction de la charge extrasystolique et l'absence de récidive. Ce suivi permet également de réévaluer la fonction cardiaque par échographie lorsque celle-ci avait été initialement affectée."
      },
      {
        "type": "h2",
        "text": "7. Les règles hygiéno-diététiques"
      },
      {
        "type": "p",
        "text": "Certaines mesures simples permettent souvent de réduire la fréquence des extrasystoles et leur ressenti : limiter la consommation de café, de thé et de boissons énergisantes, réduire voire supprimer l'alcool et le tabac, veiller à un sommeil suffisant et régulier, et travailler sur la gestion du stress et de l'anxiété, qui jouent un rôle déclenchant important chez de nombreux patients. Un apport suffisant en magnésium, par l'alimentation (oléagineux, légumineuses, céréales complètes, chocolat noir) ou, si besoin, en complément, est souvent conseillé, de même que la correction d'une éventuelle carence en potassium. Une activité physique régulière et adaptée contribue également à améliorer la tolérance et, dans de nombreux cas, à diminuer la fréquence des extrasystoles."
      },
      {
        "type": "p",
        "text": "Cet article est informatif et ne remplace pas une consultation médicale."
      }
    ]
  },
  {
    "slug": "exercices-coherence-cardiaque",
    "category": "prevention",
    "kind": "Guide",
    "title": "Quid des exercices de cohérence cardiaque ?",
    "seoTitle": "Cohérence cardiaque : exercices et protocole",
    "excerpt": "La cohérence cardiaque est une technique de respiration lente et contrôlée, qui vise à synchroniser le rythme respiratoire avec la variabilité naturelle de la fréquence cardiaque.",
    "read": "3 min",
    "date": "Septembre 2026",
    "author": "Dr Sana Amraoui",
    "body": [
      {
        "type": "h2",
        "text": "Qu'est-ce que la cohérence cardiaque ?"
      },
      {
        "type": "p",
        "text": "La cohérence cardiaque est une technique de respiration lente et contrôlée, qui vise à synchroniser le rythme respiratoire avec la variabilité naturelle de la fréquence cardiaque. En temps normal, la fréquence cardiaque n'est pas fixe : elle accélère légèrement à l'inspiration et ralentit à l'expiration, sous l'influence du système nerveux autonome. La cohérence cardiaque consiste à respirer à un rythme précis (environ 6 cycles par minute, soit une inspiration et une expiration d'environ 5 secondes chacune) pour amplifier cette variabilité de façon régulière et harmonieuse, ce qui a pour effet de rééquilibrer le système nerveux autonome, en renforçant le tonus parasympathique (celui qui apaise) au détriment du tonus sympathique (celui qui active, en excès, l'état de stress)."
      },
      {
        "type": "h2",
        "text": "L'impact cardiovasculaire"
      },
      {
        "type": "p",
        "text": "Cette respiration lente agit directement sur deux paramètres cardiovasculaires. D'une part, elle contribue à faire baisser la fréquence cardiaque en réduisant l'activation sympathique excessive, souvent entretenue par le stress chronique. D'autre part, elle a un effet favorable sur la tension artérielle : en apaisant le système nerveux autonome, elle diminue la résistance vasculaire périphérique et peut contribuer, à moyen terme et en complément d'une prise en charge globale, à une meilleure régulation tensionnelle, particulièrement chez les patients dont l'hypertension est majorée par le stress. Elle sollicite également le diaphragme, principal muscle de la respiration, dont l'usage volontaire et profond stimule le nerf vague et favorise cet état de relaxation physiologique. Enfin, en réduisant la charge de stress perçue et objective, elle agit sur l'un des facteurs favorisants les plus fréquents de multiples troubles cardiovasculaires : hypertension artérielle, palpitations, extrasystoles."
      },
      {
        "type": "h2",
        "text": "Le protocole"
      },
      {
        "type": "p",
        "text": "Le protocole le plus classique est la règle du « 365 » : 3 fois par jour, 6 respirations par minute, pendant 5 minutes. Concrètement, il s'agit d'inspirer profondément par le nez en gonflant le ventre pendant environ 5 secondes, puis d'expirer lentement par la bouche ou le nez pendant environ 5 secondes également, en position assise, le dos droit, dans un endroit calme. Ce cycle est répété pendant 5 minutes, trois fois dans la journée (par exemple le matin, en milieu de journée et le soir) pour maintenir un effet stable sur les 24 heures. De nombreuses applications et vidéos guidées facilitent l'apprentissage du rythme au début, avant que celui-ci ne devienne automatique."
      },
      {
        "type": "video",
        "videoId": "T1W72J-fgcs",
        "caption": "Exercice de cohérence cardiaque guidé, 5 minutes, par le Dr Sana Amraoui."
      },
      {
        "type": "h2",
        "text": "Pourquoi le faire, et quel impact ?"
      },
      {
        "type": "p",
        "text": "L'objectif est double : un effet immédiat, ressenti dès la première séance, avec une sensation de calme et une baisse de la fréquence cardiaque en quelques minutes ; et un effet cumulatif, obtenu par la pratique régulière sur plusieurs semaines, qui améliore durablement la variabilité de la fréquence cardiaque, un marqueur reconnu de bonne santé cardiovasculaire et de résistance au stress. À moyen terme, une pratique régulière peut contribuer à une meilleure régulation tensionnelle, à une réduction de la perception des palpitations et des extrasystoles liées au stress, à une amélioration du sommeil, et plus largement à une meilleure gestion de l'anxiété."
      },
      {
        "type": "h2",
        "text": "Quand la proposer ?"
      },
      {
        "type": "p",
        "text": "La cohérence cardiaque trouve naturellement sa place chez les patients hypertendus dont la composante émotionnelle ou le stress chronique jouent un rôle identifié, en complément des règles hygiéno-diététiques et, si besoin, du traitement médicamenteux. Elle est également proposée en cas d'extrasystoles ou de palpitations favorisées par le stress et l'anxiété, chez les patients présentant un effet blouse blanche marqué en consultation, ou plus largement chez tout patient souhaitant un outil simple, sans effet secondaire, pour mieux gérer son stress au quotidien. Elle ne remplace pas un traitement médical lorsque celui-ci est indiqué, mais constitue un complément utile et accessible à intégrer dans une prise en charge cardiovasculaire globale."
      },
      {
        "type": "p",
        "text": "Cet article est informatif et ne remplace pas une consultation médicale."
      }
    ]
  },
  {
    "slug": "qu-est-ce-qu-un-holter-ecg",
    "category": "examens",
    "kind": "Guide",
    "title": "Qu'est-ce qu'un Holter ECG ?",
    "excerpt": "Un petit boîtier qui enregistre votre cœur de 24 heures à 2 semaines. On vous explique simplement à quoi il sert, comment il se déroule et pourquoi votre cardiologue vous l'a prescrit.",
    "read": "5 min",
    "date": "Juin 2026",
    "author": "Dr Sana Amraoui",
    "body": [
      {
        "type": "p",
        "text": "Votre cardiologue vous a prescrit un Holter ECG et ce nom un peu technique vous inquiète ? Rassurez-vous : il s'agit de l'un des examens les plus simples et les plus confortables de la cardiologie. Aucun geste douloureux, aucune préparation contraignante, et vous pouvez poursuivre votre vie quotidienne pendant toute la durée de l'enregistrement."
      },
      {
        "type": "p",
        "text": "Le Holter ECG est un enregistreur portable de l'électrocardiogramme. Concrètement, c'est un petit boîtier relié à quelques électrodes collées sur votre poitrine, qui suit l'activité électrique de votre cœur en continu, de 24 heures jusqu'à 2 semaines selon la prescription."
      },
      {
        "type": "video",
        "videoId": "XusqaX3z1U8",
        "caption": "En vidéo : le déroulement d’un Holter ECG, expliqué pas à pas."
      },
      {
        "type": "h2",
        "text": "À quoi sert un Holter ECG ?"
      },
      {
        "type": "p",
        "text": "Un électrocardiogramme classique, réalisé au cabinet, ne dure que quelques secondes. Or beaucoup de troubles du rythme cardiaque sont intermittents : ils vont et viennent, et ont toutes les chances d'être absents au moment précis de la consultation. Le Holter résout ce problème en enregistrant votre cœur sur la durée, dans vos conditions de vie réelles."
      },
      {
        "type": "p",
        "text": "Votre médecin peut vous le prescrire notamment en cas de :"
      },
      {
        "type": "list",
        "items": [
          "Palpitations ou sensation de cœur qui s'emballe",
          "Malaises, vertiges ou pertes de connaissance inexpliqués",
          "Suspicion de trouble du rythme comme la fibrillation atriale",
          "Contrôle de l'efficacité d'un traitement déjà en place"
        ]
      },
      {
        "type": "h2",
        "text": "Comment se déroule l’examen ?"
      },
      {
        "type": "h3",
        "text": "La pose"
      },
      {
        "type": "p",
        "text": "Au cabinet, l'assistante médicale colle quelques électrodes sur votre thorax et les relie au boîtier, en une dizaine de minutes. La pose est totalement indolore. Vous repartez ensuite chez vous avec l'appareil."
      },
      {
        "type": "h3",
        "text": "Pendant l'enregistrement"
      },
      {
        "type": "p",
        "text": "Vous vivez normalement : travail, marche, sommeil, activités habituelles. C'est même tout l'intérêt de l'examen : capturer votre cœur dans la vraie vie. On vous remet un petit carnet pour noter l'heure de vos symptômes (palpitations, malaise…), ce qui aide votre cardiologue à relier une sensation à un tracé précis."
      },
      {
        "type": "tip",
        "title": "Bon à savoir",
        "text": "L'appareil n'est pas étanche : pas de douche ni de bain pendant l'enregistrement, et on ne l'arrête jamais avant l'heure prévue. Une peau propre et sèche au moment de la pose aide les électrodes à bien adhérer."
      },
      {
        "type": "h2",
        "text": "Que recherche votre cardiologue ?"
      },
      {
        "type": "p",
        "text": "Une fois l'appareil rapporté, votre médecin analyse l'enregistrement à la recherche d'anomalies du rythme : battements trop rapides, trop lents, irréguliers, ou pauses. Il met ces événements en regard de votre carnet de symptômes pour poser un diagnostic précis et, si besoin, adapter votre prise en charge."
      },
      {
        "type": "quote",
        "text": "Le Holter, c'est un peu une caméra de surveillance bienveillante posée sur votre cœur : il observe sans rien changer à votre quotidien, et nous révèle ce qu'une consultation de quelques minutes ne peut pas voir.",
        "cite": "Dr Sana Amraoui"
      },
      {
        "type": "p",
        "text": "Si vous avez la moindre question avant votre examen, n'hésitez pas à en parler à votre cardiologue ou à notre secrétariat : un examen bien compris est toujours mieux vécu."
      }
    ]
  },
  {
    "slug": "5-signes-consulter-cardiologue",
    "category": "prevention",
    "kind": "Guide",
    "title": "5 signes qui doivent vous inciter à consulter un cardiologue",
    "excerpt": "Douleur dans la poitrine, essoufflement inhabituel, palpitations… Voici cinq signaux que votre cœur vous envoie et qu'il vaut mieux ne pas ignorer.",
    "read": "6 min",
    "date": "Mai 2026",
    "author": "Dr Sana Amraoui",
    "body": [
      {
        "type": "p",
        "text": "Le cœur sait se faire discret, mais il envoie aussi des signaux. Savoir les reconnaître permet de consulter au bon moment, ni dans l'angoisse permanente, ni trop tard. Voici cinq symptômes qui méritent l'avis d'un cardiologue. Aucun d'eux n'est synonyme de maladie grave, mais chacun mérite d'être pris au sérieux."
      },
      {
        "type": "h2",
        "text": "1. Une douleur ou une oppression dans la poitrine"
      },
      {
        "type": "p",
        "text": "Une sensation de serrement, de poids ou de brûlure derrière le sternum, surtout si elle survient à l'effort et cède au repos, doit toujours être évaluée. Elle peut être bénigne, mais c'est aussi le symptôme cardiaque à ne jamais banaliser."
      },
      {
        "type": "h2",
        "text": "2. Un essoufflement inhabituel"
      },
      {
        "type": "p",
        "text": "Être essoufflé après un escalier que vous montiez sans peine il y a quelques mois, ou vous réveiller la nuit en manquant d'air, n'est pas un simple signe de fatigue ou d'âge. Un essoufflement qui s'installe ou s'aggrave mérite un bilan."
      },
      {
        "type": "h2",
        "text": "3. Des palpitations"
      },
      {
        "type": "p",
        "text": "Sentir son cœur s'emballer, cogner, sauter un battement ou battre de façon irrégulière est une raison fréquente de consultation. Le plus souvent sans gravité, ces palpitations peuvent parfois révéler un trouble du rythme qu'un Holter ECG saura objectiver."
      },
      {
        "type": "h2",
        "text": "4. Des malaises ou pertes de connaissance"
      },
      {
        "type": "p",
        "text": "Un malaise, une sensation de tête qui tourne juste avant de tomber, ou une vraie perte de connaissance, ne doivent jamais être mis sur le compte de la seule fatigue. Lorsqu'ils sont d'origine cardiaque, ils nécessitent un avis rapide."
      },
      {
        "type": "h2",
        "text": "5. Un gonflement des jambes ou une fatigue persistante"
      },
      {
        "type": "p",
        "text": "Des chevilles qui gonflent en fin de journée, une fatigue inhabituelle et durable, une prise de poids rapide en quelques jours : associés, ces signes peuvent traduire un cœur qui peine à assurer son travail de pompe. Ils justifient une consultation."
      },
      {
        "type": "tip",
        "title": "En cas d’urgence, appelez le 15",
        "tone": "urgent",
        "text": "Une douleur intense dans la poitrine qui dure, qui s'accompagne d'un essoufflement, de sueurs, d'une douleur au bras ou à la mâchoire, est une urgence vitale. N'attendez pas : appelez immédiatement le SAMU (15) ou le 112."
      },
      {
        "type": "quote",
        "text": "Consulter, ce n'est pas s'alarmer : c'est reprendre le contrôle. La très grande majorité de ces symptômes ont une explication simple, encore faut-il l'entendre d'un professionnel plutôt que de l'imaginer seul.",
        "cite": "Dr Sana Amraoui"
      },
      {
        "type": "p",
        "text": "Au-delà des symptômes, un bilan cardiovasculaire de prévention est recommandé en présence de facteurs de risque (hypertension, cholestérol, diabète, tabac, antécédents familiaux) ou avant une reprise sportive. Mieux vaut un examen rassurant qu'un doute qui s'éternise."
      }
    ]
  },
  {
    "slug": "qu-est-ce-que-l-ablation-par-catheter",
    "category": "traitements",
    "kind": "Guide",
    "title": "Qu'est-ce que l'ablation par cathéter ?",
    "excerpt": "Une technique de référence pour traiter durablement certains troubles du rythme cardiaque, sans chirurgie à cœur ouvert. Explications en mots simples.",
    "read": "7 min",
    "date": "Avril 2026",
    "author": "Dr Sana Amraoui",
    "body": [
      {
        "type": "p",
        "text": "Quand un trouble du rythme cardiaque résiste aux médicaments ou retentit sur la qualité de vie, la rythmologie interventionnelle propose une solution souvent décisive : l'ablation par cathéter. Derrière ce nom impressionnant se cache une technique approuvée, mini-invasive, qui vise à corriger l'anomalie à sa source."
      },
      {
        "type": "h2",
        "text": "Le principe de l'ablation"
      },
      {
        "type": "p",
        "text": "Certaines arythmies naissent d'un petit foyer de cellules cardiaques qui émet des impulsions électriques anarchiques, ou d'un circuit électrique anormal au sein du cœur. L'ablation consiste à neutraliser très précisément cette zone responsable, à l'aide d'un cathéter (un fin tuyau souple) introduit jusqu'au cœur par une veine, le plus souvent au pli de l'aine."
      },
      {
        "type": "p",
        "text": "Une fois la zone repérée, on l'inactive par la chaleur (radiofréquence) ou par le froid (cryoablation). Le cœur retrouve alors, dans une majorité de cas, un rythme régulier."
      },
      {
        "type": "h2",
        "text": "Quels troubles du rythme peut-on traiter ?"
      },
      {
        "type": "list",
        "items": [
          "La fibrillation atriale, le trouble du rythme le plus fréquent",
          "Le flutter atrial",
          "Les tachycardies jonctionnelles (Bouveret)",
          "Certaines extrasystoles et tachycardies ventriculaires"
        ]
      },
      {
        "type": "h2",
        "text": "Comment se déroule l'intervention ?"
      },
      {
        "type": "h3",
        "text": "Avant"
      },
      {
        "type": "p",
        "text": "L'intervention est précédée d'un bilan complet et d'une consultation de rythmologie qui valide l'indication et répond à toutes vos questions. Elle se déroule en milieu hospitalier spécialisé."
      },
      {
        "type": "h3",
        "text": "Pendant"
      },
      {
        "type": "p",
        "text": "Vous êtes installé confortablement, sous anesthésie locale et sédation (parfois anesthésie générale). Le rythmologue guide les cathéters jusqu'au cœur sous contrôle d'imagerie, cartographie l'activité électrique, puis réalise l'ablation. L'intervention dure généralement entre une et trois heures."
      },
      {
        "type": "h3",
        "text": "Après"
      },
      {
        "type": "p",
        "text": "Une surveillance de quelques heures à une nuit est habituelle. La reprise des activités est rapide, avec quelques précautions au point de ponction. Un suivi rythmologique permet de vérifier le résultat dans les semaines qui suivent."
      },
      {
        "type": "tip",
        "title": "Un geste très encadré",
        "text": "L'ablation par cathéter est pratiquée depuis des décennies et bénéficie d'un haut niveau de sécurité. Comme tout geste médical, elle comporte des risques, rares, qui vous sont expliqués en détail lors de la consultation préalable."
      },
      {
        "type": "quote",
        "text": "Traiter l'arythmie à sa source, plutôt que d'en masquer les symptômes au long cours : c'est tout le sens de la rythmologie interventionnelle. Pour de nombreux patients, c'est un vrai retour à une vie normale.",
        "cite": "Dr Sana Amraoui"
      },
      {
        "type": "p",
        "text": "Chaque situation est unique : seule une consultation spécialisée permet de dire si l'ablation est la meilleure option pour vous, et selon quelles modalités."
      }
    ]
  }
]
