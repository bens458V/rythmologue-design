import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Seo, { physicianSchema } from '../components/ui/Seo'
import { Container, Section, Eyebrow, Reveal } from '../components/ui/primitives'
import PhotoFrame from '../components/ui/PhotoFrame'
import ScrollDrift from '../components/ui/ScrollDrift'
import ECGLine from '../components/brand/ECGLine'
import EcgSignature from '../components/brand/EcgSignature'
import { DOCTOLIB_URL, site } from '../data/site'
import { articles } from '../data/content'

const ease = [0.22, 1, 0.36, 1]

// Portrait local (robuste en prod) — substituable par le HD Wix sans autre changement.
const HERO_PHOTO = '/dr_photo.jpeg'

// v2.4 (H7) — CADRAGE du portrait hero : la tête touchait presque la nav (« À propos »
// et le CTA lui passaient dessus). Tout le réglage vit ICI (la photo peut changer selon
// le feedback de la Dr : ajuster ces 4 valeurs suffit, rien d'autre à toucher).
//  · desktopY / mobileY : object-position vertical — 0% = on garde TOUT le haut de la
//    photo (≈9 % de marge au-dessus de la tête dans dr_photo.jpeg), donc un max d'air.
//  · desktopTop : le panneau photo desktop démarre N px sous le haut du hero (l'air
//    supplémentaire sous la nav) — le fond flouté remplit derrière.
//  · desktopFade : fondu vertical haut du panneau (px) — évite un bord net de la photo
//    nette sur le fond flouté. La taille de la photo n'est PAS réduite (object-cover).
const HERO_CROP = {
  desktopY: '2%',
  mobileY: '0%',
  desktopTop: 40,
  desktopFade: 72,
}

// HERO HOME — voile = RAMPE DE RÉFÉRENCE (--hero-ref-ramp, globals.css), relevée au pixel
// sur la capture validée par la Dr. Teinte tenue 352-358°, AUCUN ink / burgundy /
// burgundy-deep, PAS d'ancre sombre : elle démarre déjà rouge au bord (#6a212b) et ne fait
// que s'éclaircir jusqu'à #a4595b (46 %), puis fond sur la photo. Opaque sur 0-46 % pour
// reproduire EXACTEMENT la courbe (le pixel mesuré = la rampe, non un mélange sur photo).
// L'OR n'est plus protégé ici : eyebrow + liens du chapô passent en craie (offwhite),
// qui tient AA sur toute la course (4,73 au pire). Halo or top-right conservé (décor, x88 %).
const HERO_VEIL = {
  background:
    'radial-gradient(52% 60% at 88% 8%, rgb(var(--c-or)/.14), transparent 62%),' +
    'var(--hero-ref-ramp)',
}

// Barre 3 cellules — 'bordeaux' (bande sombre) OU 'ivoire' (ivoire bordé or). L'équipe tranche.
const INFOBAR_VARIANT = 'bordeaux'

/* Hero headline animée mot à mot (stagger) sur le voile sombre — garde reduced-motion. */
function HeroHeadline() {
  const reduce = useReducedMotion()
  // Accroche validée CEO (itérable ensuite avec la cliente) — remplace « L'électricité du
  // cœur. Maîtrisée. » (rejetée). Cohérente avec la taglineEn gelée « Restoring the heart's
  // rhythm » (site.js). L'OR REVIENT (décision Dr 28/07) : l'accent « juste rythme. » repasse en
  // OR — non pas #c9a96e (2,5:1 sur la rampe) mais le nouveau --or-sur-rouge #f9d99b (text-or-clair),
  // qui tient 5,56 sur « juste » (#873d42) et 4,16 sur « rythme. » (#9d5055), grand texte (≥3,0).
  // Italique Cormorant conservé. Structure 3 lignes conservée.
  const lines = [['Redonner'], ['au', 'cœur'], ['son', 'juste', 'rythme.']]
  const accentWords = new Set(['juste', 'rythme.'])
  let wordIndex = 0
  return (
    <h1
      className="font-display text-4xl font-semibold leading-[1.05] tracking-tightish text-craie sm:text-6xl lg:text-7xl"
      style={{ textShadow: '0 2px 30px rgba(0,0,0,.28)' }}
    >
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.map((word) => {
            const i = wordIndex++
            const accent = accentWords.has(word)
            if (reduce) return <span key={i} className={accent ? 'italic text-or-clair' : ''}>{word} </span>
            return (
              <motion.span
                key={i}
                className={`inline-block ${accent ? 'italic text-or-clair' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.6, ease }}
              >
                {word}&nbsp;
              </motion.span>
            )
          })}
        </span>
      ))}
    </h1>
  )
}

/* Révélation « Lire la suite » — réduit le texte visible d'un bloc sans rien retirer du DOM
   (repli visuel `.rv-panel` grid-rows). Le contenu replié reste crawlable (GEO).
   v2.2 (F4) : accepte un nœud `lead` CLAMPÉ à 2 lignes tant que le bloc est fermé
   (`.rv-clamp`, tronque visuellement — texte intégral dans le DOM) → plus aucun long
   paragraphe déplié d'office, l'accroche fait le teaser. */
function ReadMore({ lead, children, label = 'Lire la suite' }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      {lead && <div className={open ? '' : 'rv-clamp'}>{lead}</div>}
      <div className="rv-panel" data-open={open}>
        <div className="rv-inner">
          <div className="space-y-6 pt-6">{children}</div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-bordeaux"
      >
        <span>{open ? 'Réduire' : label}</span>
        <span className="rv-chevron" aria-hidden />
      </button>
    </div>
  )
}

const heroStats = [
  'Plus d’un million de patients atteints de FA en France',
  'Ablation par électroporation disponible',
  'Hôpital Américain de Paris · Centre d’expertise',
]

const institutions = [
  'Hôpital Américain de Paris',
  'London School of Economics',
  'St Thomas’ Hospital · Londres',
  'Columbia Memorial Health · NYC',
  'Université de Bordeaux',
]

const conditionCards = [
  { slug: 'fibrillation-atriale', name: 'Fibrillation atriale', stat: 'L’arythmie la plus fréquente, et l’une des mieux traitées aujourd’hui.' },
  { slug: 'types-tachycardie', name: 'Tachycardie & bradycardie', stat: 'Un rythme trop rapide ou trop lent : identifiable, et traitable.' },
  { slug: 'holter-implantable', name: 'Malaises & syncopes', stat: 'Le Holter implantable détecte ce que les examens courts ne voient pas.' },
]

const treatmentBlocks = [
  { n: '01', title: 'Ablation par cathéter', desc: 'Radiofréquence, cryoablation, électroporation. Le traitement de référence des arythmies, souvent curatif.', href: '/traitements/ablation-catheter' },
  { n: '02', title: 'Dispositifs implantables', desc: 'Pacemakers et défibrillateurs, pour sécuriser durablement le rythme.', href: '/traitements/pacemaker' },
  { n: '03', title: 'Montres & télésurveillance', desc: 'ECG connecté et suivi à distance des prothèses, au quotidien.', href: '/montres-connectees-telesuivi' },
]

const badges = ['LSE', 'Hôpital Américain', 'Columbia', 'Bordeaux']

const authority = [
  { tag: 'Presse médicale', title: '« Portrait du mois »', org: 'Le Cardiologue' },
  { tag: 'Congrès', title: 'EHRA 2026', org: 'European Heart Rhythm Association' },
  { tag: 'Publications', title: 'Auteure', org: 'Radcliffe Cardiology' },
  { tag: 'Chaîne', title: '@drsanaamraoui', org: 'YouTube', href: site.social.youtube },
]

/* Barre d'infos pratiques — 3 cellules recolorées (hors marine). Réf p1/p2 itération 6. */
const IconCal = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4.5" width="18" height="16" rx="2.5" /><path d="M3 9h18M8 2.5v4M16 2.5v4" /></svg>
)
const IconPhone = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7A2 2 0 0 1 22 16.9z" /></svg>
)
const IconAward = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="9" r="6" /><path d="M8.5 14 7 22l5-3 5 3-1.5-8" /></svg>
)

function InfoBar() {
  const dark = INFOBAR_VARIANT === 'bordeaux'
  const cells = [
    { as: 'a', href: DOCTOLIB_URL, ext: true, icon: <IconCal />, t: 'Prendre rendez-vous', l: 'Consultations à l’Hôpital Américain de Paris' },
    { as: 'a', href: `tel:${site.phones[0].replace(/\s/g, '')}`, icon: <IconPhone />, t: 'Secrétariat', l: <b className={`font-sans text-[13px] font-semibold tracking-wide ${dark ? 'text-or-clair' : 'text-bordeaux'}`}>{site.phones[0]}</b> },
    { as: 'div', icon: <IconAward />, t: 'Expertise', l: 'Ablation par électroporation · Centre d’expertise' },
  ]
  const divide = dark ? 'border-or/15' : 'border-or/25'
  return (
    <Section
      aria-label="Informations pratiques"
      className={dark ? 'bg-gradient-to-b from-encre to-encre-nuit text-craie' : 'border-y border-or/40 bg-craie'}
    >
      <Container className="grid px-0 sm:grid-cols-3">
        {cells.map((c, i) => {
          const inner = (
            <Reveal delay={i * 0.08}>
              <div
                className={`flex items-start gap-4 px-6 py-8 sm:px-7 ${i < 2 ? `sm:border-r ${divide}` : ''} ${i < cells.length - 1 ? `border-b sm:border-b-0 ${divide}` : ''}`}
              >
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-card border ${dark ? 'border-or/35 bg-or/10 text-or-clair' : 'border-or/40 bg-or/10 text-or-patine'}`}>
                  {c.icon}
                </span>
                <span className="min-w-0">
                  <span className={`block font-display text-base font-semibold ${dark ? 'text-craie' : 'text-marine'}`}>{c.t}</span>
                  {/* descriptions en OR sur tous les viewports (décision Bens 29/07) */}
                  <span className={`mt-1 block text-sm leading-relaxed ${dark ? 'text-or-clair' : 'text-ardoise'}`}>{c.l}</span>
                </span>
              </div>
            </Reveal>
          )
          const hover = dark ? 'transition-colors hover:bg-or/5' : 'transition-colors hover:bg-or/8'
          if (c.as === 'a') {
            const extra = c.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {}
            return <a key={i} href={c.href} className={`block ${hover}`} {...extra}>{inner}</a>
          }
          return <div key={i}>{inner}</div>
        })}
      </Container>
    </Section>
  )
}

export default function Home() {
  return (
    <>
      <Seo
        path="/"
        description="Le Dr Sana Amraoui, cardiologue rythmologue et cheffe d'unité au département de cardiologie et d'arythmie à l'Hôpital Américain de Paris, traite la fibrillation atriale, assure le suivi par montres connectées et pratique l'ablation par cathéter, dont l'électroporation."
        schema={physicianSchema}
      />

      {/* ── A · HERO IMMERSIF (photo pleine page + voile bordeaux, texte blanc/or) ── */}
      <Section className="hero-base-ramp grain relative isolate overflow-hidden text-craie">
        {/* Fond desktop : 3 couches, une seule source d'image */}
        <div className="absolute inset-0 z-0 hidden lg:block" aria-hidden>
          <img
            src={HERO_PHOTO}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            style={{ transform: 'scale(1.5)', filter: 'blur(28px) saturate(.8) brightness(.7)' }}
          />
          {/* v2.4 (H7) : panneau photo décalé de HERO_CROP.desktopTop px sous la nav +
              object-position remonté à desktopY — de l'air au-dessus de la tête. Le fondu
              vertical (mask sur l'IMG, cumulable avec le mask horizontal du conteneur)
              dissout le bord haut de la photo nette dans le fond flouté. */}
          <div
            className="absolute bottom-0 right-0 w-[56%]"
            style={{
              top: HERO_CROP.desktopTop,
              WebkitMaskImage: 'linear-gradient(90deg,transparent 0%,#000 24%,#000 84%,transparent 100%)',
              maskImage: 'linear-gradient(90deg,transparent 0%,#000 24%,#000 84%,transparent 100%)',
            }}
          >
            <img
              src={HERO_PHOTO}
              alt=""
              className="h-full w-full object-cover"
              style={{
                objectPosition: `55% ${HERO_CROP.desktopY}`,
                filter: 'grayscale(.08) sepia(.10) contrast(1.02)',
                WebkitMaskImage: `linear-gradient(180deg,transparent 0,#000 ${HERO_CROP.desktopFade}px)`,
                maskImage: `linear-gradient(180deg,transparent 0,#000 ${HERO_CROP.desktopFade}px)`,
              }}
            />
          </div>
          <div className="absolute inset-0" style={HERO_VEIL} />
        </div>

        {/* Bandeau photo — mobile */}
        <div className="relative z-0 lg:hidden">
          <img
            src={HERO_PHOTO}
            alt="Dr Sana Amraoui, cardiologue rythmologue"
            className="h-[44vh] min-h-[300px] w-full object-cover"
            style={{
              // v2.4 (H7) : 8% → mobileY (0%) — on garde tout le haut de la photo,
              // l'air au-dessus de la tête sous la barre mobile.
              objectPosition: `50% ${HERO_CROP.mobileY}`,
              WebkitMaskImage: 'linear-gradient(180deg,#000 58%,transparent 100%)',
              maskImage: 'linear-gradient(180deg,#000 58%,transparent 100%)',
            }}
          />
          {/* Correctif 29/07 (VERIF-29 point 2) : le fondu bas rejoint la couleur LOCALE de la
              rampe (même dégradé horizontal que .hero-copy-mobile, masqué verticalement) et non
              plus l'ancre uniforme — la couture photo/rampe disparaît sur toute la largeur. */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: 'var(--hero-ref-ramp-solid)',
              WebkitMaskImage: 'linear-gradient(180deg,transparent 50%,#000 100%)',
              maskImage: 'linear-gradient(180deg,transparent 50%,#000 100%)',
            }}
            aria-hidden
          />
        </div>

        {/* Copie */}
        <div className="hero-copy-mobile relative z-10 flex items-center lg:min-h-[88vh] lg:bg-none">
          <Container className="w-full py-12 lg:py-24">
            <div className="max-w-[600px] pt-2 lg:pt-8">
              <Reveal>
                {/* HERO HOME — l'eyebrow OR REVIENT (décision Dr 28/07). Non pas #c9a96e (2,70:1
                    sur la rampe) mais le nouveau --or-sur-rouge #f9d99b (text-or-clair) : 4,87:1
                    sur le pixel réel #91454a (≥4,5, +5 % de marge). Filet or assorti. */}
                <p className="flex items-center gap-2.5 font-sans text-2xs font-semibold uppercase tracking-[0.24em] text-or-clair">
                  <span className="h-px w-6 bg-gradient-to-r from-or-clair to-or-clair/20" aria-hidden />
                  Cardiologue · Rythmologue interventionnelle
                </p>
              </Reveal>
              <div className="mt-5">
                <HeroHeadline />
              </div>
              <Reveal delay={0.45}>
                <div className="mt-6 max-w-[280px]">
                  <ECGLine variant="resolved" height={44} strokeWidth={1.5} stroke="var(--color-or-clair)" />
                </div>
              </Reveal>
              <Reveal delay={0.5}>
                {/* HERO HOME — chapô (corps) en craie PLEINE (offwhite ≥4,73 sur la course). Les
                    DEUX LIENS : OR sur les deux viewports (--or-sur-rouge #f9d99b, text-or-clair) —
                    décision Bens 29/07, l'homogénéité or prime sur l'arbitrage craie-mobile du
                    28/07 ; le ratio réel mobile est mesuré et reporté par gold_audit (la copie
                    mobile traverse la bande claire de la rampe, l'or y descend sous 4,5 —
                    dette assumée, souligné conservé pour l'affordance lien). */}
                <p className="mt-5 max-w-[46ch] text-lg text-craie">
                  Dr Sana Amraoui · Cardiologue rythmologue · Cheffe d’unité au département de cardiologie et d’arythmie, <a href="https://www.american-hospital.org/trouver-un-medecin/sana-amraoui" target="_blank" rel="noopener noreferrer" className="font-semibold text-or-clair underline underline-offset-4">Hôpital Américain de Paris</a> et CEO <Link to="/cardio-check-up" className="font-semibold text-or-clair underline underline-offset-4">Cardio Check-Up</Link>.
                </p>
              </Reveal>
              <Reveal delay={0.58}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <a
                    href={DOCTOLIB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-card bg-action px-6 py-3.5 text-sm font-semibold text-craie shadow-btn transition-all duration-300 hover:-translate-y-0.5 hover:bg-action-hover hover:shadow-btn-hover sm:w-auto"
                  >
                    Prendre rendez-vous
                    <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
                  </a>
                  <a
                    href="#approche"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-card border border-craie/45 px-6 py-3.5 text-sm font-semibold text-craie transition-all duration-300 ease-calm hover:border-craie hover:bg-craie hover:text-bordeaux sm:w-auto"
                  >
                    Découvrir mon approche
                  </a>
                </div>
              </Reveal>
            </div>
          </Container>
        </div>

        {/* Bandeau chiffres — sur le voile, bas du hero (fond renforcé + contraste lisible) */}
        <div className="relative z-10 border-t border-or/25 bg-hero-g1/55 backdrop-blur-sm">
          <Container className="grid gap-x-6 gap-y-2 py-4 sm:grid-cols-3">
            {heroStats.map((s) => (
              <p key={s} className="flex items-start gap-2 font-sans font-medium text-[13px] uppercase tracking-[0.08em] leading-snug text-craie/95">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-or-clair" aria-hidden />
                {s}
              </p>
            ))}
          </Container>
        </div>
      </Section>

      {/* ── Barre 3 cellules (recolorée, hors marine) ── */}
      <InfoBar />

      {/* ── B · TRUST BAR ── */}
      <Section className="border-b border-ardoise/8 bg-sable">
        <Container className="py-6">
          <div className="scroll-strip flex snap-x snap-mandatory gap-x-8 gap-y-2 overflow-x-auto sm:flex-wrap sm:justify-center sm:overflow-visible">
            {institutions.map((n) => (
              <span key={n} className="shrink-0 snap-start whitespace-nowrap font-display text-base text-brume">{n}</span>
            ))}
          </div>
        </Container>
      </Section>

      {/* ── COMPRENDRE — Qu'est-ce que la rythmologie (split latéral : prose ↔ ECG animé) ── */}
      <Section id="approche" className="bg-ivoire py-20 lg:py-28">
        <Container>
          <div className="grid items-stretch gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <Reveal>
              <div className="max-w-xl">
                <h2 className="text-3xl sm:text-4xl">Qu’est-ce que la rythmologie ?</h2>
                {/* v2.2 (F4) : TOUT le bloc est replié — le 1er paragraphe (définition) est
                    clampé à 2 lignes d'accroche (lead), les 2 suivants restent dans le panneau.
                    Texte inchangé, toujours intégralement dans le DOM. */}
                <ReadMore
                  lead={
                    <p className="mt-6 text-lg text-brume">
                      La rythmologie est la branche de la cardiologie dédiée à l’étude et à la prise en charge des troubles du rythme cardiaque. Elle comporte deux volets complémentaires : un volet <strong className="font-semibold text-ardoise">diagnostique</strong>, qui permet d’identifier et de caractériser les troubles du rythme cardiaque lorsque celui-ci est trop lent (bradycardie), trop rapide (tachycardie) ou irrégulier (arythmie) ; et un volet <strong className="font-semibold text-ardoise">thérapeutique</strong>, qui vise le traitement des arythmies lorsque cela est nécessaire.
                    </p>
                  }
                >
                  <p className="text-lg text-brume">
                    Le <strong className="font-semibold text-ardoise">Dr Amraoui est rythmologue interventionnelle</strong>, une spécialisation qui l’engage non seulement dans le diagnostic fin des troubles du rythme, mais également dans leur prise en charge interventionnelle, grâce à des interventions mini-invasives faisant appel aux techniques les plus innovantes.
                  </p>
                  <p className="text-lg text-brume">
                    <strong className="font-semibold text-ardoise">Le saviez-vous ?</strong> Une personne sur quatre de plus de 40 ans développera une arythmie de type fibrillation atriale au cours de sa vie, faisant de cette arythmie la plus fréquente des troubles du rythme cardiaque. Ce risque augmente nettement avec l’âge, touchant près de 8 personnes sur 10 après 65 ans. Longtemps silencieuse, un patient sur trois ne ressent aucun symptôme, ce qui justifie un dépistage régulier.
                  </p>
                </ReadMore>
                <Link to="/faq" className="link-underline mt-6 inline-block text-sm font-semibold text-ardoise">
                  Les questions fréquentes
                </Link>
              </div>
            </Reveal>
            {/* Panneau signature « tracé vivant » — ECG animé, desktop uniquement (allège le mobile) */}
            <Reveal delay={0.1} className="hidden h-full lg:block">
              <div className="grain grain-dark relative flex h-full min-h-[300px] items-center justify-center overflow-hidden rounded-xl2 bg-gradient-to-br from-encre to-encre-nuit p-10">
                <ECGLine variant="calm" height={200} strokeWidth={1} stroke="var(--color-or-clair)" className="absolute inset-x-8 top-1/2 -translate-y-1/2 opacity-[0.12]" />
                <ECGLine variant="resolved" height={120} strokeWidth={1.5} stroke="var(--color-or-clair)" loop className="relative z-10 w-full" />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ── [02] IDENTIFIER — vos symptômes ── */}
      <Section className="bg-sable py-16 lg:py-24">
        <Container>
          <Reveal>
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <div className="flex justify-center">
                <Eyebrow center>Vos symptômes</Eyebrow>
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl">Mettre un nom sur ce que ressent votre cœur</h2>
            </div>
          </Reveal>
          {/* v2.2 (F8) : la rangée de cartes dérive doucement en X pendant le scroll
              (desktop only, reduced-motion respecté, transform only — réf rythmopole). */}
          <ScrollDrift from={-28} to={28} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {conditionCards.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.08} className={i === 0 ? 'md:col-span-2 lg:col-span-1' : ''}>
                <Link
                  to={`/arythmies/${c.slug}`}
                  className="frame-premium frame-premium-hover group flex h-full flex-col justify-between rounded-xl2 p-7 shadow-warm transition-all duration-200 hover:-translate-y-1 hover:shadow-warm-lift"
                >
                  <div>
                    <h3 className="font-display text-2xl text-marine">{c.name}</h3>
                    <p className="mt-3 text-sm text-brume">{c.stat}</p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-bordeaux">En savoir plus <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span></span>
                </Link>
              </Reveal>
            ))}
          </ScrollDrift>
        </Container>
      </Section>

      {/* ── [03] TRAITER — mes traitements (bande sombre, signature ECG) ──
          v2.8 (M2, demande Dr 23/07) : le tracé signature raconte désormais DEUX phases —
          fibrillation atriale (moitié gauche) → rythme sinusal retrouvé (moitié droite),
          lecture avant/après traitement — dessiné au scroll avec montée d'intensité or
          (EcgSignature). La légende ci-dessous (copie DESIGN écrite par l'équipe pour
          décrire ce décor, pas du contenu cliente) est alignée sur le nouveau tracé :
          l'ancienne décrivait 3 phases et devenait factuellement fausse. */}
      <Section className="grain grain-dark relative overflow-hidden bg-gradient-to-b from-encre to-encre-nuit py-20 text-craie lg:py-28">
        <Container className="relative z-10">
          <EcgSignature height={118} strokeWidth={2.25} className="mb-10 w-full lg:mb-14" />
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="flex items-center justify-center gap-3 font-sans text-2xs font-medium uppercase tracking-eyebrow text-or-clair">
                <span className="h-px w-6 bg-or/50" aria-hidden />Mes traitements
              </p>
              <h2 className="mt-3 text-3xl text-craie sm:text-4xl">Du diagnostic à la correction du rythme</h2>
              <p className="mx-auto mt-5 max-w-reading text-craie/70">
                Le tracé ci-dessus part d’une fibrillation, puis retrouve son ordre : l’image même
                de ce que permet une prise en charge bien menée.
              </p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-xl2 border border-craie/10 bg-craie/10 md:grid-cols-3">
            {treatmentBlocks.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.1}>
                <Link to={b.href} className="flex h-full flex-col bg-gradient-to-b from-encre to-encre-nuit p-7 transition-colors hover:from-encre-lift hover:to-encre-lift2">
                  <span className="font-display text-sm font-semibold text-or-clair">{b.n}</span>
                  <h3 className="mt-3 font-display text-2xl text-craie">{b.title}</h3>
                  <p className="mt-3 flex-1 text-sm text-craie/70">{b.desc}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-or-clair">En savoir plus <span aria-hidden>→</span></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* ── À propos (bio) ── */}
      <Section className="bg-ivoire py-20 lg:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <PhotoFrame ratio="3/4" src="/consultation.jpeg" alt="Dr Amraoui en consultation" label="Salle d’électrophysiologie · Hôpital Américain de Paris" />
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <Eyebrow>Dr Sana Amraoui</Eyebrow>
              <h2 className="mt-4 text-3xl sm:text-4xl">La précision de l’arythmie, la vision de la prévention</h2>
              <div className="mt-6 space-y-4 text-brume">
                <p>
                  Cheffe d’unité au département de cardiologie et d’arythmie à l’Hôpital Américain de
                  Paris, je traite les troubles du rythme par les techniques les plus avancées, dont
                  l’électroporation.
                </p>
                <p>
                  Formée à Bordeaux, Londres et New York, diplômée en économie de la santé de la London
                  School of Economics, j’associe la médecine de pointe à une vision entrepreneuriale de
                  la prévention, à travers Cardio Check-Up.
                </p>
                <p>
                  Femme à la tête d’une unité dans une sur-spécialité encore très masculine, j’attache
                  autant d’importance à l’excellence du geste qu’à la clarté de l’explication.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {badges.map((b) => (
                  <span key={b} className="rounded-full border border-or/40 bg-or/10 px-3 py-1 font-sans font-medium text-2xs uppercase tracking-eyebrow text-or-patine">
                    {b}
                  </span>
                ))}
              </div>
              <Link to="/dr-sana-amraoui" className="link-underline mt-7 inline-block text-sm font-semibold text-ardoise">
                Lire mon parcours complet →
              </Link>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* ── Blog ── */}
      <Section className="bg-sable py-16 lg:py-20">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow center>Comprendre & suivre</Eyebrow>
              <h2 className="mt-5 text-3xl sm:text-4xl">Guides & actualités</h2>
              <Link to="/blog" className="link-underline mt-5 inline-block text-sm font-semibold text-ardoise">Tout le blog →</Link>
            </div>
          </Reveal>
          <div className="scroll-strip mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible">
            {articles.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.08} className="min-w-[78%] snap-start sm:min-w-[42%] md:min-w-0">
                <Link to={`/blog/${a.slug}`} className="frame-premium frame-premium-hover group flex h-full flex-col rounded-xl2 p-6 shadow-warm transition-all duration-200 hover:-translate-y-1 hover:shadow-warm-lift">
                  <div className="flex items-center justify-between">
                    <span className={`rounded-full px-2.5 py-1 text-2xs font-semibold ${a.kind === 'Guide' ? 'bg-bordeaux/10 text-bordeaux' : 'bg-or/15 text-or-patine'}`}>{a.kind}</span>
                    <span className="font-sans font-medium text-[10px] uppercase tracking-eyebrow text-brume">{a.read}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl leading-snug text-marine group-hover:text-bordeaux">{a.title}</h3>
                  <p className="mt-3 flex-1 text-sm text-brume">{a.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* ── Cardio Check-Up (bande + photo cabinet : une vraie composition) ── */}
      <Section className="bg-ivoire py-8">
        <Container>
          <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
            <Reveal>
              <PhotoFrame ratio="3/2" src="/ia/consultation-cabinet.jpg" alt="Cabinet de consultation Cardio Check-Up" label="Cabinet de consultation" className="h-full" />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="grain grain-dark relative flex h-full flex-col justify-center overflow-hidden rounded-xl2 bg-gradient-to-br from-encre to-encre-nuit p-8 text-craie sm:p-10">
                <div className="relative z-10">
                  <p className="flex items-center gap-3 font-sans text-2xs font-medium uppercase tracking-eyebrow text-or-clair">
                    <span className="h-px w-6 bg-or/50" aria-hidden />Avant la maladie
                  </p>
                  <h2 className="mt-4 text-3xl text-craie sm:text-4xl">Cardio Check-Up : la prévention, pensée comme une startup</h2>
                  <p className="mt-4 max-w-reading text-craie/70">
                    Mon centre dédié au bilan cardiovasculaire personnalisé et à la prévention proactive.
                  </p>
                  <Link
                    to="/cardio-check-up"
                    className="group mt-6 inline-flex items-center justify-center gap-2 rounded-card border border-craie/45 px-6 py-3.5 text-sm font-semibold text-craie transition-all duration-300 ease-calm hover:border-craie hover:bg-craie hover:text-bordeaux"
                  >
                    Découvrir Cardio Check-Up
                    <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ── Reconnaissance ── */}
      <Section className="bg-sable py-16 lg:py-20">
        <Container>
          <Reveal>
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <Eyebrow center>Reconnaissance</Eyebrow>
              <h2 className="mt-5 text-3xl sm:text-4xl">Une expertise reconnue, en France et à l’international</h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {authority.map((m, i) => {
              const inner = (
                <figure className="frame-premium frame-premium-hover flex h-full flex-col rounded-xl2 p-6 shadow-warm transition-all duration-200 hover:-translate-y-1 hover:shadow-warm-lift">
                  <span className="eyebrow">{m.tag}</span>
                  <blockquote className="mt-3 font-display text-xl text-marine">{m.title}</blockquote>
                  <figcaption className="mt-1 text-sm text-brume">{m.org}</figcaption>
                </figure>
              )
              return (
                <Reveal key={m.title} delay={i * 0.07}>
                  {m.href ? <a href={m.href} target="_blank" rel="noopener noreferrer">{inner}</a> : inner}
                </Reveal>
              )
            })}
          </div>
        </Container>
      </Section>

      {/* ── CTA final — ROUGE DR : BANDEAU partagé (--rouge-bandeau, 157°). L'eyebrow or vit
          sur la moitié burgundy-deep (0→46 %, 5,97:1) ; le rouge peint le pied, où seul le
          texte offwhite passe (8,40:1). Reprend le principe v2.9 (or sur la moitié sombre)
          via la variable unique — plus aucun dégradé rouge écrit en dur. */}
      <Section className="bandeau-rouge grain grain-dark relative overflow-hidden py-20 text-craie lg:py-24">
        <Container className="relative z-10 text-center">
          <Reveal>
            <p className="flex items-center justify-center gap-3 font-sans text-2xs font-medium uppercase tracking-eyebrow text-or-clair">
              <span className="h-px w-6 bg-or/50" aria-hidden />Besoin d’un avis ?
            </p>
            <h2 className="mx-auto mt-5 max-w-3xl text-4xl text-craie sm:text-5xl">Remettons votre cœur en rythme.</h2>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={DOCTOLIB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-card bg-craie px-7 py-4 text-base font-semibold text-bordeaux shadow-lift transition-transform hover:-translate-y-0.5 sm:w-auto"
              >
                Prendre rendez-vous →
              </a>
              <a href={`tel:${site.phones[0].replace(/\s/g, '')}`} className="w-full rounded-card border border-craie/45 px-7 py-4 text-base font-semibold text-craie transition-all duration-300 ease-calm hover:border-craie hover:bg-craie hover:text-bordeaux sm:w-auto">
                {site.phones[0]}
              </a>
            </div>
            <p className="mt-8 text-sm text-craie/70">
              {site.email} · Hôpital Américain de Paris (Neuilly-sur-Seine) · Cabinet de consultation, Paris
            </p>
          </Reveal>
        </Container>
      </Section>
    </>
  )
}
