import { useState } from 'react'

/**
 * Carte LECTEUR vidéo (v2.3, G2) — plus une vignette « posée au milieu » mais un vrai
 * lecteur encadré dans le langage du site : carte craie à bord fin, barre de titre
 * intégrée (titre RÉEL de la vidéo + chaîne + durée, cf. YT_META), zone média 16:9,
 * légende éditoriale intégrée À la carte (plus de légende orpheline flottant dessous).
 *
 * Même mécanique façade « lecture au clic » qu'en v2.2 : AUCUNE iframe chargée au load ;
 * au repos on n'affiche que la vignette officielle (i.ytimg.com) + un bouton lecture
 * bordeaux/or ; le clic remplace la façade par l'iframe youtube-nocookie en autoplay.
 *
 * Vidéos non 16:9 (G3, ex. la vidéo carrée FA) : la zone média RESTE 16:9 — la vidéo
 * est letterboxée au centre sur un fond composé de sa propre vignette floutée (cover +
 * blur) : le carré devient un objet composé, plus un pavé brut au milieu de la page.
 *
 * Accepte une URL complète ou un id de 11 caractères. Sans `url`, placeholder on-brand.
 */

// Métadonnées RÉELLES des vidéos intégrées — récupérées pendant le run v2.3 via l'API
// oEmbed YouTube (titre + chaîne) et la page watch (lengthSeconds → durée), puis écrites
// en dur. JAMAIS inventées : une vidéo absente de cette table n'affiche NI barre de
// titre NI durée (ex. l'id hérité du gelé content.js sur l'article blog Holter).
// NB : seul écart au verbatim oEmbed = l'emoji ⌚️ en tête du titre « Montres connectées »
// retiré à l'affichage (typographie), aucune donnée ajoutée.
const YT_META = {
  VKK9bjPBDpg: {
    title: 'Ablation de la fibrillation auriculaire au Centre de cardiologie de l’Hôpital universitaire de Bâle',
    author: 'unispitalbasel',
    duration: '3:45',
  },
  'BjDfsH-kozo': {
    title: 'Deep Dive into FARAPULSE™: PFA System Workflow Animation',
    author: 'Boston Scientific Cardiology',
    duration: '3:31',
  },
  tzG7RqOk1IU: {
    title: 'Comment vivre avec un pace maker ?',
    author: 'unité de cardiologie interventionelle Saint Joseph',
    duration: '3:12',
  },
  fw8CV0Hq2Lo: {
    title: 'Montres connectées et ECG: dépister la Fibrillation atriale',
    author: 'Rythmo_fr',
    duration: '6:52',
  },
  'c28UM-JdyQc': {
    title: 'Cardiologie : le holter implantable expliqué par le Dr Sana Amraoui',
    author: 'Medical Talent',
    duration: '1:59',
  },
  Np_L3jJuDiE: {
    title: 'FA Evolutive',
    author: 'Dr Sana Amraoui',
    duration: '0:20',
  },
}

function extractId(url = '') {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/)
  return m ? m[1] : (/^[A-Za-z0-9_-]{11}$/.test(url) ? url : null)
}

export default function YouTubeEmbed({ url = '', title = '', ratio = '16/9', captionTitle, caption, bar = true }) {
  const id = extractId(url)
  const [playing, setPlaying] = useState(false)

  if (!id) {
    return (
      <div className="frame-premium frame-premium--creme flex aspect-video items-center justify-center rounded-xl2 shadow-warm">
        <span className="px-6 text-center font-sans text-2xs uppercase tracking-eyebrow text-brume">
          Vidéo à venir · {title}
        </span>
      </div>
    )
  }

  const meta = YT_META[id]
  const square = ratio !== '16/9'
  const thumb = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`

  const media = playing ? (
    <iframe
      className="absolute inset-0 h-full w-full"
      src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
      title={title}
      referrerPolicy="strict-origin-when-cross-origin"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  ) : (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Lire la vidéo : ${title}`}
      className="group absolute inset-0 block h-full w-full text-left"
    >
      <img
        src={thumb}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-calm group-hover:scale-[1.03]"
      />
      {/* Voile bordeaux-noir bas — assoit le bouton et signe la palette. */}
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-encre-nuit/70 via-transparent to-transparent" />
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-bordeaux/90 shadow-btn ring-1 ring-or-clair/60 transition-all duration-300 group-hover:scale-105 group-hover:bg-bordeaux">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="var(--color-craie)" aria-hidden>
            <path d="M8 5.5v13l11-6.5z" />
          </svg>
        </span>
      </span>
      <span className="absolute bottom-4 left-5 right-5 font-sans text-2xs font-medium uppercase tracking-eyebrow text-craie/90">
        Lire la vidéo
      </span>
    </button>
  )

  const hasBar = bar && meta
  const hasCaption = captionTitle || caption

  /* v2.4 (H2) — carte lecteur « encadrement premium » (retour Bens : « pas tech gris,
     une couleur qui se fonde avec l'arrière-plan, un décliné du beige/blanc ») :
     · bordure = dégradé fondu bordeaux→or (frame-premium, H1) + ombre chaude ;
     · fond de carte CRÈME (--creme) qui se fond dans les sections ivoire/sable —
       plus aucune zone grisâtre ;
     · zone média sombre (la vidéo en a besoin) mais INSET dans un passe-partout crème
       + liseré or fin : le cadre fond dans le beige, façon encadrement d'atelier ;
     · hairline OR sous la barre de titre (plus de séparateur neutre), titre en Fraunces,
       chaîne en petites capitales or-patine, durée or-patine tabulaire ;
     · légende introduite par un filet or (langage eyebrow du site).
     Mécanique façade v2.2/v2.3 INTACTE : 0 iframe au load, YT_META, letterbox FA. */
  return (
    <figure className="frame-premium frame-premium--creme overflow-hidden rounded-xl2 shadow-warm">
      {/* Barre de titre du lecteur — métadonnées RÉELLES uniquement (YT_META). */}
      {hasBar && (
        <div className="flex items-center gap-3 border-b border-or/25 px-4 py-3 sm:px-5">
          {/* /8 hors échelle d'opacité Tailwind (classe non générée) → syntaxe crochets. */}
          <span aria-hidden className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-bordeaux/[0.08] ring-1 ring-or/45">
            <svg viewBox="0 0 24 24" width="9" height="9" fill="var(--color-bordeaux)" aria-hidden>
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-[15px] leading-snug text-marine">{meta.title}</p>
            {/* `or-profond` = gold-deep CCU #7A5D28 : 4,99:1 sur le fond de carte (cream-soft
                #EFE7D8), AA. En palette CCU, or-profond et or-patine pointent tous deux
                gold-deep — la palette ne compte qu'UN doré foncé, la nuance intermédiaire
                #856520 de la palette A n'a plus de raison d'être. */}
            <p className="mt-0.5 truncate font-sans text-2xs font-medium uppercase tracking-eyebrow text-or-profond">{meta.author}</p>
          </div>
          <span className="shrink-0 font-sans text-xs font-medium tabular-nums text-or-profond">{meta.duration}</span>
        </div>
      )}

      {/* Passe-partout crème : le média est inset, liseré or fin autour de la zone sombre. */}
      <div className={`px-3 pt-3 sm:px-4 sm:pt-4 ${hasCaption ? '' : 'pb-3 sm:pb-4'}`}>
        <div className="relative aspect-video overflow-hidden rounded-card bg-encre ring-1 ring-or/30">
          {square ? (
            <>
              {/* Letterbox chaud (G3) : la vignette elle-même, cover + blur, sous le carré. */}
              <img
                src={thumb}
                alt=""
                aria-hidden
                loading="lazy"
                className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-xl saturate-[0.85]"
              />
              <span aria-hidden className="absolute inset-0 bg-encre/45" />
              <div className="absolute inset-y-0 left-1/2 aspect-square h-full -translate-x-1/2 overflow-hidden ring-1 ring-craie/15">
                {media}
              </div>
            </>
          ) : (
            media
          )}
        </div>
      </div>

      {/* Légende éditoriale intégrée À la carte (plus de légende orpheline dessous). */}
      {hasCaption && (
        <figcaption className="px-5 pb-5 pt-4">
          <span aria-hidden className="mb-3 block h-px w-10 bg-gradient-to-r from-or/70 to-transparent" />
          {captionTitle && <p className="font-display text-lg leading-snug text-marine">{captionTitle}</p>}
          {caption && <p className={`text-sm leading-relaxed text-brume ${captionTitle ? 'mt-1.5' : ''}`}>{caption}</p>}
        </figcaption>
      )}
    </figure>
  )
}
