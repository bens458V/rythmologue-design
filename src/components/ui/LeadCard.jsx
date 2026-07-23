import { useState, useId, Children } from 'react'

/**
 * Chapô encadré + replié (polish v2.2, tâche F5) — pour les paragraphes d'intro « jetés
 * nus sur le fond » (ex. /traitements/ablation-catheter). Même langage visuel que les
 * cartes RevealList : carte ivoire, filet latéral bordeaux→or, extrait clampé (2 lignes)
 * + affordance « Lire » à chevron or.
 *
 * Verbatim & GEO intacts : le texte est TOUJOURS rendu dans le DOM — repli purement
 * visuel (`.rv-clamp` line-clamp sur le 1er nœud + `.rv-panel` grid-rows pour la suite),
 * rien n'est monté/démonté au clic.
 *
 * @param children  nœud(s) du chapô — <p> STRICTEMENT verbatim
 * @param label     affordance fermée (chrome), déf. « Lire »
 */
export default function LeadCard({ children, label = 'Lire', className = '' }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const nodes = Array.isArray(children) ? children : [children]
  const lead = nodes[0]
  const rest = nodes.slice(1)

  /* v2.4 (H1/H5) : l'état replié faisait « carte quelconque » — le cadre passe au
     frame-premium (bordure dégradée bordeaux→or, ombre chaude), le filet latéral est
     AFFIRMÉ (opacité 60 fermé → 100 ouvert) et l'affordance « Lire » est INTÉGRÉE au
     cadre : une hairline or fondue traverse le pied de carte et mène au bouton. */
  return (
    <div
      className={`frame-premium relative overflow-hidden rounded-xl2 shadow-warm ${
        open ? 'frame-premium--soft frame-premium--strong' : ''
      } ${className}`}
    >
      <span
        aria-hidden
        className={`absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-bordeaux to-or transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-60'
        }`}
      />
      <div className="px-5 py-5 sm:px-6 sm:py-6">
        <div id={panelId}>
          <div className={open ? '' : 'rv-clamp'}>{lead}</div>
          {rest.length > 0 && (
            <div className="rv-panel" data-open={open}>
              <div className="rv-inner">
                <div className="space-y-4 pt-4">{Children.toArray(rest)}</div>
              </div>
            </div>
          )}
        </div>
        <div className="mt-4 flex items-center gap-3">
          <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-transparent via-or/20 to-or/60" />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls={panelId}
            className="flex shrink-0 items-center gap-2 font-sans text-2xs font-medium uppercase tracking-eyebrow text-or-patine"
          >
            <span>{open ? 'Réduire' : label}</span>
            <span className="rv-chevron" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  )
}
