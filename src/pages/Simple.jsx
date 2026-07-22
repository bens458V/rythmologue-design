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

// Liens/emphase communs (strong bordeaux, liens bordeaux souligné or — jamais bleu).
const proseInline =
  '[&_strong]:font-semibold [&_strong]:text-bordeaux [&_a]:font-semibold [&_a]:text-bordeaux [&_a]:underline [&_a]:decoration-or/60 [&_a]:underline-offset-2'
// Corps éditorial (Fraunces, encre chaude) — pages narratives ; Inter sobre pour le légal.
const proseEditorial = `font-display text-[1.0625rem] leading-[1.72] text-encre ${proseInline}`
const proseInter = `leading-relaxed text-ardoise ${proseInline}`
const liEditorial = 'flex items-start gap-3 font-display text-[1.0625rem] leading-[1.6] text-encre'
const liInter = 'flex items-start gap-3 leading-relaxed text-ardoise'

/** Rend le contenu d'un bloc (paragraphe ou liste), sans son titre. */
function BlockContent({ b, pCls = proseInter, liCls = liInter }) {
  return (
    <>
      {b.p && <p className={pCls}>{b.p}</p>}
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

      {cta && <InlineCTA />}
    </>
  )
}
