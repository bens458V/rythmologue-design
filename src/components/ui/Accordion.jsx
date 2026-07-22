import { useState } from 'react'
import { Reveal } from './primitives'
import { decorateParagraphs } from './LabeledProse'

/**
 * Accordéon prose — pattern maison (PAS <details> : Chrome masque son contenu via
 * content-visibility, non surchargeable). GEO : `body` TOUJOURS rendu dans le DOM,
 * jamais monté au clic ; repli purement visuel (grid-rows 0fr↔1fr, cf. globals `.acc*`).
 * 1ʳᵉ section ouverte ; forcé déplié ≥1024px (desktop).
 * @param sections [{ h: string, body: ReactNode }]
 * @param serif  corps éditorial (Inter 17px, interligne généreux) — pages narratives ;
 *               false = Inter compact (légal). Fraunces réservé aux titres (feedback Maneesh v2).
 */
export default function Accordion({ sections, idPrefix = 'acc', serif = false }) {
  const pStyle = serif
    ? '[&_p]:font-sans [&_p]:text-[1.0625rem] [&_p]:leading-[1.75] [&_p]:text-ardoise'
    : '[&_p]:leading-relaxed [&_p]:text-ardoise'
  const [openSet, setOpenSet] = useState(() => new Set([0]))
  const toggle = (i) =>
    setOpenSet((prev) => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })
  return (
    <>
      {sections.map((s, i) => {
        const open = openSet.has(i)
        const panelId = `${idPrefix}-${i}`
        return (
          <Reveal key={s.h} delay={i * 0.03}>
            <div id={s.id} className="acc scroll-mt-28 border-b border-ardoise/10 last:border-b-0">
              <h2 className="m-0">
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={open}
                  aria-controls={panelId}
                  className="acc-trigger flex w-full items-center justify-between gap-4 py-5 text-left font-display text-2xl text-marine"
                >
                  <span className="block before:mb-3 before:block before:h-px before:w-8 before:bg-or/60 before:content-['']">{s.h}</span>
                  <span className="acc-chevron shrink-0 lg:hidden" aria-hidden />
                </button>
              </h2>
              <div id={panelId} className="acc-panel" data-open={open}>
                <div className="acc-panel-inner">
                  <div className={`pb-6 [&_p]:mt-4 [&_p:first-child]:mt-0 ${pStyle} [&_strong]:font-semibold [&_strong]:text-bordeaux [&_a]:font-semibold [&_a]:text-bordeaux [&_a]:underline [&_a]:decoration-or/60 [&_a]:underline-offset-2`}>
                    {decorateParagraphs(s.body)}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )
      })}
    </>
  )
}
