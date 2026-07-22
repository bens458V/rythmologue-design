import Seo, { physicianSchema } from '../components/ui/Seo'
import PageHero from '../components/ui/PageHero'
import { Container, Section, Reveal } from '../components/ui/primitives'
import InlineCTA from '../components/ui/InlineCTA'
import Timeline from '../components/ui/Timeline'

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

      {/* Bio — portrait détouré (colonne visuelle latérale, sticky) + prose */}
      <Section className="bg-craie py-20 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          {/* Sticky sur le GRID ITEM (containing block = piste pleine hauteur) ; Reveal à
              l'intérieur, sinon son transform framer-motion casserait le position:sticky. */}
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <img
                src="/about-amraoui-v2.png"
                alt="Dr Sana Amraoui, cardiologue rythmologue"
                className="mx-auto w-full max-w-sm"
              />
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="text-ardoise">
              {/* Chapô — 1er paragraphe traité en standfirst : Inter propre, corps plus grand,
                  interlignage généreux (aucune chaîne modifiée). Fraunces réservé aux titres. */}
              <p className="font-sans text-[1.2rem] font-normal leading-[1.65] text-marine sm:text-[1.35rem]">
                Le Dr Sana Amraoui est une cardiologue rythmologue reconnue, spécialisée dans la prise en charge des troubles du rythme cardiaque, et notamment de la fibrillation atriale et des ablations complexes. Elle occupe un rôle de premier plan en tant que cheffe d’unité au département de cardiologie et d’arythmie à l’Hôpital Américain de Paris, où elle développe des approches innovantes en rythmologie et en cardiologie interventionnelle, dont l’électroporation, technique de dernière génération dans le traitement de la fibrillation atriale.
              </p>

              {/* Corps — Inter propre, interligne généreux, couleur ardoise lisible,
                  espacement de paragraphes marqué. Le chapô reste plus grand. Verbatim inchangé.
                  (Fraunces réservé aux titres + exergue — feedback Maneesh v2.) */}
              <div className="mt-8 space-y-6 font-sans text-[1.0625rem] leading-[1.8] text-ardoise">
              <p>
                Son parcours se distingue par une double expertise rare, alliant la médecine de pointe de l’arythmie à une vision plus globale des enjeux de santé. Diplômée en économie de la santé de la prestigieuse London School of Economics, elle intègre les enjeux de santé publique, d’efficience des soins et d’innovation à sa pratique clinique comme à son activité entrepreneuriale, portant ainsi un regard résolument international sur la médecine et l’organisation des soins cardiovasculaires.
              </p>
              <p>
                Au-delà de son expertise technique, le Dr Amraoui place l’humain et l’écoute au cœur de sa pratique. Convaincue qu’une prise en charge rythmologique de pointe ne saurait se passer d’empathie et de pédagogie envers le patient, elle attache une attention particulière à accompagner chacun dans la compréhension de sa pathologie et de son parcours de soin.
              </p>
              <p>
                En parallèle de son activité hospitalière, elle est la fondatrice et CEO de Cardio Check-Up, un centre dédié à la prévention cardiovasculaire et aux bilans personnalisés, illustrant son engagement pour une médecine proactive et accessible.
              </p>

              {/* Exergue — reprise magazine d'une phrase forte DÉJÀ présente (paragraphe « Au-delà… »).
                  Seule duplication de texte tolérée sur About (contrainte verbatim). */}
              <figure className="exergue relative my-9 pl-9">
                <blockquote className="font-display text-[1.5rem] font-normal italic leading-[1.35] text-bordeaux sm:text-[1.7rem]">
                  Au-delà de son expertise technique, le Dr Amraoui place l’humain et l’écoute au cœur de sa pratique.
                </blockquote>
                <span aria-hidden className="mt-4 block h-px w-14 bg-gradient-to-r from-or to-transparent" />
              </figure>

              <p>
                Femme leader dans une sur-spécialité encore peu féminine, le Dr Amraoui s’engage activement pour la place des femmes en cardiologie interventionnelle, à travers la formation et l’inclusion des plus jeunes praticiens et des femmes dans cette discipline. Elle est également engagée sur le plan associatif, portant des valeurs de transmission et d’ouverture au sein de la communauté médicale.
              </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Parcours — deux frises (Diplômes | Expériences), empilées en mobile. Ordre exact conservé. */}
      <Section className="bg-craie-soft py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 sm:grid-cols-2 lg:gap-16">
            <Reveal><Timeline title="Diplômes" items={diplomas} /></Reveal>
            <Reveal delay={0.1}><Timeline title="Expériences" items={experiences} /></Reveal>
          </div>
          <Reveal>
            <p className="mt-10 text-sm text-brume">Tous ses diplômes ont été obtenus avec la mention félicitations du jury.</p>
          </Reveal>
        </Container>
      </Section>

      <InlineCTA title="Consulter le Dr Amraoui" />
    </>
  )
}
