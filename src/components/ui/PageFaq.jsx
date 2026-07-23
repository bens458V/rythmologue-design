import { Link } from 'react-router-dom'
import { Container, Section, Reveal, Eyebrow } from './primitives'
import { pageFaq, faqSchemaFor } from '../../data/faq'

/**
 * Section FAQ par page (feedback Maneesh v2) — Q/R pertinentes piochées VERBATIM dans
 * les 20 de /faq (mapping `pageFaq`). Rendu <details> natif (contenu dans le DOM → GEO)
 * + schéma JSON-LD FAQPage propre à la page. La page /faq complète reste la référence.
 * @param path   clé de mapping (route de la page) — sélectionne les Q/R
 * @param items  liste {q,a} explicite (prioritaire sur path) pour les pages hors mapping
 */
export default function PageFaq({ path, items }) {
  const faqs = items || pageFaq[path]
  if (!faqs || faqs.length === 0) return null

  return (
    <Section className="bg-sable py-16 lg:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchemaFor(faqs)) }}
      />
      <Container className="max-w-3xl">
        <Reveal>
          <Eyebrow>Questions fréquentes</Eyebrow>
          <h2 className="mt-4 text-3xl font-semibold text-marine">Vos questions, nos réponses</h2>
        </Reveal>

        <Reveal delay={0.05}>
          {/* v2.4 (H1) : hairlines OR à la place des filets gris neutres. */}
          <div className="mt-8 divide-y divide-or/25 border-y border-or/30">
            {faqs.map((f, i) => (
              <details key={f.q} className="group [&::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-sans text-lg font-semibold text-marine transition-colors hover:text-bordeaux sm:text-xl [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="mt-1 shrink-0 text-xl leading-none text-bordeaux transition-transform duration-300 group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="pb-5 font-sans text-[1.0625rem] leading-[1.75] text-ardoise">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-8 text-sm text-brume">
            <Link to="/faq" className="link-underline font-semibold text-bordeaux">Voir toutes les questions fréquentes →</Link>
          </p>
        </Reveal>
      </Container>
    </Section>
  )
}
