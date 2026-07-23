import { useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import PageHero from '../components/ui/PageHero'
import { Container, Section, Eyebrow, Reveal } from '../components/ui/primitives'
import InlineCTA from '../components/ui/InlineCTA'
import PulseMarker from '../components/brand/PulseMarker'
import PhotoFrame from '../components/ui/PhotoFrame'
import EcgRail from '../components/ui/EcgRail'
import SectionNav from '../components/ui/SectionNav'
import RevealList from '../components/ui/RevealList'
import Stepper from '../components/ui/Stepper'
import LabeledProse from '../components/ui/LabeledProse'
import PageFaq from '../components/ui/PageFaq'
import YouTubeEmbed from '../components/ui/YouTubeEmbed'
import LeadCard from '../components/ui/LeadCard'
import ECGLine from '../components/brand/ECGLine'

// Vidéos YouTube de la Dr, par page — façade « lecture au clic » (aucune iframe au load).
// v2.2 : holter = c28UM-JdyQc (programme Medical Talent, la Dr elle-même à l'écran, vérifié
// oEmbed + vignettes). Remplace XusqaX3z1U8 qui était une vidéo TIERCE sans rapport
// (« 24 HRS HOLTER MONITORING », chaîne perso anglophone — erreur héritée de v2).
// v2.3 (G4) : c'est LA vidéo où la Dr apparaît en personne → bloc VEDETTE split
// média + texte juste après le hero (plus perdue en micro-légende en bas de page).
// L'ordre verbatim des sections ne bouge pas — seule la position du bloc média (chrome).
const PAGE_VIDEO = {
  '/arythmies/holter-implantable': {
    url: 'c28UM-JdyQc',
    heading: 'Le holter implantable, expliqué par le Dr Amraoui',
    caption: 'En vidéo : la Dr Amraoui explique le Holter implantable — programme Medical Talent, Hôpital Américain de Paris.',
  },
}

// Composition image + texte des pages produit (revue CEO V2.1) : le placeholder PhotoFrame
// devient la colonne visuelle d'un split 2 colonnes (l'image alterne gauche/droite d'une page
// à l'autre). `src: null` → placeholder élégant en attendant le visuel IA ; il suffira de
// remplacer `src: null` par le chemin en commentaire quand les images du run séparé arriveront.
// v2.7 (L2) — types-tachycardie RETIRÉ de cette table : l'asset IA (bande ECG posée
// sur du bois, tonalité hors palette) « faisait tache » en tête de colonne (retour
// Bens) — décoratif, pas du contenu cliente. La page passe en composition prose +
// sommaire en rail droit (même langage que holter) ; le fichier /ia/types-arythmie.jpg
// reste dans public/ia pour un éventuel usage éditorial futur.
// ⚠️ Preuve verbatim : le Sommaire précédait le contenu dans le DOM (colonne visuelle) ;
// il doit y RESTER pour un textContent strictement identique → PAGE_RAIL_FIRST rend le
// sommaire AVANT la prose et le pose visuellement à droite via `order` (chrome pur).
const PAGE_RAIL_FIRST = new Set(['/arythmies/types-tachycardie'])
const PAGE_IMAGE = {
  '/arythmies/palpitations': { label: 'Palpitations & rythme cardiaque', src: '/ia/palpitations-holter.jpg', side: 'right' },
  '/traitements/pacemaker': { label: 'Stimulateur cardiaque (pacemaker)', src: '/ia/pacemaker.jpg', side: 'left' },
  '/traitements/defibrillateur': { label: 'Défibrillateur automatique implantable', src: '/ia/defibrillateur.jpg', side: 'right' },
  '/prevention': { label: 'Prévention cardiovasculaire', src: '/ia/prevention.jpg', side: 'left' },
}

// Dispositif d'interaction par page (revue CEO V2.1) — on VARIE d'une page à l'autre pour
// ne pas paraître générique : 'cards' (fiches CCU repliées + extrait), 'flat' (<details>
// premium à chevron or), 'stepper' (frise cliquable, langage Timeline). Défaut = 'cards'.
const PAGE_PATTERN = {
  '/arythmies/palpitations': 'cards',
  '/arythmies/types-tachycardie': 'stepper',
  '/arythmies/holter-implantable': 'flat',
  '/traitements/pacemaker': 'cards',
  '/traitements/defibrillateur': 'cards', // v2.2 (F6) : flat → cards (sections encadrées, page moins vide)
  '/montres-connectees-telesuivi': 'cards',
  '/prevention': 'flat',
}

// Touche artistique par page (v2.2, F6) : motif ECG discret dessiné à l'entrée de la
// section de contenu (dans le padding haut, ne croise jamais le texte).
const PAGE_DECOR = {
  '/traitements/defibrillateur': 'ecg',
}

// Liens/emphase communs (strong bordeaux, liens bordeaux souligné or — jamais bleu).
const proseInline =
  '[&_strong]:font-semibold [&_strong]:text-bordeaux [&_a]:font-semibold [&_a]:text-bordeaux [&_a]:underline [&_a]:decoration-or/60 [&_a]:underline-offset-2'
// Corps éditorial (Inter propre, ardoise, interligne généreux) — pages narratives ;
// Inter compact pour le légal. Fraunces réservé aux titres/chiffres (feedback Maneesh v2).
const proseEditorial = `font-sans text-[1.0625rem] leading-[1.75] text-ardoise ${proseInline}`
const proseInter = `leading-relaxed text-ardoise ${proseInline}`
const liEditorial = 'flex items-start gap-3 font-sans text-[1.0625rem] leading-[1.65] text-ardoise'
const liInter = 'flex items-start gap-3 leading-relaxed text-ardoise'

/** Rend le contenu d'un bloc (paragraphe ou liste), sans son titre.
 *  Paragraphes menés par un <strong> → rangée à picto (LabeledProse) ; verbatim intact. */
function BlockContent({ b, pCls = proseInter, liCls = liInter }) {
  return (
    <>
      {b.p && <LabeledProse node={b.p} pCls={pCls} />}
      {b.list && (
        <ul className="space-y-2.5">
          {b.list.map((li) => (
            <li key={li} className={liCls}><PulseMarker /> {li}</li>
          ))}
        </ul>
      )}
    </>
  )
}

/** Regroupe les blocs : { lead: [blocs avant le 1er titre], sections: [{ h, items }] }. */
function groupBlocks(blocks) {
  const lead = []
  const sections = []
  for (const b of blocks) {
    if (b.h) sections.push({ h: b.h, items: b.p || b.list ? [b] : [] })
    else if (sections.length) sections[sections.length - 1].items.push(b)
    else lead.push(b)
  }
  return { lead, sections }
}

export default function Simple({ path, eyebrow, title, answer, crumbs, blocks = [], variant = 'calm', draft = false, cta = true, photo, photoSrc }) {
  // v2.7 (L3) — état épinglé de la description du bloc vidéo vedette (holter) :
  // repliée au repos, révélée au survol/focus (CSS .vd-*), le clic/tap épingle.
  const [vidOpen, setVidOpen] = useState(false)
  const { lead, sections: rawSections } = groupBlocks(blocks)
  const sections = rawSections.map((s, i) => ({ ...s, id: `s-sec-${i}` }))
  const pCount = blocks.filter((b) => b.p).length
  // Corps éditorial serif sur les pages narratives ; pages légales gardées en Inter sobre.
  const legal = path === '/mentions-legales' || path === '/politique-confidentialite'
  const pCls = legal ? proseInter : proseEditorial
  const liCls = legal ? liInter : liEditorial

  // Prose dense multi-sections → dispositif replié (réduit le texte visible). Courte → visible.
  const useReveal = sections.length >= 2 && pCount >= 4 && !legal
  const useSommaire = sections.length >= 4
  const pattern = PAGE_PATTERN[path] || 'cards'

  // Colonne visuelle : vraie photo portrait (montres, cardio, ratio 4/3) OU image produit IA
  // (5 pages PAGE_IMAGE, cadrage 3/2 = format paysage/bande d'origine, sujet centré).
  const leadImg = !legal && PAGE_IMAGE[path]
  const visual = photo ? { src: photoSrc, label: photo, side: 'left', ratio: '4/3' } : leadImg ? { ...leadImg, ratio: '3/2' } : null
  const imgLeft = (visual?.side ?? 'left') === 'left'

  // Sections repliées : cartes CCU, <details> premium plat, ou frise cliquable (on varie).
  const revealSections = sections.map((s) => ({
    h: s.h,
    id: s.id,
    body: s.items.map((b, j) => <BlockContent key={j} b={b} pCls={pCls} liCls={liCls} />),
  }))
  const sectionsBlock =
    sections.length === 0 ? null : useReveal ? (
      pattern === 'stepper' ? (
        <Stepper sections={revealSections} idPrefix="s-step" serif={!legal} />
      ) : (
        <RevealList sections={revealSections} idPrefix={`s-${pattern}`} serif={!legal} variant={pattern === 'flat' ? 'flat' : 'cards'} />
      )
    ) : (
      // Pages courtes : sections visibles (peu de texte, rien à replier).
      sections.map((s, i) => (
        <Reveal key={s.h} delay={i * 0.04} className={i === 0 && !lead.length ? '' : 'mt-12'}>
          <h2 className="font-display text-2xl text-marine before:mb-3 before:block before:h-px before:w-8 before:bg-or/60 before:content-['']">{s.h}</h2>
          <div className="mt-4 space-y-4">
            {s.items.map((b, j) => <BlockContent key={j} b={b} pCls={pCls} liCls={liCls} />)}
          </div>
        </Reveal>
      ))
    )

  const prose = (
    <div>
      {draft && (
        <p className="mb-8 rounded-card border border-or/30 bg-or/5 px-4 py-3 font-sans font-medium text-2xs uppercase tracking-eyebrow text-or-patine">
          Page en cours de rédaction · contenu détaillé à venir
        </p>
      )}

      {/* Chapô (blocs sans titre, avant la 1ʳᵉ section). v2.2 (F4/F5) : sur les pages à
          dispositif replié, le chapô est ENCADRÉ et REPLIÉ lui aussi (LeadCard : extrait
          clampé + « Lire ») — plus aucun bloc long déplié d'office. Texte intégral dans le
          DOM (repli visuel). Pages courtes : chapô visible, inchangé. */}
      {lead.length > 0 &&
        (useReveal ? (
          <Reveal>
            <LeadCard className={`${pCls}`}>
              {lead.map((b, j) => (
                <BlockContent key={j} b={b} pCls={pCls} liCls={liCls} />
              ))}
            </LeadCard>
          </Reveal>
        ) : (
          lead.map((b, j) => (
            <Reveal key={`lead-${j}`} delay={j * 0.04} className={j ? 'mt-5' : ''}>
              <BlockContent b={b} pCls={pCls} liCls={liCls} />
            </Reveal>
          ))
        ))}

      {sectionsBlock && <div className={lead.length ? 'mt-8' : ''}>{sectionsBlock}</div>}

      <Reveal>
        <p className="mt-12 text-sm text-brume">
          <Link to="/" className="link-underline font-semibold text-bordeaux">← Retour à l’accueil</Link>
        </p>
      </Reveal>
    </div>
  )

  // Colonne visuelle sticky (image + sommaire empilés) — le sticky vit sur le GRID ITEM
  // (containing block = piste pleine hauteur), Reveal À L'INTÉRIEUR (§7 : transform framer-motion
  // sur un ancêtre casserait le position:sticky).
  const visualCol = visual && (
    <div className="lg:sticky lg:top-28">
      <Reveal>
        <PhotoFrame ratio={visual.ratio} src={visual.src} alt={visual.label} label={visual.label} />
      </Reveal>
      {useSommaire && <SectionNav sections={sections} sticky={false} className="mt-8" />}
    </div>
  )

  return (
    <>
      <Seo path={path} title={title} description={answer} />
      <PageHero crumbs={crumbs} eyebrow={eyebrow} title={title} answer={answer} variant={variant} />

      {/* Bloc média VEDETTE (v2.3, G4) — la vidéo où la Dr apparaît en personne ouvre le
          corps de page : carte lecteur à gauche, présentation à droite. Chrome uniquement,
          le contenu verbatim (sections ci-dessous) reste intact et dans son ordre. */}
      {PAGE_VIDEO[path] && (
        <Section className="bg-ivoire pt-14 lg:pt-16">
          <Container>
            {/* grid-cols-1 explicite = minmax(0,1fr) : évite le débordement mobile dû au
                min-content du titre nowrap de la barre lecteur. */}
            {/* minmax(0,·) sur les pistes lg : sans lui, le min-content du titre nowrap
                de la barre lecteur élargit la colonne vidéo au-delà du ratio voulu. */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-14">
              <Reveal>
                <YouTubeEmbed url={PAGE_VIDEO[path].url} title={PAGE_VIDEO[path].heading} />
              </Reveal>
              <Reveal delay={0.08}>
                {/* v2.7 (L3) — le bloc affichait trop de texte (retour Bens) : la
                    DESCRIPTION passe en révélation façon carte-portrait About — repliée
                    au repos (grid-rows 0fr), elle SORT EN FONDU au survol (pointeur fin)
                    ou au focus clavier ; le clic sur le titre épingle (aria-expanded),
                    et sur tactile le premier tap OUVRE (comportement K2 documenté §19).
                    Restent visibles : carte vidéo, titre, ligne programme. La <p> est
                    TOUJOURS dans le DOM, à sa place (ordre verbatim intact). */}
                <div className="vd-card" data-open={vidOpen}>
                  <Eyebrow>En vidéo</Eyebrow>
                  <h2 className="mt-4 text-2xl sm:text-3xl">
                    <button
                      type="button"
                      onClick={() => setVidOpen((o) => !o)}
                      aria-expanded={vidOpen}
                      aria-controls="vd-desc"
                      className="flex w-full items-start justify-between gap-4 text-left"
                    >
                      <span className="min-w-0">{PAGE_VIDEO[path].heading}</span>
                      <span className="rv-chevron mt-3 shrink-0" aria-hidden />
                    </button>
                  </h2>
                  <div id="vd-desc" className="vd-peek" data-open={vidOpen}>
                    <div className="vd-inner">
                      <p className="pt-4 font-sans text-[1.0625rem] leading-[1.7] text-ardoise">
                        {PAGE_VIDEO[path].caption}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 font-sans text-2xs font-medium uppercase tracking-eyebrow text-or-patine">
                    Programme Medical Talent · Hôpital Américain de Paris
                  </p>
                </div>
              </Reveal>
            </div>
          </Container>
        </Section>
      )}

      <Section className="bg-ivoire py-16 lg:py-20">
        {/* Motif ECG discret (F6) — dessiné dans le padding haut de la section, jamais sous le texte. */}
        {PAGE_DECOR[path] === 'ecg' && (
          <ECGLine
            variant="irregular"
            height={56}
            strokeWidth={1.5}
            className="pointer-events-none absolute inset-x-0 top-2 opacity-[0.08]"
          />
        )}
        <Container>
          {visual ? (
            // Split 2 colonnes image + texte (l'image alterne gauche/droite d'une page à l'autre).
            <div className={`grid gap-10 lg:items-start lg:gap-14 ${imgLeft ? 'lg:grid-cols-[0.85fr_1.15fr]' : 'lg:grid-cols-[1.15fr_0.85fr]'}`}>
              {imgLeft ? (
                <>
                  {visualCol}
                  <div className="min-w-0">{prose}</div>
                </>
              ) : (
                <>
                  <div className="min-w-0">{prose}</div>
                  {visualCol}
                </>
              )}
            </div>
          ) : PAGE_RAIL_FIRST.has(path) && useSommaire ? (
            // v2.7 (L2) — sommaire AVANT la prose dans le DOM (ordre textContent identique
            // à l'ancienne colonne visuelle), affiché en rail droit via order (lg).
            // <lg il est masqué par son propre `hidden lg:block` — comme avant. Le sticky
            // vit sur l'ITEM de grid (pattern §7, comme l'ancienne colonne visuelle qui
            // collait déjà sur cette page) — le sticky interne de SectionNav est désactivé.
            <div className="grid gap-10 lg:grid-cols-[minmax(0,40rem)_1fr] lg:items-start lg:gap-16">
              <SectionNav sections={sections} sticky={false} className="lg:order-2 lg:sticky lg:top-28" />
              <div className="min-w-0 lg:order-1">{prose}</div>
            </div>
          ) : (
            // Sinon : prose gauche + rail droite (sommaire si page longue, sinon rail ECG).
            <div className="grid gap-10 lg:grid-cols-[minmax(0,40rem)_1fr] lg:gap-16">
              <div className="min-w-0">{prose}</div>
              {useSommaire ? <SectionNav sections={sections} /> : <EcgRail />}
            </div>
          )}
        </Container>
      </Section>

      <PageFaq path={path} />

      {cta && <InlineCTA />}
    </>
  )
}
