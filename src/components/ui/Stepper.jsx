import { useState, Children, isValidElement, Fragment } from 'react'
import { Reveal } from './primitives'
import { decorateParagraphs } from './LabeledProse'

/**
 * Frise cliquable (stepper) — réutilise le langage visuel des Timeline d'About (fil vertical
 * or→bordeaux + nœuds or) appliqué à des SÉQUENCES (types d'arythmie numérotés, déroulés
 * d'intervention). Chaque étape = un nœud + son intitulé ; le corps se révèle au clic.
 * Contenu TOUJOURS dans le DOM (repli visuel `.rv-panel`) → verbatim & GEO intacts.
 * @param sections [{ h, body, id? }]
 */

const toNodes = (body) => {
  if (body == null) return []
  if (Array.isArray(body)) return body
  if (isValidElement(body) && body.type === Fragment) return Children.toArray(body.props.children)
  // toArray même pour un nœud unique : clé stable → pas de warning « key » en dev.
  return Children.toArray([body])
}

export default function Stepper({ sections, idPrefix = 'step', serif = true }) {
  // Règle v2.2 : tout replié par défaut (aucune étape ouverte d'office).
  const [openSet, setOpenSet] = useState(() => new Set())
  const toggle = (i) =>
    setOpenSet((prev) => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })

  const proseCls = `${
    serif
      ? '[&_p]:font-sans [&_p]:text-[1.0625rem] [&_p]:leading-[1.75] [&_p]:text-ardoise'
      : '[&_p]:leading-relaxed [&_p]:text-ardoise'
  } [&_strong]:font-semibold [&_strong]:text-bordeaux [&_a]:font-semibold [&_a]:text-bordeaux [&_a]:underline [&_a]:decoration-or/60 [&_a]:underline-offset-2`

  return (
    <ol className="relative">
      {/* Fil vertical or → bordeaux, aligné sur le centre des nœuds (langage Timeline). */}
      <span aria-hidden className="absolute left-[7px] top-3 bottom-3 w-px bg-gradient-to-b from-or via-or/70 to-bordeaux" />
      {sections.map((s, i) => {
        const open = openSet.has(i)
        const panelId = `${idPrefix}-panel-${i}`
        const nodes = toNodes(decorateParagraphs(<>{toNodes(s.body)}</>))
        return (
          <li key={s.h} id={s.id} className="relative scroll-mt-28 pb-3 last:pb-0">
            <Reveal delay={i * 0.02}>
              {/* Nœud plein or + halo (identique aux Timeline About) */}
              <span
                aria-hidden
                className="absolute left-[7px] top-[1.55rem] z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-or shadow-[0_0_0_4px_rgb(var(--c-or)/0.18),0_0_0_1px_rgb(var(--c-or-patine)/0.45)]"
              />
              <h2 className="m-0 ml-8">
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={open}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left"
                >
                  <span className="block font-display text-lg leading-snug text-marine sm:text-xl">{s.h}</span>
                  <span className="rv-chevron shrink-0" aria-hidden />
                </button>
              </h2>
              <div id={panelId} className="rv-panel ml-8" data-open={open}>
                <div className="rv-inner">
                  <div className={`space-y-4 pb-5 ${proseCls}`}>{Children.toArray(nodes)}</div>
                </div>
              </div>
            </Reveal>
          </li>
        )
      })}
    </ol>
  )
}
