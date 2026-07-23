import { useState, Children, isValidElement, Fragment } from 'react'
import { Reveal } from './primitives'
import { decorateParagraphs } from './LabeledProse'

/**
 * Liste de sections « repliées au premier regard » (revue CEO V2.1) — réduit
 * DRASTIQUEMENT le texte visible : chaque section = un point d'entrée (titre) + le
 * texte complet révélé au clic. Le contenu reste TOUJOURS dans le DOM (repli visuel
 * `.rv-peek`/`.rv-panel` grid-rows + `.rv-clamp` line-clamp) → verbatim & GEO intacts.
 *
 *  variant = 'cards' : cartes à filet or (langage cardio-check-up.com). v2.6 (K2) :
 *            TITRE SEUL au repos — l'extrait (1er paragraphe clampé 2 lignes) se révèle
 *            au SURVOL (pointeur fin) ou au FOCUS clavier (repli .rv-peek ~280 ms,
 *            instantané en reduced-motion via la règle globale) ; le clic ouvre le texte
 *            complet. TACTILE : pas de survol → le premier tap OUVRE directement
 *            (comportement unique documenté §19). Généralise la carte-portrait About.
 *  variant = 'flat'  : rangées éditoriales à filet, chevron or à droite (façon <details>
 *            premium) — titre seul, corps révélé au clic. Pour les longs paragraphes.
 *
 * @param sections [{ h, body, id? }]
 * @param serif  corps éditorial Inter 17px (pages narratives) ; false = Inter compact (légal).
 * @param face   'serif' = corps Source Serif 4 18px (About, voix autoritaire — K3) ; défaut Inter.
 */

const toNodes = (body) => {
  if (body == null) return []
  if (Array.isArray(body)) return body
  if (isValidElement(body) && body.type === Fragment) return Children.toArray(body.props.children)
  // toArray même pour un nœud unique : clé stable → pas de warning « key » en dev
  // quand ce tableau repasse dans un fragment (préexistant v2.1, corrigé v2.2).
  return Children.toArray([body])
}

export default function RevealList({ sections, idPrefix = 'rv', serif = true, variant = 'cards', face = 'sans' }) {
  // Règle v2.2 : TOUT replié par défaut, sur tous les breakpoints et pour toutes les
  // variantes — chaque section = un point d'entrée (titre + extrait clampé pour les cartes),
  // l'utilisateur choisit ce qu'il ouvre. Plus aucune section ouverte d'office.
  const [openSet, setOpenSet] = useState(() => new Set())
  const toggle = (i) =>
    setOpenSet((prev) => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })

  // v2.6 (K3) : face="serif" — corps en Source Serif 4 graisse texte (About : voix
  // éditoriale « authoritative », cohérence display/corps ; +1px et interligne resserré
  // pour la serif). Défaut 'sans' = Inter (pages cliniques : lisibilité médicale).
  const proseCls = `${
    face === 'serif'
      ? '[&_p]:font-display [&_p]:text-[1.1875rem] [&_p]:leading-[1.62] [&_p]:text-ardoise'
      : serif
        ? '[&_p]:font-sans [&_p]:text-[1.0625rem] [&_p]:leading-[1.75] [&_p]:text-ardoise'
        : '[&_p]:leading-relaxed [&_p]:text-ardoise'
  } [&_strong]:font-semibold [&_strong]:text-bordeaux [&_a]:font-semibold [&_a]:text-bordeaux [&_a]:underline [&_a]:decoration-or/60 [&_a]:underline-offset-2`

  const cards = variant === 'cards'

  // v2.4 (H1) : variante flat — hairlines OR (fin des filets gris neutres).
  return (
    <div className={cards ? 'space-y-4' : 'divide-y divide-or/25 border-y border-or/30'}>
      {sections.map((s, i) => {
        const open = openSet.has(i)
        const panelId = `${idPrefix}-panel-${i}`
        // Décore les <p> menés par un <strong> (picto + filet) ; no-op sur les composants (Simple).
        const nodes = toNodes(decorateParagraphs(<>{toNodes(s.body)}</>))
        const lead = nodes[0]
        const rest = nodes.slice(1)

        if (cards) {
          return (
            <Reveal key={s.h} delay={i * 0.03}>
              {/* v2.4 (H1) : carte au frame-premium (bordure dégradée bordeaux→or,
                  ombre chaude) — le bord neutre bordeaux/12 et l'ombre grise partent.
                  v2.6 (K2) : mode « TITRE SEUL » au repos — l'extrait clampé quitte
                  l'écran (repli .rv-peek) et se révèle au SURVOL (pointeur fin) ou au
                  FOCUS clavier ; le clic ouvre toujours le texte complet. Tactile : pas
                  de survol → le premier tap OUVRE directement (un seul comportement,
                  aucun double-tap). Le texte reste en permanence dans le DOM (GEO). */}
              <div
                id={s.id}
                className={`frame-premium rv-card scroll-mt-28 overflow-hidden rounded-xl2 shadow-warm ${
                  open ? 'frame-premium--soft frame-premium--strong' : ''
                }`}
              >
                <div className="relative">
                  <span
                    aria-hidden
                    className={`absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-bordeaux to-or transition-opacity duration-300 ${
                      open ? 'opacity-100' : 'opacity-60'
                    }`}
                  />
                  <h2 className="m-0">
                    <button
                      type="button"
                      onClick={() => toggle(i)}
                      aria-expanded={open}
                      aria-controls={panelId}
                      className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <span className="block min-w-0 font-display text-lg leading-snug text-marine sm:text-xl">{s.h}</span>
                      <span className="mt-1 flex shrink-0 items-center gap-2 font-sans text-2xs font-medium uppercase tracking-eyebrow text-or-patine">
                        <span className="hidden sm:inline">{open ? 'Réduire' : 'Lire'}</span>
                        <span className="rv-chevron" aria-hidden />
                      </span>
                    </button>
                  </h2>
                  {/* Repli extrait (K2) : grid-rows 0fr↔1fr, padding bas DANS l'inner
                      (carte fermée = zéro espace mort sous le titre). */}
                  <div id={panelId} className={`rv-peek ${proseCls}`} data-open={open}>
                    <div className="rv-peek-inner">
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6">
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
                </div>
              </div>
            </Reveal>
          )
        }

        // variant 'flat' — rangée éditoriale, titre seul + chevron or à droite.
        return (
          <Reveal key={s.h} delay={i * 0.03}>
            <div id={s.id} className="scroll-mt-28">
              <h2 className="m-0">
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={open}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="block font-display text-xl text-marine before:mb-3 before:block before:h-px before:w-8 before:bg-or/60 before:content-[''] sm:text-2xl">
                    {s.h}
                  </span>
                  <span className="rv-chevron shrink-0" aria-hidden />
                </button>
              </h2>
              <div id={panelId} className="rv-panel" data-open={open}>
                <div className="rv-inner">
                  <div className={`space-y-4 pb-6 ${proseCls}`}>{Children.toArray(nodes)}</div>
                </div>
              </div>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}
