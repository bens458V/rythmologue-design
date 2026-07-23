import { useEffect, useId, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { buildPath, BASE, W, RESOLVED_PHASES } from './ECGLine'

/**
 * G1 (v2.3) — le tracé SIGNATURE du bandeau home « Du diagnostic à la correction du
 * rythme ». Trois phases lisibles (sinusal propre → FA chaotique → sinusal retrouvé,
 * path `resolved` d'ECGLine) DESSINÉES PROGRESSIVEMENT AU SCROLL : stroke-dashoffset
 * piloté par la position du tracé dans le viewport — même mécanique que ScrollDrift
 * (listener scroll PASSIF + rAF + getBoundingClientRect, on ne fait que LIRE : zéro
 * scroll-jacking, transform/attribut seulement).
 *
 * L'intensité de l'or suit les phases : or posé pendant le rythme initial, voilé
 * pendant la fibrillation, or clair éclatant quand l'ordre revient. Sobre par décision
 * équipe : aucune puce chiffrée, aucun label.
 *
 * `prefers-reduced-motion` → tracé statique complet, AUCUN listener posé.
 */
export default function EcgSignature({ className = '', height = 110, strokeWidth = 2 }) {
  const reduce = useReducedMotion()
  const pathRef = useRef(null)
  const d = buildPath('resolved')

  const rawId = useId()
  const gradId = `ecg-sig-${rawId.replace(/[:]/g, '')}`
  const { fibStart, fibEnd } = RESOLVED_PHASES

  useEffect(() => {
    const el = pathRef.current
    if (!el || reduce) return
    const total = el.getTotalLength()
    el.style.strokeDasharray = `${total}`
    let raf = 0
    const update = () => {
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 : le tracé entre par le bas du viewport · 1 : il a remonté les 3/4 de l'écran.
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)))
      el.style.strokeDashoffset = `${total * (1 - p)}`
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
      el.style.strokeDasharray = ''
      el.style.strokeDashoffset = ''
    }
  }, [reduce])

  return (
    <svg
      className={className}
      viewBox={`0 0 ${W} 120`}
      width="100%"
      height={height}
      fill="none"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        {/* Fondu d'extrémités + intensité or par phase (objectBoundingBox : les offsets
            suivent la largeur réelle du path). v2.8 (M2) : le tracé raconte désormais
            FA (moitié gauche) → rythme sinusal (moitié droite), cf. RESOLVED_PHASES —
            or voilé pendant la fibrillation, or clair éclatant quand l'ordre revient. */}
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="rgb(var(--c-or-dim))" stopOpacity="0" />
          <stop offset={fibStart + 0.04} stopColor="rgb(var(--c-or-dim))" stopOpacity="0.68" />
          <stop offset={fibEnd - 0.03} stopColor="rgb(var(--c-or-dim))" stopOpacity="0.68" />
          <stop offset={fibEnd + 0.03} stopColor="var(--color-or-clair)" stopOpacity="1" />
          <stop offset="0.95" stopColor="rgb(var(--c-or-bright))" stopOpacity="1" />
          <stop offset="1" stopColor="rgb(var(--c-or-bright))" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1="0" y1={BASE} x2={W} y2={BASE} stroke="var(--color-or-clair)" strokeOpacity="0.1" />
      <path
        ref={pathRef}
        d={d}
        stroke={`url(#${gradId})`}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
