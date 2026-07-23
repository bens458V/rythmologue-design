import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/**
 * "Le tracé vivant" — the signature element (DESIGN_PLAN §G).
 * A single teal hairline that draws one rhythm sweep on entry.
 *   variant="calm"      regular sinus rhythm (reassurance sections)
 *   variant="irregular" fibrillation-like chaos (when introducing a condition)
 *   variant="resolved"  sinus → fibrillation → sinus retrouvé (3 phases, cf. légende home)
 * Honours prefers-reduced-motion by rendering the trace static.
 */

export const BASE = 60
export const W = 1200

// one regular PQRST beat, relative commands, ~200px wide
const beat = 'h44 l9,-5 9,5 h8 l5,15 l7,-40 l7,34 l6,-10 h10 q9,-13 18,0 h26'
// a chaotic FA segment — irregular, fast, low-amplitude tremor.
// dy net = 0 sur le segment (∑dy = 0) → aucune dérive verticale quand il est
// répété : le tracé reste centré sur BASE et ne sort plus du viewBox par le haut.
const fib =
  'l10,-8 8,14 9,-16 7,18 10,-20 8,16 9,-6 7,10 10,-18 8,8 9,-12 7,16 10,-10 8,6 9,-14 7,16'

// Bornes des 3 phases du path `resolved` en fraction de sa largeur (2 beats ≈ 298px,
// 4 fib ≈ 544px, 2 beats ≈ 298px sur 1140px) — utilisées par EcgSignature pour caler
// le dégradé d'intensité or phase par phase.
export const RESOLVED_PHASES = { fibStart: 298 / 1140, fibEnd: 842 / 1140 }

export function buildPath(variant) {
  let d = `M0,${BASE} `
  if (variant === 'irregular') {
    for (let i = 0; i < 7; i++) d += fib + ' '
  } else if (variant === 'resolved') {
    // v2.3 (G1) : le tracé raconte VRAIMENT les 3 phases promises par la légende home —
    // rythme sinusal propre → fibrillation chaotique → rythme sinusal retrouvé.
    // (Avant : 4×fib + 4×beat = il COMMENÇAIT en pleine FA et n'avait que 2 phases.)
    for (let i = 0; i < 2; i++) d += beat + ' '
    for (let i = 0; i < 4; i++) d += fib + ' '
    for (let i = 0; i < 2; i++) d += beat + ' '
  } else {
    for (let i = 0; i < 6; i++) d += beat + ' '
  }
  return d.trim()
}

export default function ECGLine({
  variant = 'calm',
  className = '',
  stroke = 'var(--petrole)',
  height = 90,
  loop = false,
  strokeWidth = 2,
}) {
  const reduce = useReducedMotion()
  const d = buildPath(variant)
  // Dégradé de stroke qui fait « mourir » le tracé en fondu à gauche ET à droite
  // (au lieu d'une coupe nette). gradientUnits par défaut = objectBoundingBox → les
  // arrêts 0/1 tombent pile sur les extrémités du path, quelle que soit sa largeur.
  const rawId = useId()
  const fadeId = `ecg-fade-${rawId.replace(/[:]/g, '')}`
  const strokeRef = `url(#${fadeId})`

  return (
    <svg
      className={className}
      viewBox={`0 0 ${W} 120`}
      width="100%"
      height={height}
      fill="none"
      preserveAspectRatio="none"
      role="img"
      aria-label="Tracé électrocardiographique"
    >
      <defs>
        <linearGradient id={fadeId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: stroke, stopOpacity: 0 }} />
          <stop offset="0.09" style={{ stopColor: stroke, stopOpacity: 1 }} />
          <stop offset="0.91" style={{ stopColor: stroke, stopOpacity: 1 }} />
          <stop offset="1" style={{ stopColor: stroke, stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      {/* faint baseline */}
      <line x1="0" y1={BASE} x2={W} y2={BASE} stroke="currentColor" strokeOpacity="0.08" />
      {reduce ? (
        <path d={d} stroke={strokeRef} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <motion.path
          d={d}
          stroke={strokeRef}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.3 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: !loop, margin: '-40px' }}
          transition={{
            pathLength: { duration: 2.4, ease: [0.4, 0, 0.2, 1], repeat: loop ? Infinity : 0, repeatDelay: 1.2 },
            opacity: { duration: 0.4 },
          }}
        />
      )}
    </svg>
  )
}
