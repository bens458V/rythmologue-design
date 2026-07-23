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

      <Section className="bg-ivoire py-16 lg:py-20">
        <Container className="max-w-3xl">
          {groups.map((g, gi) => (
            <Reveal key={g.cat} delay={gi * 0.05}>
              {/* mt-20 conditionné à l'INDEX (pas `first:`) : chaque catégorie étant seule
                  dans son propre <Reveal>, `first:mt-0` s'appliquait à TOUTES (chacune est
                  first-child de son wrapper) → marge annulée partout. D'où le tassement. */}
              <div className={gi > 0 ? 'mt-20' : ''}>
                {/* Rupture de chapitre : titre de catégorie en Fraunces marine, un cran AU-DESSUS
                    des questions (Inter semibold) → on repère les chapitres en scannant la page.
                    Grand espace AVANT (mt-20), filet or, puis espace net APRÈS avant la 1ère Q. */}
                <div className="mb-9">
                  <h2 className="font-display text-2xl font-semibold text-marine sm:text-[1.75rem]">{g.cat}</h2>
                  <span aria-hidden className="mt-4 block h-px w-full bg-gradient-to-r from-or/70 via-or/35 to-transparent" />
                </div>
                {/* v2.4 (H1) : hairlines OR (fin des filets gris neutres) — écho du filet or de chapitre. */}
                <div className="divide-y divide-or/25 border-b border-or/30">
                  {g.items.map((f, ii) => (
                    <details key={f.q} className="group [&::-webkit-details-marker]:hidden">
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
