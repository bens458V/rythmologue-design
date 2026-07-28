import { Link } from 'react-router-dom'
import { site, nav } from '../../data/site'
import ECGLine from '../brand/ECGLine'

// Réseaux sociaux RÉELS de la Dr — profils CONFIRMÉS via rythmologue.fr (son site) le
// 2026-07-22. Hard-codés ici car site.js est GELÉ → À MIGRER dans site.js au dégel.
// ⚠️ NB : le LinkedIn de site.social est un slug OBSOLÈTE (…-rythmologue) ; l'URL réelle
// publiée sur rythmologue.fr est …-0414b1211. Doctolib exclu (déjà en CTA).
const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dr-sana-amraoui-md-ms-msc-0414b1211/', icon: 'linkedin' },
  { label: 'YouTube', href: 'https://www.youtube.com/@drsanaamraoui', icon: 'youtube' },
  { label: 'Instagram', href: 'https://www.instagram.com/dr_rythmo', icon: 'instagram' },
]
const SOCIAL_PATHS = {
  linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z',
  youtube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  instagram: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z',
}
function SocialIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d={SOCIAL_PATHS[name]} />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bandeau-rouge relative mt-24 overflow-hidden text-paper/80">
      <ECGLine variant="calm" height={70} className="absolute inset-x-0 top-0 opacity-25" stroke="rgb(var(--c-ecg-footer))" />
      {/* ROUGE DR / 5a — le corps porteur de texte OR (eyebrows + liens au survol) repose sur
          bg-encre = --rouge-sombre. Éclairci à #83373d (run 28/07), mais le nouvel --or-sur-rouge
          #f9d99b y tient 5,95:1 (l'or CCU #c9a96e y serait tombé à 4,88 — d'où le nouveau token).
          Le bandeau rouge affleure au pied (barre légale, sans or). */}
      <div className="relative bg-encre">
      <div className="container-edge grid gap-12 pb-28 pt-20 sm:pb-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <p className="font-display text-2xl font-semibold text-paper">Dr Sana Amraoui</p>
          {/* Corps footer éclairci à #83373d (run 28/07) → offwhite /55 tombait à 3,47 : remonté
              à /70 (4,62:1, AA) pour compenser le fond plus clair. Opacité offwhite, pas de nuance. */}
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-paper/70">
            Rythmologue interventionnelle. Cheffe d’unité au département de cardiologie et d’arythmie, Hôpital Américain de Paris.
            Fondatrice de Cardio Check-Up.
          </p>
          <p className="mt-5 font-sans font-medium text-2xs uppercase tracking-eyebrow text-gold-soft">
            Rétablir le rythme
          </p>
        </div>

        <nav aria-label="Plan du site">
          <p className="mb-3 font-sans font-medium text-2xs uppercase tracking-eyebrow text-paper/40">Naviguer</p>
          <ul className="space-y-2 text-sm">
            {nav.slice(0, 5).map((n) => (
              <li key={n.href}>
                <Link to={n.href} className="text-paper/70 transition-colors hover:text-or-clair">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-3 font-sans font-medium text-2xs uppercase tracking-eyebrow text-paper/40">Contact</p>
          <ul className="space-y-2 text-sm text-paper/70">
            {site.phones.map((p) => (
              <li key={p}>
                <a href={`tel:${p.replace(/\s/g, '')}`} className="hover:text-or-clair">{p}</a>
              </li>
            ))}
            <li className="break-all">
              <a href={`mailto:${site.email}`} className="hover:text-or-clair">{site.email}</a>
            </li>
          </ul>
          <div className="mt-4 flex items-center gap-4">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="text-paper/55 transition-colors hover:text-or-clair"
              >
                <SocialIcon name={s.icon} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 font-sans font-medium text-2xs uppercase tracking-eyebrow text-paper/40">Lieux de consultation</p>
          <ul className="space-y-3 text-sm text-paper/70">
            {site.locations.map((l) => (
              <li key={l.name}>
                <span className="block text-paper">{l.name}</span>
                <span className="text-xs text-paper/55">{l.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Google review QR — clickable, scannable */}
      <div className="border-t border-paper/10">
        <div className="container-edge flex flex-col items-center gap-4 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="font-sans font-medium text-2xs uppercase tracking-eyebrow text-gold-soft">Votre avis compte</p>
            <p className="mt-1.5 text-sm text-paper/70">Scannez le QR code pour laisser un avis Google.</p>
          </div>
          <a
            href="https://g.page/r/CduP-ZEHa8huEAE/review"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Laisser un avis Google"
            className="shrink-0 transition-transform hover:-translate-y-0.5"
          >
            <img
              src="/Dr_Amraoui_Review_QR-4_navy.png"
              alt="QR code — laisser un avis Google au Dr Amraoui"
              className="h-28 w-28 rounded-lg"
            />
          </a>
        </div>
      </div>
      </div>{/* /bg-encre — fin du corps substrat-verrouillé ; la barre légale ci-dessous affleure le bandeau rouge */}

      {/* ROUGE DR — SEULE bande du footer qui affleure le bandeau rouge (aucun or ici).
          offwhite@70 % sur le bandeau éclairci #83373d = 4,62:1 (≥ AA). Ajustement d'OPACITÉ
          offwhite, pas une nuance inventée. */}
      <div className="relative border-t border-paper/10">
        <div className="container-edge flex flex-col gap-2 py-5 text-xs text-paper/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {2026} Dr Sana Amraoui · {site.sector}</p>
          <div className="flex gap-4">
            <Link to="/mentions-legales" className="hover:text-paper/80">Mentions légales</Link>
            <Link to="/politique-confidentialite" className="hover:text-paper/80">Confidentialité · RGPD</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
