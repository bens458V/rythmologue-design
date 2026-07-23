import { useState, useId } from 'react'

/**
 * Carte-portrait « façon fiches équipe cardio-check-up.com » (revue CEO V2.1 / lot G).
 * La PHOTO est la carte ; nom + rôle en surimpression bas (plaque sombre = lisibilité).
 * Au SURVOL (desktop, pointeur fin) ou au TAP / CLAVIER (tactile), un panneau texte MONTE
 * depuis le bas — la photo se réduit visuellement en bandeau haut — révélant `children`
 * (ici le chapô, STRICTEMENT verbatim).
 *
 * Le contenu reste TOUJOURS dans le DOM : la révélation est purement VISUELLE
 * (grid-rows 0fr↔1fr + overflow), jamais montée/démontée au clic → verbatim & GEO intacts.
 * A11y : bouton overlay focusable, Enter/Espace toggle (natif), aria-expanded/-controls
 * cohérents. Le survol (CSS) NE touche PAS aria-expanded — piloté par le clic/clavier
 * (= état épinglé) ; une carte cliquée reste ouverte même sans survol.
 */
export default function PortraitCard({ src, alt, name, role, children }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <figure
      data-open={open}
      className="pc-card group relative mx-auto aspect-[2/3] w-full max-w-[380px] overflow-hidden rounded-xl2 border border-bordeaux/12 bg-encre-nuit shadow-photo"
    >
      <img
        src={src}
        alt={alt}
        className="pc-photo absolute inset-0 h-full w-full object-cover object-top"
      />

      {/* Filet or/bordeaux haut — signe la carte (réf CCU), sans texte. */}
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-20 h-1 bg-gradient-to-r from-bordeaux via-or to-transparent" />

      {/* Contenu ancré en bas : nom/rôle toujours visibles + panneau chapô révélé.
          La plaque sombre (fond CSS `.pc-plaque` + fondu ::before) grandit vers le HAUT
          (bottom-0, hauteur = contenu) → la photo se réduit en bandeau quand le panneau monte. */}
      <figcaption className="pc-plaque absolute inset-x-0 bottom-0 z-20 px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
        <div className="relative flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="font-display text-[1.35rem] leading-tight text-craie">{name}</p>
            <p className="mt-1 font-sans text-2xs font-medium uppercase tracking-eyebrow text-or-clair">{role}</p>
          </div>
          <span className="pc-chevron mb-1.5 shrink-0" aria-hidden />
        </div>

        <div id={panelId} className="pc-reveal relative">
          <div className="pc-reveal-inner">
            <span aria-hidden className="mt-4 block h-px w-12 bg-gradient-to-r from-or to-transparent" />
            {/* v2.6 (K3) : chapô en serif display (même voix que le corps des fiches About)
                — v2.8 (M3) : 17px/1.6 (compensation optique Cormorant, hauteur d'x plus
                petite que Source Serif 4), plaque sombre, craie/90 = contraste large. */}
            <div className="pc-prose scroll-strip mt-4 max-h-[22rem] overflow-y-auto pr-1 [&_p]:font-display [&_p]:text-[1.0625rem] [&_p]:leading-[1.6] [&_p]:text-craie/90">
              {children}
            </div>
          </div>
        </div>
      </figcaption>

      {/* Bascule transparente couvrant la carte : tap / clic / clavier (Enter · Espace).
          Le survol reste géré en CSS (visuel) ; ce bouton porte l'état épinglé accessible. */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${name} — ${open ? 'masquer' : 'afficher'} la présentation`}
        className="absolute inset-0 z-30 cursor-pointer rounded-xl2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-or"
      />
    </figure>
  )
}
