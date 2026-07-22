import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

const NBSP = String.fromCharCode(0x00a0)
// Espace interne d'un nombre -> insecable (jamais de coupure "230 / 000").
const nbNumber = (s) => String(s).replace(/(\d)\s(?=\d)/g, `$1${NBSP}`)

/**
 * Grand chiffre citable (mono = "instrument"). N'anime que les nombres >= 1000
 * ("230 000") ; les valeurs texte ("Plus d'un million", "1 sur 4") s'affichent
 * verbatim, sans count-up qui mangerait les espaces. Taille adaptative + insecable
 * pour tenir dans la carte sans deborder ni casser au milieu d'un nombre.
 */
export default function AnimatedStat({ value, label, alert = false }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()

  const match = String(value).match(/\d[\d\s]*\d|\d/)
  const target = match ? parseInt(match[0].replace(/\s/g, ''), 10) : null
  const countUp = target != null && target >= 1000

  const [n, setN] = useState(null)
  useEffect(() => {
    if (reduce || !inView || !countUp) return
    const dur = 1200
    const start = performance.now()
    let raf
    const tick = (now) => {
      const t = Math.min((now - start) / dur, 1)
      if (t < 1) {
        setN(Math.round(target * (1 - Math.pow(1 - t, 3))))
        raf = requestAnimationFrame(tick)
      } else {
        setN(null) // fin -> valeur verbatim
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduce, countUp, target])

  let display
  if (countUp && n != null) {
    const num = n.toLocaleString('fr-FR').replace(/[\s ]/g, NBSP)
    display = value.slice(0, match.index) + num + value.slice(match.index + match[0].length)
  } else {
    display = nbNumber(value)
  }

  return (
    <div ref={ref}>
      <span
        className={`block font-display text-[clamp(1.6rem,3.2vw,2.4rem)] font-semibold leading-[1.04] tracking-tight [text-wrap:balance] ${alert ? 'text-bordeaux' : 'text-bordeaux'}`}
      >
        {display}
      </span>
      <span className="mt-2 block max-w-[22ch] text-sm leading-snug text-brume">{label}</span>
    </div>
  )
}
