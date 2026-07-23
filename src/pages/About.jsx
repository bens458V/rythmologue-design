import Seo, { physicianSchema } from '../components/ui/Seo'
import PageHero from '../components/ui/PageHero'
import { Container, Section, Reveal } from '../components/ui/primitives'
import InlineCTA from '../components/ui/InlineCTA'
import Timeline from '../components/ui/Timeline'
import RevealList from '../components/ui/RevealList'
import PortraitCard from '../components/ui/PortraitCard'
import ECGLine from '../components/brand/ECGLine'

// Chips institutions (v2.3, G6) — mêmes libellés et même langage que les badges de la
// home (cohérence) ; habitent l'espace sous la carte-portrait. Chrome, pas du contenu.
const institutions = ['LSE', 'Hôpital Américain', 'Columbia', 'Bordeaux']

// Corps de la bio en révélation progressive (revue CEO V2.1) : chapô + exergue restent
// visibles ; les paragraphes du corps deviennent des fiches à filet latéral qui s'ouvrent
// (langage cardio-check-up.com). Les <p> sont STRICTEMENT verbatim — seuls les intitulés de
// fiche (Parcours / Vision / Cardio Check-Up / Engagement) sont du chrome ajouté (toléré).
const bioSections = [
  {
    h: 'Parcours',
    body: (
      <p>Son parcours se distingue par une double expertise rare, alliant la médecine de pointe de l’arythmie à une vision plus globale des enjeux de santé. Diplômée en économie de la santé de la prestigieuse London School of Economics, elle intègre les enjeux de santé publique, d’efficience des soins et d’innovation à sa pratique clinique comme à son activité entrepreneuriale, portant ainsi un regard résolument international sur la médecine et l’organisation des soins cardiovasculaires.</p>
    ),
  },
  {
    h: 'Vision',
    body: (
      <p>Au-delà de son expertise technique, le Dr Amraoui place l’humain et l’écoute au cœur de sa pratique. Convaincue qu’une prise en charge rythmologique de pointe ne saurait se passer d’empathie et de pédagogie envers le patient, elle attache une attention particulière à accompagner chacun dans la compréhension de sa pathologie et de son parcours de soin.</p>
    ),
  },
  {
    h: 'Cardio Check-Up',
    body: (
      <p>En parallèle de son activité hospitalière, elle est la fondatrice et CEO de Cardio Check-Up, un centre dédié à la prévention cardiovasculaire et aux bilans personnalisés, illustrant son engagement pour une médecine proactive et accessible.</p>
    ),
  },
  {
    h: 'Engagement',
    body: (
      <p>Femme leader dans une sur-spécialité encore peu féminine, le Dr Amraoui s’engage activement pour la place des femmes en cardiologie interventionnelle, à travers la formation et l’inclusion des plus jeunes praticiens et des femmes dans cette discipline. Elle est également engagée sur le plan associatif, portant des valeurs de transmission et d’ouverture au sein de la communauté médicale.</p>
    ),
  },
]

const experiences = [
  { year: '2020 – Présent', name: 'Cardiologue et Rythmologue | Cheffe d’unité', institution: 'département de cardiologie et d’arythmie, Hôpital Américain de Paris' },
  { year: '2012 – 2016', name: 'Chef de clinique de Rythmologie', institution: 'Hôpital Haut-Lévêque, Pessac' },
  { year: '2012', name: 'Fellowship', institution: 'St Thomas’ Hospital, Londres' },
  { year: '2008 – 2012', name: 'Interne en Cardiologie et maladies cardio-vasculaires', institution: 'Université Bordeaux-Segalen' },
  { year: '2011', name: 'Fellowship', institution: 'Columbia Memorial Health Hospital, New York, NY' },
]

const diplomas = [
  { year: '2011', name: 'Diplôme interuniversitaire en Échographie cardiaque', institution: 'Université Bordeaux Segalen' },
  { year: '2012', name: 'Diplôme d’études supérieures spécialisées en cardiologie et maladies vasculaires', institution: 'Université Bordeaux Segalen' },
  { year: '2012', name: 'Doctorat en sciences médicales', institution: 'Université Bordeaux Segalen' },
  { year: '2014', name: 'Master 2 en sciences de la vie et de la santé', institution: 'Université Paris 7 – Diderot' },
  { year: '2015', name: 'Diplôme interuniversitaire en Rythmologie, stimulation et défibrillation cardiaque', institution: 'Université Bordeaux Segalen' },
  { year: '2021', name: 'Executive MSc in Health Economics, Outcomes and Management in Cardiovascular Sciences (MBA)', institution: 'London School of Economics and Political Science' },
]

export default function About() {
  return (
    <>
      <Seo path="/dr-sana-amraoui" title="Dr Sana Amraoui : parcours et expertise"
        description="Rythmologue interventionnelle, cheffe d'unité à l'Hôpital Américain de Paris, fondatrice de Cardio Check-Up, diplômée de la London School of Economics."
        schema={physicianSchema} />

      <PageHero
        crumbs={[{ label: 'À propos' }]}
        eyebrow="Le parcours"
        title="Une experte du rythme cardiaque, formée à Bordeaux, Londres, New York et à la LSE"
        answer="Le Dr Sana Amraoui est rythmologue interventionnelle et cheffe d’unité au département de cardiologie et d’arythmie à l’Hôpital Américain de Paris. Elle est aussi fondatrice et CEO de Cardio Check-Up."
      />

      {/* Bio — carte-portrait CCU (lot G) : la photo EST la carte ; nom/rôle en surimpression,
          et AU SURVOL/TAP le chapô monte depuis le bas (photo réduite en bandeau).
          v2.2 (F3) : un PANNEAU ENGLOBANT (fond commun + filet bordeaux→or traversant en
          tête) relie visuellement la carte-portrait et les fiches texte — le filet du
          panneau répond à celui de la carte photo ET aux filets latéraux des fiches.
          ⚠️ PAS d'overflow-hidden sur ce panneau : un ancêtre clippé tuerait le
          position:sticky du portrait (§7). */}
      <Section className="bg-ivoire py-20 lg:py-24">
        <Container>
          {/* v2.4 (H1/H6) : le panneau passe au frame-premium (--panel = équivalent opaque
              de l'ancien craie-soft/70 sur ivoire) + ombre chaude — toujours SANS
              overflow-hidden (sticky portrait, §7) ; le double-bg n'ajoute aucun wrapper. */}
          <div className="frame-premium frame-premium--panel relative rounded-xl2 p-5 shadow-warm sm:p-8 lg:p-10">
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-[3px] rounded-t-xl2 bg-gradient-to-r from-bordeaux via-or to-or/20"
            />
            {/* v2.3 (G6) « âme » : filigrane ECG or très discret en pied de panneau (motif
                signature, jamais sous le texte des fiches ouvertes grâce à l'opacité) +
                coin or bas-droit (écho des coins PhotoFrame). Panneau toujours SANS
                overflow-hidden (sticky portrait, §7) — le filigrane reste inset. */}
            {/* Div positionné (left+right) : ECGLine porte width="100%" — le poser
                directement en inset-x-8 serait sur-contraint et déborderait à droite. */}
            <div className="pointer-events-none absolute inset-x-8 bottom-4 text-or-patine opacity-[0.09]">
              <ECGLine variant="calm" height={72} strokeWidth={1} stroke="var(--color-or-patine)" />
            </div>
            <span aria-hidden className="pointer-events-none absolute bottom-4 right-4 h-7 w-7 border-b border-r border-or/45" />
            <div className="grid gap-9 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-12">
              {/* Sticky sur le GRID ITEM (containing block = piste pleine hauteur) ; Reveal à
                  l'intérieur, sinon son transform framer-motion casserait le position:sticky. */}
              <div className="lg:sticky lg:top-28">
                <Reveal>
                  {/* Le chapô vit DANS la carte (révélation visuelle) mais reste INTÉGRALEMENT
                      dans le DOM — <p> STRICTEMENT verbatim, aucune chaîne modifiée. */}
                  <PortraitCard
                    src="/dr_photo_2.jpeg"
                    alt="Dr Sana Amraoui, cardiologue rythmologue"
                    name="Dr Sana Amraoui"
                    role="Cardiologue · Rythmologue"
                  >
                    <p>
                      Le Dr Sana Amraoui est une cardiologue rythmologue reconnue, spécialisée dans la prise en charge des troubles du rythme cardiaque, et notamment de la fibrillation atriale et des ablations complexes. Elle occupe un rôle de premier plan en tant que cheffe d’unité au département de cardiologie et d’arythmie à l’Hôpital Américain de Paris, où elle développe des approches innovantes en rythmologie et en cardiologie interventionnelle, dont l’électroporation, technique de dernière génération dans le traitement de la fibrillation atriale.
                    </p>
                  </PortraitCard>
                  {/* Chips institutions (G6) — habitent l'ivoire sous le portrait, même
                      langage que la home. */}
                  <div className="mt-5 flex max-w-[380px] flex-wrap gap-2">
                    {institutions.map((b) => (
                      <span key={b} className="rounded-full border border-or/40 bg-or/10 px-3 py-1 font-sans font-medium text-2xs uppercase tracking-eyebrow text-or-patine">
                        {b}
                      </span>
                    ))}
                  </div>
                </Reveal>
              </div>
              <Reveal delay={0.1}>
                <div className="text-ardoise">
                  {/* Corps en révélation progressive : fiches à filet latéral qui s'ouvrent (langage
                      CCU), survol desktop conservé (lot F). Remontées en tête de colonne (chapô parti
                      dans la carte). Les <p> internes sont STRICTEMENT verbatim ; toujours dans le DOM. */}
                  <RevealList sections={bioSections} idPrefix="about-bio" serif variant="cards" hover />

                  {/* Exergue — reprise magazine d'une phrase forte DÉJÀ présente (paragraphe « Au-delà… »).
                      Reste VISIBLE (revue CEO V2.1). Seule duplication de texte tolérée sur About. */}
                  <figure className="exergue relative my-8 pl-9">
                    {/* Ancrage or (G6) : filet vertical qui prend le relais du « ornemental. */}
                    <span aria-hidden className="absolute bottom-1 left-[3px] top-14 w-px bg-gradient-to-b from-or/60 via-or/25 to-transparent" />
                    <blockquote className="font-display text-[1.5rem] font-normal italic leading-[1.35] text-bordeaux sm:text-[1.7rem]">
                      Au-delà de son expertise technique, le Dr Amraoui place l’humain et l’écoute au cœur de sa pratique.
                    </blockquote>
                    <span aria-hidden className="mt-4 block h-px w-14 bg-gradient-to-r from-or to-transparent" />
                  </figure>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Parcours — v2.5 (I4) : deux PANNEAUX CV premium (Diplômes | Expériences), rangées
          à hairlines or et colonne années (cf. Timeline.jsx). Côte à côte dès lg seulement
          (à 640-1024 deux panneaux seraient trop étroits pour la colonne années), empilés
          avant. Ordre exact conservé. */}
      <Section className="bg-sable py-16 lg:py-20">
        <Container>
          {/* v2.5.1 (J2) : plus de Reveal englobant — les panneaux sont statiques et ce
              sont leurs RANGÉES qui cascadent (Timeline anime en interne) ; un double
              fade+translate parent/enfant brouillerait le mouvement. */}
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
            <div className="h-full"><Timeline title="Diplômes" items={diplomas} /></div>
            <div className="h-full"><Timeline title="Expériences" items={experiences} /></div>
          </div>
          {/* v2.4 (H6) : la mention du jury (verbatim cliente INTOUCHABLE) n'est plus une
              note de bas de page grise — encadré fin filet or, nœud or en losange (écho des
              nœuds de timeline), phrase en Fraunces italique bordeaux. Alignée à gauche =
              au pied de la colonne Diplômes. Sobre : aucun texte ajouté, ornements en
              bordures/pseudo uniquement (textContent inchangé). */}
          <Reveal>
            <div className="relative mt-10 max-w-2xl rounded-card border border-or/45 bg-or/[0.07] px-5 py-4 sm:px-6">
              <span
                aria-hidden
                className="absolute -left-[5px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 bg-or shadow-[0_0_0_1px_rgb(var(--c-or-patine)/0.4)]"
              />
              <p className="font-display text-[1.0625rem] italic leading-relaxed text-bordeaux">Tous ses diplômes ont été obtenus avec la mention félicitations du jury.</p>
            </div>
          </Reveal>
        </Container>
      </Section>

      <InlineCTA title="Consulter le Dr Amraoui" />
    </>
  )
}
