import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import PageHero from '../components/ui/PageHero'
import { Container, Section, Eyebrow, Reveal, Button } from '../components/ui/primitives'
import AnimatedStat from '../components/ui/AnimatedStat'
import InlineCTA from '../components/ui/InlineCTA'
import RevealList from '../components/ui/RevealList'
import SectionNav from '../components/ui/SectionNav'
import PageFaq from '../components/ui/PageFaq'
import YouTubeEmbed from '../components/ui/YouTubeEmbed'
import { stats } from '../data/content'

const forms = [
  { name: 'FA Paroxystique', desc: 'Épisodes intermittents qui disparaissent spontanément en moins de 7 jours.' },
  { name: 'FA Persistante', desc: 'Épisodes qui se prolongent au-delà de 7 jours, ou après échec de traitement.' },
  { name: 'FA Permanente', desc: 'Stade évolutif avancé, arythmie installée de façon permanente.' },
]

const treatments = [
  { n: '01', title: 'Traitements médicamenteux', desc: 'Anticoagulants pour prévenir l’AVC, anti-arythmiques pour réguler le rythme. Efficacité parfois réduite avec le temps.' },
  { n: '02', title: 'Cardioversion électrique', desc: 'Choc électrique externe sous anesthésie. Solution temporaire, non curative.' },
  { n: '03', title: 'Ablation de FA', desc: 'Intervention mini-invasive isolant les zones arythmiques. Aujourd’hui le moyen le plus efficace, avec une possibilité de guérison complète.', hot: true },
]

/* Corps clinique verbatim, structuré en 9 sections (aucune chaîne modifiée).
   Rendu en accordéons <details> : contenu TOUJOURS présent dans le DOM (GEO). */
const FA_SECTIONS = [
  {
    h: 'Définition',
    body: (
      <p>La fibrillation atriale (FA) est un trouble du rythme cardiaque supraventriculaire caractérisé par une activation électrique anarchique et désorganisée des oreillettes, à l’origine d’une perte de la contraction atriale coordonnée et d’une réponse ventriculaire irrégulière. Il s’agit de l’arythmie soutenue la plus fréquente en pratique clinique, et un enjeu majeur de santé publique du fait de sa prévalence croissante et de sa morbi-mortalité associée.</p>
    ),
  },
  {
    h: 'Épidémiologie',
    body: (
      <p>La FA touche environ 45 millions de personnes dans le monde et plus d’un million de patients en France, avec près de 230 000 nouveaux cas diagnostiqués chaque année. Sa prévalence augmente de façon exponentielle avec l’âge, et le vieillissement de la population, associé à l’essor des comorbidités cardiométaboliques, laisse présager un doublement du nombre de patients atteints dans les prochaines décennies. La FA représente également la première cause de cardiopathie rythmique responsable d’hospitalisation.</p>
    ),
  },
  {
    h: 'Physiopathologie',
    body: (
      <p>La FA résulte le plus souvent de foyers ectopiques rapides, préférentiellement situés au niveau des veines pulmonaires, générant une activité électrique anarchique qui se propage au sein du tissu atrial et entretient l’arythmie par des mécanismes de réentrée multiples. Le remodelage électrique et structurel progressif de l’oreillette (fibrose, dilatation) favorise la pérennisation de l’arythmie, selon le principe bien établi : « la FA engendre la FA ».</p>
    ),
  },
  {
    h: 'Symptômes',
    body: (
      <p>La présentation clinique est hétérogène : palpitations, asthénie, dyspnée d’effort, oppression thoracique, ou lipothymies sont les symptômes les plus fréquemment rapportés. Néanmoins, la FA est asymptomatique chez près d’un tiers des patients, ce qui pose la question du dépistage systématique, notamment chez les sujets à risque.</p>
    ),
  },
  {
    h: 'Formes cliniques',
    body: (
      <>
        <p><strong>FA paroxystique</strong> : épisodes intermittents, réduisant spontanément en moins de 7 jours.</p>
        <p><strong>FA persistante</strong> : épisodes se prolongeant au-delà de 7 jours, ou nécessitant une cardioversion (médicamenteuse ou électrique) pour réduire l’arythmie.</p>
        <p><strong>FA permanente</strong> : stade évolutif où la restauration et le maintien du rythme sinusal ne sont plus recherchés, la prise en charge devenant alors essentiellement symptomatique.</p>
        <p>La FA est une pathologie évolutive et progressive : une prise en charge précoce est associée à de meilleurs taux de succès thérapeutique et à un moindre remodelage atrial.</p>
      </>
    ),
  },
  {
    h: 'Facteurs favorisants',
    body: (
      <p>Hypertension artérielle, âge, diabète, obésité, syndrome d’apnées du sommeil, hyperthyroïdie, cardiopathie structurelle sous-jacente, valvulopathie mitrale, consommation excessive d’alcool, et prédisposition génétique figurent parmi les principaux facteurs de risque identifiés.</p>
    ),
  },
  {
    h: 'Risques associés et enjeux thérapeutiques',
    body: (
      <p>La FA multiplie par 4,8 le risque d’accident vasculaire cérébral ischémique, en raison de la stase sanguine dans l’auricule gauche favorisant la formation de thrombus. Elle constitue également un facteur de risque indépendant d’insuffisance cardiaque, par le biais de la tachycardiomyopathie et de la perte du kick atrial, et est associée à une surmortalité toutes causes confondues. Ces enjeux justifient une prise en charge précoce et une stratégie thérapeutique adaptée au profil de chaque patient.</p>
    ),
  },
  {
    h: 'Diagnostic',
    body: (
      <p>Le diagnostic repose sur l’électrocardiogramme, éventuellement complété par un Holter ECG en cas de forme paroxystique. Les montres connectées, permettant un enregistrement ECG à une dérivation, constituent aujourd’hui un outil précieux de dépistage, en particulier chez les patients symptomatiques de façon intermittente.</p>
    ),
  },
  {
    h: 'Prise en charge thérapeutique',
    body: (
      <>
        <p><strong>Traitement médicamenteux.</strong> L’anticoagulation, guidée par le score de risque thrombo-embolique, reste la pierre angulaire de la prévention du risque d’AVC. Un traitement anti-arythmique peut être associé pour le contrôle du rythme ou de la fréquence cardiaque, mais son efficacité s’érode souvent avec le temps et l’évolution de la maladie.</p>
        <p><strong>Cardioversion électrique.</strong> Réservée aux patients en FA persistante, c’est-à-dire lorsque le patient est effectivement en fibrillation atriale au moment de la prise en charge, elle consiste en la délivrance d’un choc électrique externe synchronisé, sous anesthésie générale, pour restaurer le rythme sinusal. Il s’agit d’une solution efficace mais transitoire, ne traitant pas le substrat arythmogène sous-jacent, avec un taux de récidive élevé en l’absence de traitement complémentaire.</p>
        <p><strong>Ablation par cathéter : le traitement de référence.</strong> L’ablation constitue aujourd’hui le traitement le plus efficace de la FA, offrant une possibilité de guérison durable. Les techniques ont considérablement évolué : la cryoablation par ballon, longtemps utilisée, est aujourd’hui largement obsolète face aux avancées technologiques récentes. L’ablation par radiofréquence, guidée par cartographie électro-anatomique 3D, permet une isolation précise et personnalisée des veines pulmonaires, avec un intérêt tout particulier lorsqu’un circuit organisé associé (flutter atrial, tachycardie atriale) doit être cartographié et traité dans le même temps opératoire.</p>
        <p><strong>L’électroporation 3D : le traitement phare de la FA.</strong> Le champ pulsé (électroporation) représente aujourd’hui la véritable révolution technologique dans la prise en charge de la FA. Cette technique, non thermique, permet une ablation tissulaire sélective, rapide et particulièrement sûre, réduisant significativement le risque de complications collatérales (sténose des veines pulmonaires, atteinte œsophagienne, paralysie phrénique) comparativement aux techniques thermiques conventionnelles. Elle s’avère particulièrement pertinente chez les patients atteints de FA persistante associée à une insuffisance cardiaque, population pour laquelle le bénéfice du contrôle du rythme sur la morbi-mortalité est aujourd’hui clairement démontré.</p>
        <p>La Dr Amraoui est spécialisée dans cette approche innovante d’ablation par électroporation 3D, et prend en charge les arythmies complexes, y compris les formes persistantes et les circuits organisés associés, au sein d’une prise en charge interventionnelle personnalisée et à la pointe de l’innovation technologique. En fonction du type de fibrillation atriale et des comorbidités du patient, une hospitalisation ambulatoire est souvent proposée par la Dr Amraoui pour la réalisation de ce traitement par ablation, permettant une prise en charge plus rapide et un retour à domicile le jour même.</p>
      </>
    ),
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'La fibrillation atriale est-elle dangereuse ?',
      acceptedAnswer: { '@type': 'Answer', text: 'Prise en charge tôt, la fibrillation atriale se traite très efficacement. Un suivi adapté permet de retrouver un rythme stable et de prévenir ses complications, dont l’AVC.' },
    },
    {
      '@type': 'Question',
      name: 'Peut-on guérir de la fibrillation atriale ?',
      acceptedAnswer: { '@type': 'Answer', text: 'L’ablation par cathéter, traitée précocement, offre une possibilité de guérison complète en isolant les zones de tissu cardiaque à l’origine de l’arythmie.' },
    },
  ],
}

export default function FibrillationAtriale() {
  const faSecs = FA_SECTIONS.map((s, i) => ({ ...s, id: `fa-sec-${i}` }))
  return (
    <>
      <Seo path="/arythmies/fibrillation-atriale" title="Fibrillation atriale : symptômes, risques, traitements"
        description="La fibrillation atriale est l'arythmie la plus fréquente au monde. Symptômes, risque d'AVC (×4,8), 3 formes et traitements, dont l'ablation curative."
        schema={faqSchema} />

      <PageHero
        variant="resolved"
        crumbs={[{ label: 'Arythmies', href: '/arythmies' }, { label: 'Fibrillation atriale' }]}
        eyebrow="Arythmies · Fibrillation atriale"
        title="Fibrillation atriale : comprendre, pour mieux la traiter"
        answer="La fibrillation atriale (FA) est l’arythmie la plus fréquente au monde, et l’une des mieux prises en charge aujourd’hui. Elle se manifeste par des battements rapides et irréguliers. Bien suivie et traitée tôt, elle se contrôle très efficacement ; c’est aussi la meilleure façon de prévenir ses complications."
      />

      {/* Corps clinique — 9 sections, texte du Dr Amraoui verbatim (voir FA_SECTIONS).
          Fiches CCU repliées (titre + extrait tronqué + « Lire → »), collapsées sur TOUS les
          breakpoints (réduction du texte visible — revue CEO V2.1) ; contenu TOUJOURS dans le
          DOM (repli visuel). Split latéral prose ↔ sommaire sticky en desktop. */}
      <Section className="bg-ivoire py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,40rem)_1fr] lg:gap-16">
            <div className="min-w-0">
              <RevealList sections={faSecs} idPrefix="fa" serif variant="cards" />
            </div>
            <SectionNav sections={faSecs} />
          </div>
        </Container>
      </Section>

      {/* Stats — cartes signature restylées (valeurs & libellés inchangés) */}
      <Section className="bg-sable py-16">
        <Container>
          {/* 2×2 on mobile, single row on desktop — each stat in its own card */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="frame-premium group relative h-full overflow-hidden rounded-xl2 p-5 shadow-warm transition-all duration-200 hover:-translate-y-1 hover:shadow-warm-lift sm:p-6">
                  <span className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-or/60 to-transparent" aria-hidden />
                  <AnimatedStat {...s} />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Mechanism */}
      <Section className="bg-ivoire py-12 lg:py-16">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <div>
              <Eyebrow>Le mécanisme</Eyebrow>
              <h2 className="mt-5 text-3xl font-semibold text-marine">Quand le signal électrique s’emballe</h2>
              <p className="mt-5 leading-relaxed text-ardoise">
                Normalement, les impulsions du nœud sinusal imposent un rythme régulier. Dans la FA,
                des circuits électriques anormaux, souvent issus des veines pulmonaires,
                provoquent des contractions anarchiques des oreillettes. Cliniquement :
                palpitations, fatigue, essoufflement, majorés à l’effort.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-xl2 border border-bordeaux/20 bg-bordeaux/[0.04] p-7 shadow-card">
              <p className="flex items-center gap-3 font-sans font-medium text-2xs uppercase tracking-eyebrow text-bordeaux">
                <span className="h-px w-6 bg-or/60" aria-hidden />Le bon moment
              </p>
              <p className="mt-4 font-display text-2xl text-marine">
                Prise tôt, la FA se traite très bien.
              </p>
              <p className="mt-3 leading-relaxed text-ardoise">
                Plus elle est prise en charge tôt, meilleurs sont les résultats : c’est le moyen le
                plus sûr de retrouver un rythme stable et de prévenir les complications.
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* 3 forms */}
      <Section className="bg-sable py-16 lg:py-20">
        <Container>
          <Reveal><div className="mb-10 flex justify-center"><Eyebrow center>Les 3 formes</Eyebrow></div></Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {forms.map((f, i) => (
              <Reveal key={f.name} delay={i * 0.08}>
                {/* v2.4 (H1) : bord gris ardoise/8 → frame-premium (dégradé bordeaux→or, ombre chaude) */}
                <div className="frame-premium frame-premium-hover h-full rounded-xl2 p-6 shadow-warm transition-all duration-200 hover:-translate-y-1 hover:shadow-warm-lift">
                  <h3 className="font-display text-xl text-marine">{f.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-brume">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          {/* v2.2 (F7) : vidéo FA de la chaîne du Dr Amraoui (« FA Evolutive », vérifiée
              oEmbed — c'est celle que l'ancien site affichait sous « Les différentes formes
              de FA »). Façade cliquable : AUCUNE iframe chargée avant le clic.
              v2.3 (G3) : le carré natif n'est plus posé nu — carte lecteur 16:9 avec la
              vidéo letterboxée au centre sur sa propre vignette floutée, légende intégrée. */}
          <Reveal delay={0.1}>
            <div className="mx-auto mt-12 max-w-2xl">
              <YouTubeEmbed
                url="Np_L3jJuDiE"
                ratio="1/1"
                title="La fibrillation atriale, une maladie évolutive — chaîne du Dr Amraoui"
                caption="En vidéo : la FA, une maladie évolutive — chaîne YouTube du Dr Amraoui."
              />
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Treatments */}
      <Section className="bg-ivoire py-16 lg:py-20">
        <Container>
          <Reveal>
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <div className="flex justify-center"><Eyebrow center>Options thérapeutiques</Eyebrow></div>
              <h2 className="mt-5 text-3xl font-semibold text-marine">Du médicament à la guérison</h2>
            </div>
          </Reveal>
          <div className="mx-auto max-w-3xl space-y-4">
            {treatments.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.06}>
                {/* v2.4 (H1) : rangées neutres → frame-premium ; la carte accent (hot) garde son langage bordeaux */}
                <div className={`flex flex-col gap-4 rounded-xl2 p-6 transition-all duration-200 sm:flex-row sm:items-center ${t.hot ? 'border border-bordeaux/40 bg-bordeaux/[0.05] shadow-card' : 'frame-premium frame-premium-hover shadow-warm hover:-translate-y-0.5 hover:shadow-warm-lift'}`}>
                  <span className={`font-display text-xl font-semibold ${t.hot ? 'text-bordeaux' : 'text-or-patine'}`}>{t.n}</span>
                  <div className="flex-1">
                    <h3 className="font-display text-xl text-marine">{t.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-brume">{t.desc}</p>
                  </div>
                  {t.hot && (
                    <Button to="/traitements/ablation-catheter" variant="signal" className="shrink-0">
                      L’ablation
                    </Button>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <PageFaq path="/arythmies/fibrillation-atriale" />

      <InlineCTA title="Un bilan pour votre fibrillation atriale" sub="Consultation rapide · examens complets · prise en charge personnalisée" />

      <Section className="bg-ivoire pb-20">
        <Container>
          <p className="text-sm text-brume">
            À lire aussi :{' '}
            <Link to="/traitements/ablation-catheter" className="link-underline font-semibold text-bordeaux">Ablation par cathéter</Link>{' · '}
            <Link to="/montres-connectees-telesuivi" className="link-underline font-semibold text-bordeaux">Montres connectées</Link>
          </p>
        </Container>
      </Section>
    </>
  )
}
