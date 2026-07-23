import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

/**
 * Parcours — v2.6 (K1) : les 2 panneaux CV symétriques (v2.5 I4) devenaient « slide de
 * soutenance » (retour Bens). Refonte en UNE composition éditoriale asymétrique, façon
 * CV premium de presse :
 *  - années en MANCHETTE dans la marge gauche (display semibold bordeaux, alignées à
 *    droite contre une colonne vertébrale or qui se dessine au scroll) ;
 *  - rangées ultra-compactes une-ligne : intitulé (display, marine) suivi de
 *    l'institution en caption or dans le même flux de ligne, hairline or entre rangées ;
 *  - les labels Diplômes / Expériences quittent l'eyebrow de panneau pour des NOTES DE
 *    MARGE (petites capitales dans la colonne des années, filet or filant à droite) ;
 *  - la mention jury (verbatim cliente INTOUCHABLE) clôt la composition dans le flux :
 *    ligne italique bordeaux alignée au texte, précédée d'un court filet or — la
 *    signature de la section, plus aucun encadré ni losange (v2.4 H6 retiré) ;
 *  - la composition est bornée (max-w) et laisse respirer la droite = asymétrie
 *    assumée, plus de blocs jumeaux.
 * Animation : cascade v2.5.1 conservée/adaptée (rangées fade + translate-y en stagger
 * CONTINU sur les deux flux, hairlines qui se dessinent, spine scaleY) ;
 * `prefers-reduced-motion` → tout statique.
 * ORDRE VERBATIM STRICT : chaque flux garde son ordre (Diplômes puis Expériences,
 * mêmes nœuds texte, même ordre DOM) ; la mention jury passe en prop `closing` mais la
 * chaîne vit toujours dans About.jsx, au mot près. Hairlines/spine = spans aria-hidden.
 * @param flows   [{ label, items: [{ year, name, institution }] }]
 * @param closing phrase de clôture (mention jury) — rendue telle quelle
 */
export default function Timeline({ flows, closing }) {
  const reduce = useReducedMotion()
  const inView = { viewport: { once: true, margin: '-40px' } }
  // Compteur de rangée GLOBAL aux deux flux : une seule cascade continue (deux cascades
  // parallèles re-liraient « deux panneaux »). Plafonné pour rester vif en fin de liste.
  let row = 0
  const delay = (i) => Math.min(i * 0.055, 0.5)

  return (
    <div className="relative max-w-[52rem]">
      {/* Colonne vertébrale — marge | contenu. Se dessine du haut vers le bas. */}
      {reduce ? (
        <span aria-hidden className="absolute bottom-2 left-[8.5rem] top-1 hidden w-px bg-gradient-to-b from-bordeaux/40 via-or/45 to-or/10 sm:block" />
      ) : (
        <motion.span
          aria-hidden
          className="absolute bottom-2 left-[8.5rem] top-1 hidden w-px origin-top bg-gradient-to-b from-bordeaux/40 via-or/45 to-or/10 sm:block"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          transition={{ duration: 1.4, ease }}
          {...inView}
        />
      )}

      {flows.map((flow, f) => (
        <div key={flow.label} className={f > 0 ? 'mt-10' : ''}>
          {/* Note de marge — remplace l'eyebrow de panneau. En marge à droite ≥sm
              (manchette), petites capitales + filet or filant dans la colonne contenu. */}
          <div className="sm:grid sm:grid-cols-[8.5rem_1fr] sm:items-center">
            <p className="flex items-center gap-3 font-sans text-2xs font-medium uppercase tracking-eyebrow text-or-patine sm:block sm:pr-6 sm:text-right">
              <span className="h-px w-6 bg-or/60 sm:hidden" aria-hidden />
              {flow.label}
            </p>
            {reduce ? (
              <span aria-hidden className="hidden h-px bg-gradient-to-r from-or/50 to-transparent sm:ml-6 sm:block" />
            ) : (
              <motion.span
                aria-hidden
                className="hidden h-px origin-left bg-gradient-to-r from-or/50 to-transparent sm:ml-6 sm:block"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: delay(row), ease }}
                {...inView}
              />
            )}
          </div>

          <ol className="mt-1.5">
            {flow.items.map((it, i) => {
              const d = delay(row++)
              const hairline =
                i > 0 &&
                (reduce ? (
                  <span aria-hidden className="block h-px bg-or/20 sm:ml-[10rem]" />
                ) : (
                  <motion.span
                    aria-hidden
                    className="block h-px origin-left bg-or/20 sm:ml-[10rem]"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 0.55, delay: d, ease }}
                    {...inView}
                  />
                ))
              const rowCls =
                'grid grid-cols-1 gap-y-0.5 rounded-card py-2.5 transition-colors duration-200 hover:bg-or/[0.06] sm:grid-cols-[8.5rem_1fr] sm:gap-y-0'
              const rowInner = (
                <>
                  {/* v2.8 (M3) : tailles +1 cran — Cormorant Garamond (typo CCU) a une
                      hauteur d'x plus petite que Source Serif 4, compensation optique. */}
                  <span className="font-display text-[0.9375rem] font-semibold leading-snug tracking-tight text-bordeaux sm:pr-6 sm:pt-[2px] sm:text-right">
                    {it.year}
                  </span>
                  <div className="min-w-0 sm:pl-6">
                    <h3 className="inline font-display text-[1.0625rem] font-medium leading-normal tracking-normal text-marine">{it.name}</h3>
                    {it.institution && (
                      <span className="ml-2 inline font-sans text-[0.6875rem] font-semibold uppercase leading-normal tracking-[0.12em] text-or-patine">
                        {it.institution}
                      </span>
                    )}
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
                      transition={{ duration: 0.5, delay: d, ease }}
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
      ))}

      {/* Clôture — mention jury dans le flux, alignée au texte des entrées : italique
          display bordeaux sous un court filet or. Signature de la section, sans boîte. */}
      {closing && (
        <div className="mt-9 sm:grid sm:grid-cols-[8.5rem_1fr]">
          <span aria-hidden className="hidden sm:block" />
          {reduce ? (
            <div className="sm:pl-6">
              <span aria-hidden className="mb-3 block h-px w-14 bg-gradient-to-r from-or to-transparent" />
              <p className="max-w-xl font-display text-[1.0625rem] italic leading-relaxed text-bordeaux">{closing}</p>
            </div>
          ) : (
            <motion.div
              className="sm:pl-6"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease }}
              {...inView}
            >
              <span aria-hidden className="mb-3 block h-px w-14 bg-gradient-to-r from-or to-transparent" />
              <p className="max-w-xl font-display text-[1.0625rem] italic leading-relaxed text-bordeaux">{closing}</p>
            </motion.div>
          )}
        </div>
      )}
    </div>
  )
}
