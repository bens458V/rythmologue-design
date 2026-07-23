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

/* ═══ v2.8 (M2) — MORPHOLOGIE MÉDICALE (verdict Dr : l'ancien tracé « ne représente
   pas un rythme cardiaque » ; les segments `beat`/`fib` en zigzag sont RETIRÉS).
   Deux primitives crédibles, ondes ARRONDIES (quadratiques), jamais de ligne plate
   prolongée (asystolie interdite) :
   — CYCLE SINUSAL (120px, R-R constant) : onde P arrondie (bosse ~6px) → QRS fin
     (q discrète 7px, R haute 42px, s petite sous la ligne) → segment ST court →
     onde T arrondie (~8px) → repos court. ∑dy = 0 (aucune dérive verticale).
   — FIBRILLATION ATRIALE : AUCUNE onde P ; ligne de base = ondes f (petites
     oscillations arrondies serrées, amplitudes ET largeurs inégales, tables fixes
     déterministes) ; QRS fins et hauts (hauteur légèrement variable, comme en
     clinique) à intervalles R-R FRANCHEMENT irréguliers (ratios ≈ 0.7 / 1.3 /
     0.55 / 1.1 / 0.9 du R-R moyen) ; petite onde T arrondie après chaque QRS. */

// Cycle P-QRS-T complet — 120px : h12 · P(18) · h8 · QRS(16) · h10 · T(26) · h30.
const SINUS = 'h12 q9,-12 18,0 h8 l3,7 5,-49 5,48 3,-6 h10 q13,-17 26,0 h30 '
const SINUS_W = 120

// Ondes f — bosses quadratiques revenant à la ligne de base, hauteur/largeur inégales.
const F_AMP = [4, -3, 5, -2, 3, -5, 2, -4, 5, -3, 4, -2]
const F_W = [9, 7, 11, 8, 10, 7, 9, 12, 8, 10, 7, 9]
function fWaves(width, i0 = 0) {
  let d = ''
  let x = 0
  let i = i0
  while (x + 6 <= width) {
    const w = Math.min(F_W[i % F_W.length], width - x)
    const a = F_AMP[i % F_AMP.length]
    d += `q${w / 2},${-a} ${w},0 `
    x += w
    i += 1
  }
  if (x < width) d += `h${width - x} ` // reliquat < 6px, imperceptible
  return d
}

// Segment FA de largeur donnée : ondes f + QRS (R variable) + T, R-R irréguliers.
const RR = [74, 137, 58, 116, 95] // ratios ≈ 0.7 / 1.3 / 0.55 / 1.1 / 0.9 du moyen
const R_H = [47, 44, 50, 45, 48]
const QRS_T_W = 36 // QRS 16px + T 20px
function fibSegment(width) {
  let d = fWaves(28)
  let x = 28
  let i = 0
  while (x + QRS_T_W <= width) {
    const r = R_H[i % R_H.length]
    d += `l3,6 5,${-r} 5,${r - 1} 3,-5 q10,-13 20,0 `
    x += QRS_T_W
    const gap = Math.min(RR[i % RR.length] - QRS_T_W, width - x)
    if (gap > 0) {
      d += fWaves(gap, i * 3)
      x += gap
    }
    i += 1
  }
  if (x < width) d += fWaves(width - x, 7)
  return d
}

// Bornes de phase du path `resolved` (fraction de largeur) — demande Dr 23/07 :
// MOITIÉ GAUCHE = FA, MOITIÉ DROITE = rythme sinusal (avant/après traitement).
// Utilisées par EcgSignature pour caler l'intensité or (voilée en FA, claire après).
export const RESOLVED_PHASES = { fibStart: 0, fibEnd: 0.5 }

export function buildPath(variant) {
  let d = `M0,${BASE} `
  if (variant === 'irregular') {
    d += fibSegment(W)
  } else if (variant === 'resolved') {
    // Lecture gauche → droite = avant/après traitement : FA sur la moitié gauche,
    // rythme sinusal régulier (cadence plus posée) sur la moitié droite. Transition
    // sobre au point médian : le dernier battement irrégulier laisse simplement
    // place au premier cycle P-QRS-T propre.
    d += fibSegment(W / 2)
    for (let i = 0; i < W / 2 / SINUS_W; i++) d += SINUS
  } else {
    for (let i = 0; i < W / SINUS_W; i++) d += SINUS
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
