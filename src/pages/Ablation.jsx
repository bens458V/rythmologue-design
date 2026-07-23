import Seo from '../components/ui/Seo'
import PageHero from '../components/ui/PageHero'
import { Container, Section, Eyebrow, Reveal } from '../components/ui/primitives'
import InlineCTA from '../components/ui/InlineCTA'
import PhotoFrame from '../components/ui/PhotoFrame'
import PulseMarker from '../components/brand/PulseMarker'
import RevealList from '../components/ui/RevealList'
import EcgRail from '../components/ui/EcgRail'
import PageFaq from '../components/ui/PageFaq'
import YouTubeEmbed from '../components/ui/YouTubeEmbed'
import LeadCard from '../components/ui/LeadCard'
import ScrollDrift from '../components/ui/ScrollDrift'
import { energies, treatmentVideos } from '../data/content'

// 2 vidéos existantes de la Dr, pertinentes pour l'ablation (comprendre l'ablation + électroporation).
const ablationVideos = treatmentVideos.slice(0, 2)

const procSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalProcedure',
  name: 'Ablation par cathéter',
  procedureType: 'https://schema.org/PercutaneousProcedure',
  howPerformed:
    'Intervention mini-invasive neutralisant l’activité électrique anormale du muscle cardiaque par radiofréquence, cryoablation ou électroporation.',
  bodyLocation: 'Cœur',
}

/* Prose clinique verbatim, structurée en sections (aucune chaîne modifiée).
   Rendue en accordéon : contenu TOUJOURS présent dans le DOM (GEO). */
const ABL_SECTIONS = [
  {
    h: 'Historique de l’ablation',
    body: (
      <>
        <p>Les premières techniques d’ablation par cathéter ont été développées en France dès 1992. Depuis, cette discipline n’a cessé de progresser, portée par des avancées technologiques majeures en matière de cartographie électro-anatomique et de sources d’énergie, faisant de la France un pionnier mondial de la rythmologie interventionnelle.</p>
        <p>Le principe fondamental de l’ablation demeure inchangé : neutraliser, par la délivrance d’énergie ciblée, l’activité électrique anormale au sein des zones du muscle cardiaque responsables de l’arythmie, qu’il s’agisse d’un foyer ectopique, d’une voie accessoire, ou d’un circuit de réentrée. L’ablation constitue aujourd’hui le traitement curatif de référence de nombreuses arythmies, notamment le flutter atrial commun, les tachycardies supraventriculaires, et la fibrillation atriale.</p>
        <p>Cette intervention est réalisée à l’échelle mondiale au sein de plateaux techniques hautement spécialisés, dans des centres de soins accrédités, telles que l’Hôpital Américain de Paris, par des rythmologues interventionnels. En France, le développement de nouvelles technologies pour le traitement des troubles du rythme cardiaque reste une priorité constante, avec pour objectif d’améliorer l’efficacité, la sécurité, et le confort de prise en charge des patients.</p>
      </>
    ),
  },
  {
    h: 'Les 3 principales énergies en rythmologie interventionnelle',
    body: (
      <>
        <p><strong>La cryoablation.</strong> Il s’agit du traitement de l’arythmie par le froid (environ -70°C), utilisé historiquement pour certaines arythmies telles que la fibrillation atriale paroxystique. Cette technique ne permet pas la réalisation d’une cartographie électrique fine du cœur, ce qui la rend aujourd’hui largement obsolète et peu adaptée au traitement des arythmies plus complexes, telles que la fibrillation atriale persistante ou les arythmies ventriculaires, pour lesquelles une cartographie 3D précise est indispensable.</p>
        <p><strong>L’ablation par radiofréquence.</strong> Il s’agit du traitement de l’arythmie par la chaleur, permettant d’inactiver les zones pathologiques du cœur par un effet thermique lésionnel contrôlé. Cette technique s’appuie sur un système de cartographie électro-anatomique 3D, permettant la réalisation d’une carte électrique précise de la cavité cardiaque traitée. Cette cartographie avancée permet de visualiser et de localiser avec exactitude les zones de dysfonctionnement électrique, guidant ainsi l’ablation de façon personnalisée. Elle est particulièrement indiquée lorsqu’une arythmie organisée est associée (flutter atrial, tachycardie atriale), dont la cartographie précise et le traitement nécessitent cette approche. L’utilisation de la cartographie 3D améliore significativement l’efficacité du traitement tout en réduisant les risques de complications, et permet en outre de traiter, dans le même temps opératoire, un éventuel circuit organisé associé.</p>
        <p><strong>L’électroporation : la technologie de référence.</strong> Il s’agit du traitement de l’arythmie par champ électrique pulsé à haute tension, permettant d’inactiver de façon sélective les zones arythmogènes du cœur. Cette méthode non thermique agit de manière ciblée sur le tissu myocardique, tout en limitant considérablement les effets sur les structures cardiaques et extracardiaques environnantes (œsophage, nerf phrénique, veines pulmonaires). L’efficacité et la sécurité de cette technique ont été démontrées par de nombreuses études cliniques, en faisant aujourd’hui la référence pour le traitement de la fibrillation atriale, y compris dans ses formes persistantes, notamment complexes.</p>
        <p>La Dr Amraoui est spécialisée dans cette approche innovante d’ablation par électroporation 3D, et prend en charge les arythmies complexes, y compris les formes persistantes de fibrillation atriale et les circuits organisés associés, au sein d’une prise en charge interventionnelle personnalisée et à la pointe de l’innovation technologique. En fonction du type d’arythmie et des comorbidités du patient, une hospitalisation ambulatoire est souvent proposée, permettant une prise en charge plus rapide et un retour à domicile le jour même.</p>
        <p>Pour plus d’informations, vous pouvez consulter les <a href="https://www.sfcardio.fr/publication/tachycardie-ou-une-anomalie-electrique-par-ablation-endocavitaire" target="_blank" rel="noopener noreferrer">consentements de la Société Française de Cardiologie (SFC) sur l’ablation</a>.</p>
      </>
    ),
  },
]

export default function Ablation() {
  return (
    <>
      <Seo path="/traitements/ablation-catheter" title="Ablation par cathéter : radiofréquence, cryo, électroporation"
        description="L'ablation par cathéter est le traitement de référence des arythmies. Comparatif des 3 énergies : radiofréquence, cryoablation et électroporation."
        schema={procSchema} />

      <PageHero
        variant="irregular"
        crumbs={[{ label: 'Traitements', href: '/traitements' }, { label: 'Ablation par cathéter' }]}
        eyebrow="Traitements · Rythmologie interventionnelle"
        title="L’ablation par cathéter : le traitement de référence des arythmies"
        answer="L’ablation par cathéter est une intervention mini-invasive qui neutralise les zones du muscle cardiaque où se produisent les courts-circuits électriques. Proposée en première intention pour de nombreuses arythmies, elle se pratique dans des structures accréditées comme l’Hôpital Américain de Paris, par le Dr Amraoui."
      />

      {/* Corps clinique — v2.2 (F5) : le chapô n'est plus « jeté nu sur le fond », il est
          ENCADRÉ (LeadCard, même langage que les cartes) et REPLIÉ par défaut (extrait
          clampé + « Lire »). Texte STRICTEMENT verbatim, toujours dans le DOM. Puis les
          2 sections ABL_SECTIONS en rangées repliées. Split prose ↔ rail ECG sticky. */}
      <Section className="bg-ivoire py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,40rem)_1fr] lg:gap-16">
            <div className="min-w-0">
              <Reveal>
                <LeadCard>
                  <p className="font-sans text-[1.125rem] leading-[1.75] text-ardoise">L’ablation par cathéter constitue aujourd’hui le traitement de référence de la grande majorité des arythmies cardiaques. Cette intervention mini-invasive, réalisée par voie endovasculaire, peut être proposée en première intention pour de nombreux troubles du rythme, offrant une alternative curative plus durable aux traitements médicamenteux, et permettant notamment de s’affranchir des effets indésirables sur le long terme des traitements anti-arythmiques.</p>
                </LeadCard>
              </Reveal>
              <div className="mt-8">
                <RevealList sections={ABL_SECTIONS} idPrefix="abl" serif variant="flat" />
              </div>
            </div>
            <EcgRail />
          </div>
        </Container>
      </Section>

      <Section className="bg-sable py-16">
        <Container className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <Reveal>
            <div className="space-y-5 text-ardoise">
              <p className="font-display text-2xl text-marine">Neutraliser le court-circuit, restaurer le rythme.</p>
              <p className="leading-relaxed">
                Le principe : localiser puis inactiver les zones spécifiques du tissu cardiaque
                responsables de l’arythmie. Les premières techniques ont été développées au CHU de
                Bordeaux dès 1992 (flutter atrial), puis étendues à la fibrillation atriale à la
                fin des années 1990.
              </p>
              <p className="leading-relaxed">
                Aujourd’hui, l’ablation est réalisée à l’échelle mondiale dans des centres
                d’expertise, avec une cartographie anatomique du cœur en trois dimensions qui
                guide le geste au millimètre.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-xl2 border border-bordeaux/20 bg-bordeaux/[0.04] p-7 shadow-card">
              <p className="flex items-center gap-3 font-sans font-medium text-2xs uppercase tracking-eyebrow text-bordeaux">
                <span className="h-px w-6 bg-or/60" aria-hidden />Cartographie 3D
              </p>
              <p className="mt-4 leading-relaxed text-ardoise">
                Une carte électrique et anatomique de la cavité traitée permet de visualiser et de
                localiser précisément les zones de dysfonctionnement, gage d’efficacité et de
                sécurité.
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-ivoire py-12 lg:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
            <Reveal>
              <PhotoFrame ratio="4/3" src="/ablation-eplab.png" alt="Salle d’électrophysiologie avec cartographie 3D du cœur" label="Salle d’électrophysiologie · cartographie 3D" />
            </Reveal>
            <Reveal delay={0.1}>
              <div>
                <Eyebrow>En salle d’électrophysiologie</Eyebrow>
                <h2 className="mt-4 text-3xl font-semibold text-marine">Une plateforme technologique de pointe</h2>
                <p className="mt-4 leading-relaxed text-ardoise">
                  Chaque geste est guidé par une cartographie tridimensionnelle du cœur, dans un
                  centre d’expertise accrédité, l’Hôpital Américain de Paris.
                </p>
                <ul className="mt-6 space-y-2.5">
                  <li className="flex items-start gap-3 text-ardoise"><PulseMarker /> Cartographie 3D en temps réel</li>
                  <li className="flex items-start gap-3 text-ardoise"><PulseMarker /> Centre d’expertise accrédité</li>
                  <li className="flex items-start gap-3 text-ardoise"><PulseMarker /> Geste mini-invasif, guidé au millimètre</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section className="bg-sable py-16 lg:py-20">
        <Container>
          <Reveal>
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <div className="flex justify-center"><Eyebrow center>Les 3 énergies</Eyebrow></div>
              <h2 className="mt-5 text-3xl font-semibold text-marine">Chaleur, froid ou champ électrique</h2>
            </div>
          </Reveal>
          {/* v2.2 (F8) : la rangée des 3 énergies dérive doucement en X pendant le scroll
              (desktop uniquement, reduced-motion respecté, transform only, zéro jacking). */}
          <ScrollDrift from={28} to={-28} className="grid gap-4 md:grid-cols-3">
            {energies.map((e, i) => (
              <Reveal key={e.name} delay={i * 0.1}>
                {/* v2.4 (H1) : bord gris → frame-premium ; la carte badge (électroporation) garde son accent bordeaux */}
                <div className={`flex h-full flex-col rounded-xl2 p-7 transition-all duration-200 ${e.badge ? 'border border-bordeaux/40 bg-bordeaux/[0.05] shadow-card' : 'frame-premium frame-premium-hover shadow-warm hover:-translate-y-1 hover:shadow-warm-lift'}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-semibold text-or-patine">0{i + 1}</span>
                    {e.badge && <span className="rounded-full bg-bordeaux/12 px-2.5 py-1 text-2xs font-semibold text-bordeaux">{e.badge}</span>}
                  </div>
                  <h3 className="mt-4 font-display text-2xl text-marine">{e.name}</h3>
                  <p className="mt-1 font-sans font-medium text-xs text-or-patine">{e.by}</p>
                  <p className="mt-4 text-sm leading-relaxed text-brume">{e.desc}</p>
                </div>
              </Reveal>
            ))}
          </ScrollDrift>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-reading text-sm text-brume">
              Réf. : <a className="link-underline font-semibold text-bordeaux" href="https://www.sfcardio.fr/publication/tachycardie-ou-une-anomalie-electrique-par-ablation-endocavitaire" target="_blank" rel="noopener noreferrer">Consentements SFC sur l’ablation</a>.
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-ivoire py-16 lg:py-20">
        <Container>
          <Reveal>
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <div className="flex justify-center"><Eyebrow center>En vidéo</Eyebrow></div>
              <h2 className="mt-5 text-3xl font-semibold text-marine">L’ablation & l’électroporation, en images</h2>
            </div>
          </Reveal>
          {/* grid-cols-1 explicite = minmax(0,1fr) : évite le débordement mobile dû au
              min-content des titres nowrap de la barre lecteur. */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* v2.3 (G2) : carte lecteur encadrée — barre de titre (métadonnées réelles
                oEmbed) + légende intégrée à la carte. */}
            {ablationVideos.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <YouTubeEmbed url={v.url} title={v.title} captionTitle={v.title} caption={v.desc} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <PageFaq path="/traitements/ablation-catheter" />

      <InlineCTA title="Discuter d’une ablation" sub="Évaluation de votre arythmie et de la meilleure stratégie thérapeutique" />
    </>
  )
}
