/**
 * Parcours (Diplômes | Expériences) — v2.5 (I4, feedback Maneesh « the diplome et
 * experience section we can rethink ») : la frise verticale fil+nœuds devient un
 * PANNEAU CV PREMIUM — carte au frame-premium, rangées année | intitulé | institution
 * séparées par des hairlines or, colonne années alignée (scan chronologique immédiat).
 * Choix retenu parmi les pistes proposées : « deux panneaux avec hairlines » — la grille
 * de cartes fragmentait 11 entrées en tuiles, la frise horizontale scrollable cachait
 * du contenu ; le panneau à rangées est le plus « resume premium » et le plus lisible.
 *  - année en display bordeaux (colonne dédiée ≥sm, au-dessus de l'intitulé en mobile)
 *  - intitulé display marine, institution en petites capitales or (inchangée v2.4)
 *  - hairlines `divide-or/25` + coin or bas-droit (écho SectionNav/PhotoFrame)
 * Conserve l'ORDRE EXACT des items (aucun re-tri) et n'altère AUCUNE chaîne — année,
 * intitulé, institution restent rendus dans le même ordre DOM (textContent identique).
 * @param title label de colonne (ex. "Diplômes") — chrome existant, inchangé
 * @param items [{ year, name, institution }]
 */
export default function Timeline({ title, items }) {
  return (
    <div className="frame-premium relative flex h-full flex-col rounded-xl2 px-5 pb-6 pt-6 shadow-warm sm:px-7 sm:pt-7">
      <span aria-hidden className="pointer-events-none absolute bottom-3 right-3 h-6 w-6 border-b border-r border-or/40" />
      <p className="mb-2 flex items-center gap-3 font-sans text-2xs font-medium uppercase tracking-eyebrow text-or-patine">
        <span className="h-px w-6 bg-or/60" aria-hidden />{title}
      </p>
      <ol className="divide-y divide-or/25">
        {items.map((it, i) => (
          <li key={i} className="grid gap-x-5 gap-y-0.5 py-4 last:pb-1 sm:grid-cols-[6.75rem_1fr]">
            <span className="pt-0.5 font-display text-[0.9375rem] font-semibold leading-snug tracking-tight text-bordeaux">
              {it.year}
            </span>
            <div>
              <h3 className="font-display text-[1.0625rem] font-medium leading-snug tracking-normal text-marine">{it.name}</h3>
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
