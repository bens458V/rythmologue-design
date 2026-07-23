import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

/**
 * Parcours (Diplômes | Expériences) — panneau CV premium (v2.5 I4), densifié et animé
 * en v2.5.1 (J2, retour Bens « plus concis et animé ») :
 *  - DENSITÉ (le texte n'est PAS touché — typo/hiérarchie seulement) : intitulés
 *    text-base, institutions en caption 11px, années compactes (colonne 6rem ≥sm),
 *    paddings/interlignes resserrés — scan CV immédiat.
 *  - ANIMATION sobre, pattern Reveal existant (whileInView + once + marge) : rangées
 *    en apparition séquentielle (stagger 70 ms, fade + translate-y 12px), hairlines or
 *    qui se DESSINENT (scaleX origin-left), hover crème chaud léger par rangée.
 *    `prefers-reduced-motion` → tout statique (useReducedMotion, comme Reveal).
 * Conserve l'ORDRE EXACT des items et n'altère AUCUNE chaîne (année, intitulé,
 * institution — même ordre DOM, textContent identique ; hairlines = spans aria-hidden).
 * @param title label de colonne (ex. "Diplômes") — chrome existant, inchangé
 * @param items [{ year, name, institution }]
 */
export default function Timeline({ title, items }) {
  const reduce = useReducedMotion()
  const inView = { viewport: { once: true, margin: '-40px' } }
  return (
    <div className="frame-premium relative flex h-full flex-col rounded-xl2 px-4 pb-5 pt-5 shadow-warm sm:px-6 sm:pt-6">
      <span aria-hidden className="pointer-events-none absolute bottom-3 right-3 h-6 w-6 border-b border-r border-or/40" />
      <p className="mb-1 flex items-center gap-3 font-sans text-2xs font-medium uppercase tracking-eyebrow text-or-patine">
        <span className="h-px w-6 bg-or/60" aria-hidden />{title}
      </p>
      <ol>
        {items.map((it, i) => {
          const hairline =
            i > 0 &&
            (reduce ? (
              <span aria-hidden className="block h-px w-full bg-or/25" />
            ) : (
              <motion.span
                aria-hidden
                className="block h-px w-full origin-left bg-or/25"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.55, delay: i * 0.07, ease }}
                {...inView}
              />
            ))
          const rowCls =
            '-mx-2.5 grid gap-x-4 gap-y-0.5 rounded-card px-2.5 py-2.5 transition-colors duration-200 hover:bg-or/[0.07] sm:grid-cols-[6rem_1fr]'
          const rowInner = (
            <>
              <span className="pt-px font-display text-[0.8125rem] font-semibold leading-snug tracking-tight text-bordeaux">
                {it.year}
              </span>
              <div>
                <h3 className="font-display text-base font-medium leading-snug tracking-normal text-marine">{it.name}</h3>
                <p className="mt-0.5 font-sans text-[0.6875rem] font-semibold uppercase leading-snug tracking-[0.12em] text-or-patine">
                  {it.institution}
                </p>
              </div>
            </>
          )
          return (
            <li key={i}>
              {hairline}
              {reduce ? (
                <div className={rowCls}>{rowInner}</div>
              ) : (
                <motion.div
                  className={rowCls}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.07, ease }}
                  {...inView}
                >
                  {rowInner}
                </motion.div>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
