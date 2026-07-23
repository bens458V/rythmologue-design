import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'

export function Container({ className = '', children }) {
  return <div className={`container-edge ${className}`}>{children}</div>
}

export function Section({ id, className = '', children }) {
  return (
    <section id={id} className={`relative ${className}`}>
      {children}
    </section>
  )
}

export function Eyebrow({ children, num, center = false }) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${center ? 'justify-center' : ''}`}>
      {num && <span className="text-slate">{num}</span>}
      <span className="h-px w-6 bg-gold/60" aria-hidden />
      {children}
    </p>
  )
}

/** Primary CTA — ink fill with a signal glow on hover. Never coral (coral = risk).
 *  Hiérarchie v2.5 (I1+I3) : sur fond CLAIR → primaire = `primary` (action plein),
 *  secondaire = `ghost` (outline bordeaux) · sur fond SOMBRE → primaire = `invert`
 *  (craie plein), secondaire = `outline` (outline blanc, langage du bouton
 *  « Découvrir mon approche » du hero home, aimé par Maneesh). */
export function Button({ to, href, children, variant = 'primary', className = '', ...rest }) {
  const base =
    'group inline-flex items-center justify-center gap-2 rounded-card px-6 py-3.5 text-sm font-semibold tracking-tight transition-all duration-300 ease-calm focus-visible:outline-2'
  const styles = {
    // v2.5 (I1) : les CTA pleins passent au bordeaux d'ACTION lumineux (token `action`
    // centralisé — feedback Maneesh « it looks pale ») ; hover encore plus lumineux.
    primary:
      'bg-action text-craie shadow-accent hover:bg-action-hover hover:-translate-y-0.5',
    signal: 'bg-action text-craie hover:bg-action-hover hover:shadow-accent hover:-translate-y-0.5',
    // v2.5 (I3) : CTA secondaire sur fond CLAIR — outline fin bordeaux, hover rempli.
    ghost:
      'border border-bordeaux/40 bg-transparent text-bordeaux hover:border-bordeaux hover:bg-bordeaux hover:text-craie',
    // v2.5 (I3) : CTA secondaire sur fond SOMBRE — outline fin blanc, fond transparent,
    // hover REMPLI craie (décliné du bouton blanc du hero home).
    outline:
      'border border-craie/45 bg-transparent text-craie hover:border-craie hover:bg-craie hover:text-bordeaux',
    // Fond ivoire, texte bordeaux — CTA principal posé sur une bande sombre.
    invert: 'bg-craie text-bordeaux shadow-lift hover:-translate-y-0.5 hover:bg-craie-soft',
  }
  const cls = `${base} ${styles[variant]} ${className}`
  const inner = (
    <>
      {children}
      <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
        →
      </span>
    </>
  )
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  return <a href={href} className={cls} {...rest}>{inner}</a>
}

/** Scroll-reveal wrapper with a reduced-motion fallback. */
export function Reveal({ children, delay = 0, y = 18, className = '' }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
