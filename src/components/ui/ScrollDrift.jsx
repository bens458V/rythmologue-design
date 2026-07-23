import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Dérive latérale liée au scroll (polish v2.2, tâche F8 — réf. rythmopole.paris) :
 * une rangée de cartes glisse doucement en X pendant que la page défile.
 *
 * Implémentation volontairement minimale (listener scroll PASSIF + rAF + lecture
 * getBoundingClientRect) : AUCUN scroll-jacking possible (on ne fait que LIRE la
 * position), transform uniquement (compositor, perf), amplitude sobre.
 *
 * Désactivée sous `prefers-reduced-motion` ET en mobile/tablette (<1024px) :
 * aucun listener posé, rendu statique identique.
 */
export default function ScrollDrift({ children, from = -24, to = 24, className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const [desktop, setDesktop] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const sync = () => setDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const active = desktop && !reduce
  useEffect(() => {
    const el = ref.current
    if (!el || !active) return
    let raf = 0
    const update = () => {
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      // Progression 0→1 pendant la traversée du viewport (0 : bord haut de la rangée
      // au bas de l'écran · 1 : bord bas de la rangée au haut de l'écran).
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)))
      el.style.transform = `translateX(${(from + (to - from) * p).toFixed(1)}px)`
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
      el.style.transform = ''
    }
  }, [active, from, to])

  return (
    <div ref={ref} className={className} style={{ willChange: active ? 'transform' : undefined }}>
      {children}
    </div>
  )
}
