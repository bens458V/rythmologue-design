import Seo from '../components/ui/Seo'
import PageHero from '../components/ui/PageHero'
import { Container, Section, Reveal } from '../components/ui/primitives'
import InlineCTA from '../components/ui/InlineCTA'
import { faqGroups as groups, faqSchemaFor } from '../data/faq'

const schema = faqSchemaFor(groups.flatMap((g) => g.items))

export default function Faq() {
  return (
    <>
      <Seo path="/faq" title="FAQ : questions sur le rythme cardiaque"
        description="Un trouble du rythme cardiaque, ou arythmie, correspond à toute anomalie de la fréquence, de la régularité ou de l’origine de l’activité électrique du cœur."
        schema={schema} />

      <PageHero
        crumbs={[{ label: 'FAQ' }]}
        eyebrow="Questions fréquentes"
        title="FAQ – Rythmologie"
        answer="En avoir le cœur net : les réponses aux questions que les patients posent le plus souvent."
      />

      <Section className="bg-craie py-16 lg:py-20">
        <Container className="max-w-3xl">
          {groups.map((g, gi) => (
            <Reveal key={g.cat} delay={gi * 0.05}>
              <div className="mt-16 first:mt-0">
                {/* Rupture de chapitre : intertitre un cran au-dessus des eyebrows + filet or
                    pleine largeur + grand espace au-dessus → on sent qu'on change de section. */}
                <div className="mb-6">
                  <p className="font-sans text-xs font-semibold uppercase tracking-eyebrow text-or-patine">{g.cat}</p>
                  <span aria-hidden className="mt-3 block h-px w-full bg-gradient-to-r from-or/70 via-or/35 to-transparent" />
                </div>
                <div className="divide-y divide-ardoise/10 border-b border-ardoise/10">
                  {g.items.map((f, ii) => (
                    <details key={f.q} open={gi === 0 && ii === 0} className="group [&::-webkit-details-marker]:hidden">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-sans text-lg font-semibold text-marine transition-colors hover:text-bordeaux sm:text-xl [&::-webkit-details-marker]:hidden">
                        {f.q}
                        <span className="mt-1 shrink-0 text-xl leading-none text-bordeaux transition-transform duration-300 group-open:rotate-45" aria-hidden>+</span>
                      </summary>
                      <p className="pb-5 font-sans text-[1.0625rem] leading-[1.75] text-ardoise">{f.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </Container>
      </Section>

      <InlineCTA />
    </>
  )
}
