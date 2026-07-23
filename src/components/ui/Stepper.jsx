import { useState, Children, isValidElement, Fragment } from 'react'
import { Reveal } from './primitives'
import { decorateParagraphs } from './LabeledProse'

/**
 * Séquence éditoriale ENCADRÉE (v2.7 L2, seul usage : types-tachycardie). L'ancienne
 * frise « fil vertical + nœuds ronds or » (v2.2) faisait puces PowerPoint et flottait
 * NUE sur le fond (retour Bens) : la liste vit désormais dans UNE carte frame-premium
 * (bordure dégradée bordeaux→or, ombre chaude) ; chaque étape est une rangée à
 * MANCHETTE — le numéro déjà présent dans le titre verbatim (« 1. Bradycardie ») est
 * détaché en colonne de marge (display semibold or, langage des années K1) par un
 * split purement VISUEL : deux <span> + le nœud espace d'origine, textContent
 * strictement identique. Hairlines or entre rangées, plus aucun rond plein.
 *
 * Révélation K2 (§19) : au repos TITRE SEUL ; extrait clampé 2 lignes au SURVOL
 * (pointeur fin) ou au FOCUS clavier (.st-row, cf. globals.css) ; le clic ouvre le
 * texte complet (état épinglé aria-expanded). Tactile : pas de survol → le premier
 * tap OUVRE directement. Contenu TOUJOURS dans le DOM (replis .rv-peek/.rv-panel
 * purement visuels) → verbatim & GEO intacts.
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
    <ol className="frame-premium overflow-hidden rounded-xl2 px-5 shadow-warm sm:px-7">
      {sections.map((s, i) => {
        const open = openSet.has(i)
        const panelId = `${idPrefix}-panel-${i}`
        const nodes = toNodes(decorateParagraphs(<>{toNodes(s.body)}</>))
        const lead = nodes[0]
        const rest = nodes.slice(1)
        // Manchette : « N. » détaché du titre. m = [tout, "N.", " ", "Intitulé"] ;
        // l'espace d'origine est re-rendu tel quel (nœud texte, ignoré par flex).
        const m = /^(\d+\.)( )(\S.*)$/s.exec(s.h)
        return (
          <li key={s.h} id={s.id} className="st-row scroll-mt-28 border-b border-or/25 last:border-b-0">
            <Reveal delay={i * 0.02}>
              <h2 className="m-0">
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={open}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-4 py-[1.15rem] text-left"
                >
                  {m ? (
                    <span className="flex min-w-0 items-baseline">
                      <span className="w-8 shrink-0 text-right font-display text-lg font-semibold leading-snug text-or-patine sm:text-xl">{m[1]}</span>
                      {m[2]}
                      <span className="min-w-0 pl-3 font-display text-lg leading-snug text-marine sm:text-xl">{m[3]}</span>
                    </span>
                  ) : (
                    <span className="block min-w-0 font-display text-lg leading-snug text-marine sm:text-xl">{s.h}</span>
                  )}
                  <span className="rv-chevron shrink-0" aria-hidden />
                </button>
              </h2>
              {/* Repli extrait (K2) : même structure que les cartes RevealList — extrait
                  clampé révélé au survol/focus, corps complet dans le rv-panel imbriqué.
                  Corps aligné sous l'intitulé (pl-11 = colonne manchette 2rem + pl-3),
                  ramené au bord sur mobile (colonne étroite). */}
              <div id={panelId} className={`rv-peek ${proseCls}`} data-open={open}>
                <div className="rv-peek-inner">
                  <div className="pb-5 sm:pl-11">
                    <div className={open ? '' : 'rv-clamp text-brume'}>{lead}</div>
                    {rest.length > 0 && (
                      <div className="rv-panel" data-open={open}>
                        <div className="rv-inner">
                          {/* Children.toArray = clés stables (decorateParagraphs clone sans clé) */}
                          <div className="space-y-4 pt-4">{Children.toArray(rest)}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          </li>
        )
      })}
    </ol>
  )
}
