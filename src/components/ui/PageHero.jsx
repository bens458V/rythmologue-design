import { Link } from 'react-router-dom'
import { Container, Reveal } from './primitives'
import ECGLine from '../brand/ECGLine'

/** Hero compact des pages intérieures — variante SOMBRE sobre (chantier 3) :
 *  dégradé bordeaux très sombre (#1a0410) → rosé/ivoire vers le bas, textes clairs
 *  (ivoire/craie) sur la zone sombre, eyebrow + filet or, tracé ECG or plus présent
 *  (dessiné au chargement). Aucun aplat navy. La HOME garde son propre hero.
 *  `answer` = le « short answer » GEO. */
export default function PageHero({ crumbs = [], eyebrow, title, answer, variant = 'calm' }) {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-28 text-craie sm:pt-36 sm:pb-32">
      {/* Fond sombre bordeaux-noir → rosé (aucun bleu). Halos chauds or + bordeaux. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{
          background:
            'radial-gradient(120% 90% at 88% -20%, rgb(var(--c-bordeaux-glow)/0.45), transparent 58%),' +
            'radial-gradient(90% 60% at 0% 118%, rgb(var(--c-or)/0.12), transparent 55%),' +
            'linear-gradient(180deg,rgb(var(--c-hero-g1)) 0%,rgb(var(--c-hero-g2)) 42%,rgb(var(--c-hero-g3)) 70%,rgb(var(--c-hero-g4)) 100%)',
        }}
      />
      {/* Grain fin anti-banding sur le dégradé sombre */}
      <div className="grain grain-dark absolute inset-0 -z-10" aria-hidden />
      {/* Tracé ECG or — calé DANS la bande basse SOUS le texte (le padding garantit qu'il ne
          croise JAMAIS le titre/chapô, quel que soit leur nombre de lignes, desktop ET mobile).
          Il se dissout dans le fondu ivoire par-dessous. Dessiné à l'entrée (whileInView). */}
      <ECGLine
        variant={variant}
        height={64}
        strokeWidth={2}
        stroke="var(--color-or-clair)"
        className="pointer-events-none absolute inset-x-0 bottom-6 -z-10 opacity-[0.6] sm:bottom-8"
      />
      {/* Fondu bas vers l'ivoire chaud (v2.2) — soude le hero aux nouvelles sections beiges. */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-b from-transparent via-hero-g4/40 to-ivoire sm:h-28"
      />

      <Container>
        <nav aria-label="Fil d’Ariane" className="mb-7 flex flex-wrap items-center gap-2 font-sans text-xs text-craie/75">
          <Link to="/" className="transition-colors hover:text-or-clair">Accueil</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-2">
              <span aria-hidden className="text-or/60">/</span>
              {c.href ? (
                <Link to={c.href} className="transition-colors hover:text-or-clair">{c.label}</Link>
              ) : (
                <span className="font-medium text-craie">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <div className="max-w-3xl">
          {eyebrow && (
            <Reveal>
              <p className="flex items-center gap-3 font-sans text-2xs font-medium uppercase tracking-eyebrow text-or-clair">
                <span className="h-px w-7 bg-gradient-to-r from-or-clair to-or-clair/20" aria-hidden />
                {eyebrow}
              </p>
            </Reveal>
          )}
          <Reveal delay={0.06}>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.06] tracking-tightish text-craie sm:text-5xl">{title}</h1>
          </Reveal>
          {answer && (
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-reading text-lg leading-relaxed text-craie/85">{answer}</p>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  )
}
