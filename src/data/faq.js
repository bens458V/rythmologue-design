// Source unique des 20 Q/R de la FAQ (verbatim cliente). Consommé par la page /faq
// (Faq.jsx) ET par les sections FAQ par page (PageFaq.jsx). Aucune chaîne n'est
// dupliquée ailleurs : les sélections par page RÉFÉRENCENT ces mêmes objets.
export const faqGroups = [
  {
    key: 'troubles',
    cat: 'Troubles du rythme cardiaque',
    items: [
      { q: 'Qu’est-ce qu’un trouble du rythme cardiaque ?', a: 'Un trouble du rythme cardiaque, ou arythmie, correspond à toute anomalie de la fréquence, de la régularité ou de l’origine de l’activité électrique du cœur. Le rythme peut être trop lent (bradycardie), trop rapide (tachycardie), ou irrégulier (arythmie), en raison d’une anomalie de la genèse ou de la conduction de l’influx électrique cardiaque.' },
      { q: 'Quels sont les symptômes d’une arythmie ?', a: 'Les symptômes les plus fréquents sont les palpitations, la fatigue, l’essoufflement, les vertiges, l’oppression thoracique, voire les malaises ou pertes de connaissance dans les formes les plus sévères. Certaines arythmies, en particulier la fibrillation atriale, peuvent néanmoins être totalement silencieuses.' },
      { q: 'Quels sont les facteurs de risque d’arythmie ?', a: 'De nombreux facteurs favorisent la survenue d’un trouble du rythme cardiaque : l’âge, l’hypertension artérielle, le diabète, l’obésité, le syndrome d’apnées du sommeil, l’hyperthyroïdie, une cardiopathie structurelle sous-jacente, une valvulopathie, la consommation excessive d’alcool ou d’excitants, ainsi qu’une prédisposition génétique. L’identification et la prise en charge de ces facteurs de risque font partie intégrante de la stratégie thérapeutique globale.' },
      { q: 'Qu’est-ce que la fibrillation atriale ?', a: 'Il s’agit de l’arythmie la plus fréquente, caractérisée par une activité électrique anarchique des oreillettes, à l’origine d’un rythme cardiaque irrégulier. Elle touche environ une personne sur quatre après 40 ans et augmente significativement le risque d’AVC.' },
      { q: 'Une arythmie est-elle toujours grave ?', a: 'Non, le niveau de gravité dépend du type d’arythmie, de son retentissement clinique et de la cardiopathie sous-jacente éventuelle. Certaines arythmies bénignes ne nécessitent qu’une simple surveillance, tandis que d’autres, comme les arythmies ventriculaires, requièrent une prise en charge urgente.' },
    ],
  },
  {
    key: 'diagnostic',
    cat: 'Diagnostic',
    items: [
      { q: 'Comment diagnostique-t-on un trouble du rythme cardiaque ?', a: 'Le diagnostic repose principalement sur l’électrocardiogramme, éventuellement complété par un Holter ECG, une échocardiographie, ou un Holter implantable en cas de symptômes intermittents non documentés.' },
      { q: 'Les montres connectées peuvent-elles détecter une arythmie ?', a: 'Oui, certaines montres connectées permettent de réaliser un électrocardiogramme à une dérivation et d’alerter en cas d’irrégularité du rythme, constituant un outil précieux de dépistage, en particulier pour la fibrillation atriale.' },
    ],
  },
  {
    key: 'interv',
    cat: 'Rythmologie interventionnelle',
    items: [
      { q: 'Qu’est-ce qu’un rythmologue interventionnel ?', a: 'Le rythmologue interventionnel est un cardiologue spécialisé dans le diagnostic et le traitement invasif des troubles du rythme cardiaque, notamment par ablation par cathéter, ainsi que dans l’implantation de dispositifs cardiaques électroniques (pacemaker, défibrillateur).' },
      { q: 'Qu’est-ce que l’ablation par cathéter ?', a: 'C’est une intervention mini-invasive consistant à neutraliser, par la délivrance d’énergie ciblée (radiofréquence, cryothérapie ou électroporation), les zones du cœur responsables de l’arythmie. Elle constitue aujourd’hui le traitement curatif de référence de nombreux troubles du rythme.' },
      { q: 'Qu’est-ce que l’électroporation ?', a: 'Il s’agit d’une technique d’ablation de dernière génération, utilisant un champ électrique pulsé pour traiter l’arythmie de façon non thermique, ciblée et particulièrement sûre, notamment dans le traitement de la fibrillation atriale.' },
      { q: 'L’ablation nécessite-t-elle une hospitalisation ?', a: 'Selon le type d’arythmie et les comorbidités du patient, une prise en charge en hospitalisation ambulatoire est souvent proposée, permettant un retour à domicile le jour même de l’intervention.' },
    ],
  },
  {
    key: 'pacemaker',
    cat: 'Pacemaker',
    items: [
      { q: 'Qu’est-ce qu’un pacemaker ?', a: 'C’est un dispositif implantable destiné à pallier une bradycardie ou un trouble de la conduction cardiaque, en délivrant une impulsion électrique lorsque le rythme cardiaque spontané est trop lent ou absent.' },
      { q: 'Quand propose-t-on l’implantation d’un pacemaker ?', a: 'Principalement en cas de dysfonction sinusale symptomatique ou de bloc auriculo-ventriculaire complet, deux situations où le cœur ne peut plus assurer seul une fréquence cardiaque adaptée aux besoins de l’organisme.' },
      { q: 'L’implantation d’un pacemaker est-elle douloureuse ?', a: 'Non, l’intervention est réalisée sous analgésie locale, associée à une sédation légère, et dure généralement moins d’une heure, avec une reprise rapide des activités quotidiennes.' },
      { q: 'Peut-on faire du sport avec un pacemaker ?', a: 'Oui, la grande majorité des sports peuvent être repris sans restriction après cicatrisation, à l’exception des sports de contact pouvant traumatiser directement le boîtier.' },
      { q: 'Peut-on faire une IRM avec un pacemaker ?', a: 'La plupart des pacemakers actuels sont compatibles avec l’IRM sous certaines conditions techniques, à valider systématiquement au préalable avec l’équipe rythmologique.' },
    ],
  },
  {
    key: 'dai',
    cat: 'Défibrillateur automatique implantable (DAI)',
    items: [
      { q: 'Quelle est la différence entre un pacemaker et un défibrillateur ?', a: 'Le pacemaker traite les rythmes trop lents en stimulant le cœur, tandis que le défibrillateur (DAI) est destiné à détecter et traiter les arythmies ventriculaires graves, potentiellement mortelles, par un choc électrique interne ou une stimulation anti-tachycardique.' },
      { q: 'Qu’est-ce que la prévention primaire et la prévention secondaire d’un DAI ?', a: 'La prévention secondaire concerne les patients ayant déjà présenté un épisode de mort subite récupérée ou d’arythmie ventriculaire grave. La prévention primaire s’adresse aux patients n’ayant jamais présenté un tel épisode, mais identifiés comme à haut risque, notamment en cas de dysfonction cardiaque sévère.' },
      { q: 'Un choc du défibrillateur est-il dangereux ?', a: 'Le choc délivré est un traitement salvateur destiné à interrompre une arythmie ventriculaire grave. Tout épisode de choc doit néanmoins faire l’objet d’une consultation rythmologique rapide afin d’en analyser la cause.' },
    ],
  },
  {
    key: 'suivi',
    cat: 'Suivi',
    items: [
      { q: 'En quoi consiste le télésuivi d’un pacemaker ou d’un défibrillateur ?', a: 'Le dispositif transmet automatiquement et régulièrement ses données de fonctionnement ainsi que les événements rythmiques détectés vers une plateforme sécurisée, analysée par l’équipe rythmologique, permettant une surveillance continue sans déplacement systématique du patient.' },
    ],
  },
]

// Accès par clé de catégorie (indices utilisés par le mapping page → Q/R ci-dessous).
const cat = (k) => faqGroups.find((g) => g.key === k).items
const T = cat('troubles') // 0 trouble · 1 symptômes · 2 facteurs · 3 FA · 4 gravité
const D = cat('diagnostic') // 0 diagnostic · 1 montres
const I = cat('interv') // 0 rythmologue interv · 1 ablation · 2 électroporation · 3 hospitalisation
const P = cat('pacemaker') // 0..4
const A = cat('dai') // 0 diff pace/défib · 1 prévention · 2 choc
const S = cat('suivi') // 0 télésuivi

// Sélection pertinente par page (produit/catégorie). Chaque entrée RÉFÉRENCE les
// objets ci-dessus → aucune duplication de chaîne, verbatim garanti.
export const pageFaq = {
  '/arythmies': [T[0], T[1], T[3], T[4]],
  '/arythmies/palpitations': [T[0], T[1], T[4], D[0]],
  '/arythmies/types-tachycardie': [T[0], T[3], T[4], I[1]],
  '/arythmies/fibrillation-atriale': [T[3], T[1], T[2], D[1], T[4]],
  '/arythmies/holter-implantable': [D[0], D[1], S[0]],
  '/traitements': [I[1], I[0], P[0], A[0]],
  '/traitements/ablation-catheter': [I[1], I[2], I[3], I[0]],
  '/traitements/pacemaker': P,
  '/traitements/defibrillateur': [A[0], A[1], A[2], S[0]],
  '/montres-connectees-telesuivi': [D[1], D[0], S[0]],
  '/prevention': [T[2], T[1], T[4]],
  '/cardio-check-up': [T[2], T[0], D[0]],
}

// Schéma JSON-LD FAQPage pour une liste de Q/R (injecté par PageFaq / Faq).
export const faqSchemaFor = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({
    '@type': 'Question',
    name: i.q,
    acceptedAnswer: { '@type': 'Answer', text: i.a },
  })),
})
