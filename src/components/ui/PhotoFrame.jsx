/**
 * Editorial photo frame. With `src`, renders a real <img> filling the frame
 * at the given aspect ratio; without `src`, shows a labelled on-brand
 * placeholder (no stock imagery) until real photography is supplied.
 */
export default function PhotoFrame({ ratio = '4/5', label = 'Photographie éditoriale', className = '', tone = 'light', src, alt }) {
  if (src) {
    return (
      <div className={`relative overflow-hidden rounded-xl2 bg-encre ${className}`} style={{ aspectRatio: ratio }}>
        <img
          src={src}
          alt={alt || label}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <span className="pointer-events-none absolute left-5 top-5 h-7 w-7 border-l border-t border-or/50" aria-hidden />
        <span className="pointer-events-none absolute bottom-5 right-5 h-7 w-7 border-b border-r border-or/50" aria-hidden />
      </div>
    )
  }

  // Placeholder « à remplir » (feedback Maneesh v2) — bloc ivoire + tracé ECG maison
  // (or/bordeaux) + légende. Dès qu'une vraie image est fournie via `src`, ce bloc
  // est remplacé par l'<img> : le composant reste le standard « facile à remplir ».
  const dark = tone === 'dark'
  return (
    <div
      className={`relative overflow-hidden rounded-xl2 border ${dark ? 'border-or/25 bg-encre' : 'border-or/25 bg-ivoire-halo'} ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <span className="absolute left-5 top-5 h-7 w-7 border-l border-t border-or/50" aria-hidden />
      <span className="absolute bottom-5 right-5 h-7 w-7 border-b border-r border-or/50" aria-hidden />
      {/* Tracé ECG signature, très discret, centré verticalement. */}
      <svg
        viewBox="0 0 1200 80"
        preserveAspectRatio="xMidYMid meet"
        className={`absolute inset-x-0 top-1/2 w-full -translate-y-1/2 ${dark ? 'opacity-25' : 'opacity-[0.16]'}`}
        fill="none"
        aria-hidden
      >
        <path
          d="M0 40 H470 l16,-26 11,52 13,-64 11,50 9,-14 h16 q13,-18 26,0 H540 l16,-20 11,40 13,-50 11,38 9,-10 H1200"
          stroke={dark ? 'var(--color-or)' : 'var(--color-bordeaux)'}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <span className={`text-center font-sans text-[11px] uppercase tracking-[0.18em] ${dark ? 'text-craie/40' : 'text-ardoise/40'}`}>{label}</span>
      </div>
    </div>
  )
}
