/**
 * Frise verticale (parcours) — habillage palette Héritage Bordeaux.
 *  - année en chip bordeaux (texte ivoire, AA)
 *  - nœuds pleins or avec halo, fil vertical en dégradé or → bordeaux
 *  - intitulé Fraunces marine, institution en petites capitales or (transform CSS
 *    uniquement → textContent inchangé, verbatim préservé)
 *  - carte ivoire légère au survol (desktop) — n'affecte ni le fil ni le nœud
 * Conserve l'ORDRE EXACT des items (aucun re-tri) et n'altère AUCUNE chaîne.
 * @param title label de colonne (ex. "Diplômes")
 * @param items [{ year, name, institution }]
 */
export default function Timeline({ title, items }) {
  return (
    <div>
      <p className="mb-7 flex items-center gap-3 font-sans text-2xs font-medium uppercase tracking-eyebrow text-or-patine">
        <span className="h-px w-6 bg-or/60" aria-hidden />{title}
      </p>
      <ol className="relative">
        {/* Fil vertical : dégradé or → bordeaux (aligné sur le centre des nœuds) */}
        <span
          aria-hidden
          className="absolute left-[5px] top-2 bottom-3 w-px bg-gradient-to-b from-or via-or/70 to-bordeaux"
        />
        {items.map((it, i) => (
          <li key={i} className="group relative pb-6 last:pb-0">
            {/* Nœud plein or + halo doux */}
            <span
              aria-hidden
              className="absolute left-[5px] top-[0.55rem] z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-or shadow-[0_0_0_4px_rgba(201,169,110,0.18),0_0_0_1px_rgba(154,117,38,0.45)]"
            />
            <div className="ml-7 rounded-card px-3.5 py-2.5 transition-all duration-200 lg:group-hover:bg-craie-pure lg:group-hover:shadow-card">
              <span className="inline-flex items-center rounded-pill bg-bordeaux px-3 py-1 font-display text-[0.8125rem] font-semibold leading-none tracking-tight text-craie">
                {it.year}
              </span>
              <h3 className="mt-2.5 font-display text-lg leading-snug text-marine">{it.name}</h3>
              <p className="mt-1 font-sans text-2xs font-semibold uppercase leading-snug tracking-[0.11em] text-or-patine">
                {it.institution}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
