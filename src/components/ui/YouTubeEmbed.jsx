import { useState } from 'react'

/**
 * Façade YouTube « lecture au clic » (polish v2.2, tâche F7) — AUCUNE iframe chargée au
 * load : au repos on n'affiche que la vignette officielle (i.ytimg.com) + un bouton
 * lecture bordeaux/or ; le clic remplace la façade par l'iframe youtube-nocookie en
 * autoplay. Perf (zéro JS YouTube avant interaction) et sobriété RGPD.
 *
 * Accepte une URL complète ou un id de 11 caractères. `ratio` pour les formats non 16:9
 * (ex. '1/1' pour les vidéos carrées de la chaîne de la Dr). Sans `url`, placeholder
 * on-brand (aucune fausse URL n'est publiée).
 */
function extractId(url = '') {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/)
  return m ? m[1] : (/^[A-Za-z0-9_-]{11}$/.test(url) ? url : null)
}

export default function YouTubeEmbed({ url = '', title = '', ratio = '16/9' }) {
  const id = extractId(url)
  const [playing, setPlaying] = useState(false)

  if (!id) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-xl2 border border-marine/10 bg-craie-soft">
        <span className="px-6 text-center font-sans text-2xs uppercase tracking-eyebrow text-brume">
          Vidéo à venir · {title}
        </span>
      </div>
    )
  }

  if (playing) {
    return (
      <div className="overflow-hidden rounded-xl2 border border-marine/10 bg-encre" style={{ aspectRatio: ratio }}>
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Lire la vidéo : ${title}`}
      className="group relative block w-full overflow-hidden rounded-xl2 border border-marine/10 bg-encre text-left"
      style={{ aspectRatio: ratio }}
    >
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-calm group-hover:scale-[1.03]"
      />
      {/* Voile bordeaux-noir bas — assoit le bouton et signe la palette. */}
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#1e0a14]/70 via-transparent to-transparent" />
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-bordeaux/90 shadow-btn ring-1 ring-or-clair/60 transition-all duration-300 group-hover:scale-105 group-hover:bg-bordeaux">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="#FFFDF9" aria-hidden>
            <path d="M8 5.5v13l11-6.5z" />
          </svg>
        </span>
      </span>
      <span className="absolute bottom-4 left-5 right-5 font-sans text-2xs font-medium uppercase tracking-eyebrow text-craie/90">
        Lire la vidéo
      </span>
    </button>
  )
}
