import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import PageHero from '../components/ui/PageHero'
import { Container, Section, Reveal } from '../components/ui/primitives'
import InlineCTA from '../components/ui/InlineCTA'
import PulseMarker from '../components/brand/PulseMarker'
import PhotoFrame from '../components/ui/PhotoFrame'
import Accordion from '../components/ui/Accordion'
import EcgRail from '../components/ui/EcgRail'
import SectionNav from '../components/ui/SectionNav'
import LabeledProse from '../components/ui/LabeledProse'
import PageFaq from '../components/ui/PageFaq'
import YouTubeEmbed from '../components/ui/YouTubeEmbed'

// Vidéos YouTube existantes de la Dr, par page (feedback Maneesh v2). URL réelle, embed lazy.
const PAGE_VIDEO = {
  '/arythmies/holter-implantable': {
    url: 'XusqaX3z1U8',
    caption: 'En vidéo : le déroulement d’un Holter ECG, expliqué pas à pas.',
  },
}

// Emplacements image des pages produit sans photo réelle (feedback Maneesh v2).
// `src: null` → placeholder élégant (PhotoFrame : bloc ivoire + ECG + légende) ;
// il suffira de renseigner `src` quand l'équipe fournira le visuel.
const PAGE_IMAGE = {
  '/arythmies/types-tachycardie': { label: 'Illustration des types d’arythmie — visuel à venir', src: null },
  '/arythmies/palpitations': { label: 'Palpitations & rythme cardiaque — visuel à venir', src: null },
  '/traitements/pacemaker': { label: 'Stimulateur cardiaque (pacemaker) — visuel à venir', src: null },
  '/traitements/defibrillateur': { label: 'Défibrillateur automatique implantable — visuel à venir', src: null },
  '/prevention': { label: 'Prévention cardiovasculaire — visuel à venir', src: null },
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
  const { lead, sections: rawSections } = groupBlocks(blocks)
  const sections = rawSections.map((s, i) => ({ ...s, id: `s-sec-${i}` }))
  const pCount = blocks.filter((b) => b.p).length
  // Prose longue multi-sections → accordéon (mobile). Courte (≤3 §) → split simple.
  const useAccordion = sections.length >= 2 && pCount >= 4
  // Rail latéral desktop : photo si dispo, sinon sommaire (pages longues ≥4 sect.),
  // sinon rail ECG (pages courtes). Évite le même panneau ECG partout.
  const useSommaire = sections.length >= 4
  // Corps éditorial serif sur les pages narratives ; pages légales gardées en Inter sobre.
  const legal = path === '/mentions-legales' || path === '/politique-confidentialite'
  const pCls = legal ? proseInter : proseEditorial
  const liCls = legal ? liInter : liEditorial

  const prose = (
    <div>
      {draft && (
        <p className="mb-8 rounded-card border border-or/30 bg-or/5 px-4 py-3 font-sans font-medium text-2xs uppercase tracking-eyebrow text-or-patine">
          Page en cours de rédaction · contenu détaillé à venir
        </p>
      )}

      {/* Chapô (blocs sans titre, avant la 1ʳᵉ section) — toujours visible */}
      {lead.map((b, j) => (
        <Reveal key={`lead-${j}`} delay={j * 0.04} className={j ? 'mt-5' : ''}>
          <BlockContent b={b} pCls={pCls} liCls={liCls} />
        </Reveal>
      ))}

      {sections.length > 0 && (
        useAccordion ? (
          <div className={lead.length ? 'mt-8' : ''}>
            <Accordion
              idPrefix="s-acc"
              serif={!legal}
              sections={sections.map((s) => ({
                h: s.h,
                id: s.id,
                body: s.items.map((b, j) => <BlockContent key={j} b={b} pCls={pCls} liCls={liCls} />),
              }))}
            />
          </div>
        ) : (
          sections.map((s, i) => (
            <Reveal key={s.h} delay={i * 0.04} className={i === 0 && !lead.length ? '' : 'mt-12'}>
              <h2 className="font-display text-2xl text-marine before:mb-3 before:block before:h-px before:w-8 before:bg-or/60 before:content-['']">{s.h}</h2>
              <div className="mt-4 space-y-4">
                {s.items.map((b, j) => <BlockContent key={j} b={b} pCls={pCls} liCls={liCls} />)}
              </div>
            </Reveal>
          ))
        )
      )}

      <Reveal>
        <p className="mt-12 text-sm text-brume">
          <Link to="/" className="link-underline font-semibold text-bordeaux">← Retour à l’accueil</Link>
        </p>
      </Reveal>
    </div>
  )

  return (
    <>
      <Seo path={path} title={title} description={answer} />
      <PageHero crumbs={crumbs} eyebrow={eyebrow} title={title} answer={answer} variant={variant} />

      {PAGE_IMAGE[path] && !legal && (
        <Section className="bg-craie pt-10 lg:pt-12">
          <Container>
            <Reveal>
              <PhotoFrame ratio="16/5" className="w-full" label={PAGE_IMAGE[path].label} src={PAGE_IMAGE[path].src} alt={PAGE_IMAGE[path].label} />
            </Reveal>
          </Container>
        </Section>
      )}

      <Section className="bg-craie py-16 lg:py-20">
        <Container>
          {photo ? (
            // Page à photo : l'image est la colonne visuelle (image gauche, prose droite).
            // Le sticky vit sur le GRID ITEM (containing block = piste pleine hauteur) ;
            // Reveal reste À L'INTÉRIEUR pour que son transform framer-motion n'altère pas
            // le sticky. Pages longues (≥4 sect.) : sommaire empilé sous la photo, même bloc.
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14">
              <div className="lg:sticky lg:top-28">
                <Reveal>
                  <PhotoFrame ratio="4/3" src={photoSrc} alt={photo} label={photo} />
                </Reveal>
                {useSommaire && <SectionNav sections={sections} sticky={false} className="mt-8" />}
              </div>
              <div className="min-w-0">{prose}</div>
            </div>
          ) : (
            // Sinon : prose gauche + rail droite (sommaire si page longue, sinon ECG).
            <div className="grid gap-10 lg:grid-cols-[minmax(0,40rem)_1fr] lg:gap-16">
              <div className="min-w-0">{prose}</div>
              {useSommaire ? <SectionNav sections={sections} /> : <EcgRail />}
            </div>
          )}
        </Container>
      </Section>

      {PAGE_VIDEO[path] && (
        <Section className="bg-craie py-8 lg:py-12">
          <Container className="max-w-3xl">
            <Reveal>
              <figure>
                <YouTubeEmbed url={PAGE_VIDEO[path].url} title={PAGE_VIDEO[path].caption} />
                <figcaption className="mt-3 text-center text-sm text-brume">{PAGE_VIDEO[path].caption}</figcaption>
              </figure>
            </Reveal>
          </Container>
        </Section>
      )}

      <PageFaq path={path} />

      {cta && <InlineCTA />}
    </>
  )
}
