import { useEffect, useState } from 'react'

/**
 * Sommaire sticky des pages longues (colonne visuelle latérale, desktop uniquement).
 * Réutilise les titres de section existants comme ancres ; surligne la section active
 * au scroll (IntersectionObserver). Aucun contenu inventé : ce sont les H2 de la page.
 * @param sections [{ h, id }]
 * @param sticky  self-sticky (true) — mettre `false` quand le sommaire est déjà
 *                empilé dans un bloc sticky parent (ex. sous une photo), pour
 *                éviter un sticky imbriqué qui se battrait sur le même offset.
 */
export default function SectionNav({ sections, className = '', sticky = true }) {
  const [active, setActive] = useState(sections[0]?.id)

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean)
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (vis[0]) setActive(vis[0].target.id)
      },
      { rootMargin: '-15% 0px -75% 0px', threshold: 0 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [sections])

  return (
    <nav aria-label="Sommaire" className={`hidden lg:block ${className}`}>
      {/* v2.2 : sommaire ENCADRÉ. v2.4 (H1) : la carte passe au frame-premium (bordure
          dégradée bordeaux→or, ombre chaude, coin or bas-droit écho PhotoFrame). Le sticky
          reste sur le wrapper interne — le frame ne rajoute AUCUN wrapper (double-bg). */}
      <div className={sticky ? 'sticky top-28' : ''}>
        <div className="frame-premium relative rounded-xl2 px-6 py-6 shadow-warm">
          <span aria-hidden className="pointer-events-none absolute bottom-3 right-3 h-6 w-6 border-b border-r border-or/40" />
          <p className="mb-4 flex items-center gap-3 font-sans text-2xs font-medium uppercase tracking-eyebrow text-or-patine">
            <span className="h-px w-6 bg-or/60" aria-hidden />Sommaire
          </p>
          <ul className="border-l border-or/30">
            {sections.map((s) => {
              const on = active === s.id
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={on ? 'true' : undefined}
                    className={`-ml-px block border-l-2 py-1.5 pl-4 text-sm leading-snug transition-colors ${on ? 'border-bordeaux font-semibold text-bordeaux' : 'border-transparent text-brume hover:text-ardoise'}`}
                  >
                    {s.h}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </nav>
  )
}
