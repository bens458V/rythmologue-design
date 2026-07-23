import ECGLine from '../brand/ECGLine'

/**
 * Panneau signature « tracé vivant » — colonne visuelle latérale des pages de prose
 * (remplace la colonne perdue en desktop). Deux tracés ECG or superposés sur bande
 * bordeaux-noir. Masqué en mobile par défaut (allège la page). Sticky par défaut.
 */
export default function EcgRail({ sticky = true, className = '' }) {
  return (
    <div className={`hidden lg:block ${className}`}>
      <div
        className={`grain grain-dark flex min-h-[340px] items-center justify-center overflow-hidden rounded-xl2 bg-gradient-to-br from-encre to-encre-nuit p-8 ${sticky ? 'sticky top-28' : 'h-full'}`}
      >
        <ECGLine variant="calm" height={220} strokeWidth={1} stroke="var(--color-or-clair)" className="absolute inset-x-6 top-1/2 -translate-y-1/2 opacity-[0.12]" />
        <ECGLine variant="resolved" height={130} strokeWidth={1.5} stroke="var(--color-or-clair)" loop className="relative z-10 w-full" />
      </div>
    </div>
  )
}
