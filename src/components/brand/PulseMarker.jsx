/**
 * Branded list marker (Change 6): a tiny ECG pulse instead of a hyphen/dash,
 * tying every bullet back to the "electricity of the heart" concept.
 * Rendered in pétrole (the ECG colour) so red stays action-only.
 */
export default function PulseMarker({ className = '' }) {
  return (
    <svg
      width="18"
      height="12"
      viewBox="0 0 18 12"
      fill="none"
      aria-hidden="true"
      className={`mt-[0.45em] shrink-0 text-petrole ${className}`}
    >
      {/* v2.8 (M2) : micro-QRS crédible (q discrète, R haute, s petite) — déclinaison
          de la nouvelle signature ECG, fin du zigzag générique. */}
      <path
        d="M0 8.5h4.5l1 1 1.5-8 1.5 9 1-2h8.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
