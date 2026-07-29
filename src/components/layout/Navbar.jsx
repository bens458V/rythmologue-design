import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import MobileDrawer from './MobileDrawer'
import OgImage from '../ui/OgImage'
import { site, DOCTOLIB_URL } from '../../data/site'

// Max 5 top-level items (critique §1). Cardio Check-Up + Montres demoted.
export const primaryNav = [
  {
    label: 'Arythmies',
    href: '/arythmies',
    children: [
      { label: 'Généralités', href: '/arythmies/palpitations' },
      { label: 'Types', href: '/arythmies/types-tachycardie' },
      { label: 'Fibrillation atriale', href: '/arythmies/fibrillation-atriale' },
      { label: 'Holter implantable', href: '/arythmies/holter-implantable' },
    ],
  },
  {
    label: 'Traitements',
    href: '/traitements',
    children: [
      { label: 'Ablation par cathéter', href: '/traitements/ablation-catheter' },
      { label: 'Pacemaker', href: '/traitements/pacemaker' },
      { label: 'Défibrillateur', href: '/traitements/defibrillateur' },
    ],
  },
  { label: 'Montres connectées', href: '/montres-connectees-telesuivi' },
  { label: 'Blog', href: '/blog' },
  { label: 'À propos', href: '/dr-sana-amraoui' },
]
// FAQ retirée de la nav (revue CEO V2.1) — App.jsx gelé, route /faq intacte, accessible
// via les liens FAQ des pages (PageFaq) et le footer.

function LogoMark({ className = '', onHero = false }) {
  // Glyphe ECG or, ALIGNÉ sur l'or contextuel (28/07) : sur le hero (fond rouge/sombre) il
  // rejoint --or-sur-rouge #f9d99b — l'or de tout le texte or posé sur rouge — pour ne plus
  // faire cohabiter deux ors à l'écran. Sur la barre scrollée CLAIRE (crème), il garde
  // gold-deep #7a5d28 (--c-logo-ecg), lisible ~5:1 (le #f9d99b y serait illisible). Le cadre
  // suit currentColor (craie/marine), inchangé.
  return (
    <svg width="34" height="34" viewBox="0 0 36 36" aria-hidden className={className}>
      <rect x="1" y="1" width="34" height="34" rx="8" fill="none" stroke="currentColor" strokeOpacity="0.35" />
      {/* v2.8 (M2) : glyphe = micro-QRS (déclinaison de la nouvelle signature), fin du zigzag. */}
      <path d="M5 18h6l1.5 2 2.5-12 2.5 13 1.5-3h12" fill="none"
        stroke={onHero ? 'rgb(var(--or-sur-rouge-rgb))' : 'rgb(var(--c-logo-ecg))'} strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [openDrawer, setOpenDrawer] = useState(false)
  const [openMenu, setOpenMenu] = useState(null) // which desktop dropdown is open
  const closeTimer = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpenDrawer(false); setOpenMenu(null) }, [pathname])

  // Escape ferme le dropdown ouvert quel que soit le porteur du focus (survol souris
  // → focus sur body, focus sur le lien parent, focus dans le popover) : un onKeyDown
  // posé sur le popover ne couvrait que le dernier cas (D1, run fonctionnel 29/07).
  useEffect(() => {
    if (!openMenu) return
    const onKey = (e) => e.key === 'Escape' && setOpenMenu(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openMenu])

  // Toutes les pages ont désormais un hero sombre en tête (home immersif + PageHero
  // sombre sur les pages intérieures). Tant qu'on n'a pas scrollé, le texte nav est
  // clair ; dès que la barre ivoire givre au scroll, il repasse en navy.
  const onHero = !scrolled
  const textCls = onHero ? 'text-craie' : 'text-marine'

  // v2.7 (L1) — retour Bens : l'outline translucide au repos (v2.5.1 J1 : fond
  // transparent + bordure craie/45) se voyait MAL sur le hero sombre, surtout quand
  // une photo claire passe derrière. L'état repos sur hero devient le blanc PLEIN
  // qui n'existait qu'au hover : fond craie 100 % opaque, texte `action` (7:1 pal A ·
  // 6,9:1 pal B), aucune transparence ni blur — lisible dès le chargement. Le hover
  // n'est plus une bascule mais une variation légère : craie chaude + ombre accrue
  // (le lift -translate-y existant est conservé). L'état SCROLLÉ reste l'outline
  // action sur barre claire (inchangé), transition douce entre les deux.
  const ctaCls = onHero
    ? 'border-craie bg-craie text-action shadow-btn hover:border-craie-soft hover:bg-craie-soft hover:shadow-btn-hover'
    : 'border-action/50 text-action hover:border-action hover:bg-action hover:text-craie'

  const hoverOpen = (label) => { clearTimeout(closeTimer.current); setOpenMenu(label) }
  const hoverClose = () => { closeTimer.current = setTimeout(() => setOpenMenu(null), 120) }

  const isActive = (href) => pathname === href || pathname.startsWith(href + '/')

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-calm ${
        scrolled ? 'bg-craie/90 shadow-nav backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      {/* Mobile utility strip — phone always one tap away (critique §1) */}
      <a
        href={`tel:${site.phones[0].replace(/\s/g, '')}`}
        className={`flex items-center justify-center gap-2 py-1.5 text-2xs font-medium tracking-wide transition-colors lg:hidden ${
          scrolled ? 'bg-encre text-craie' : 'bg-encre/80 text-craie backdrop-blur-sm'
        }`}
      >
        <span aria-hidden>☏</span> Secrétariat · {site.phones[0]}
      </a>

      <div className={`container-edge flex items-center justify-between gap-6 transition-[height] duration-300 ease-calm ${scrolled ? 'h-[58px]' : 'h-[74px]'}`}>
        {/* Logo */}
        <Link to="/" className={`flex items-center gap-3 ${textCls}`} aria-label="Accueil, Dr Sana Amraoui">
          <LogoMark onHero={onHero} />
          <span className="hidden sm:block leading-none">
            <span className="block whitespace-nowrap font-display text-xl font-semibold tracking-tightish">Dr Sana Amraoui</span>
            <span className="mt-0.5 block font-sans text-[11px] font-medium uppercase tracking-[0.14em] opacity-70">
              Cardiologue · Rythmologue
            </span>
          </span>
        </Link>

        {/* Desktop nav (≥1024px). 5 items (FAQ retirée) : gap resserré à 1024-1280 puis élargi
            en xl. Chaque item est `whitespace-nowrap` : « À propos » / « Montres connectées » ne
            doivent jamais casser sur deux lignes — on préfère resserrer le gap. */}
        <nav className="hidden items-center gap-5 xl:gap-7 lg:flex" aria-label="Navigation principale">
          {primaryNav.map((item) => (
            <div
              key={item.href}
              className="relative"
              onMouseEnter={() => item.children && hoverOpen(item.label)}
              onMouseLeave={hoverClose}
            >
              <Link
                to={item.href}
                className={`group flex items-center gap-1.5 whitespace-nowrap py-2 text-sm font-medium transition-colors ${textCls} ${
                  isActive(item.href) ? '' : 'opacity-85 hover:opacity-100'
                }`}
                aria-haspopup={item.children ? 'true' : undefined}
                aria-expanded={item.children ? openMenu === item.label : undefined}
                onFocus={() => item.children && hoverOpen(item.label)}
              >
                {item.label}
                {/* v2.3 (G7) : caret SVG raffiné (le « ▼ » texte faisait générique). */}
                {item.children && (
                  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden
                    className={`opacity-70 transition-transform duration-200 ease-calm ${openMenu === item.label ? 'rotate-180' : ''}`}>
                    <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
                {/* active underline in accent — or clair sur le hero sombre, bordeaux sur la barre ivoire */}
                <span
                  className={`absolute -bottom-0.5 left-0 h-0.5 transition-all duration-300 ${onHero ? 'bg-or-clair' : 'bg-prune'} ${
                    isActive(item.href) ? 'w-full' : 'w-0'
                  }`}
                  aria-hidden
                />
              </Link>

              {/* v2.3 (G7) : popover dans le langage du site — carte craie à bord fin
                  bordeaux, caret losange, eyebrow de section à filet or, items à filet
                  latéral bordeaux→or au survol. Comportement INCHANGÉ (hover + timer,
                  focus, Escape, aria-haspopup/expanded, fermeture au changement de route). */}
              {item.children && (
                <div
                  className={`absolute left-0 top-full w-64 pt-3 transition-all duration-200 ease-calm ${
                    openMenu === item.label ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
                  }`}
                >
                  <div className="relative rounded-xl2 border border-bordeaux/15 bg-craie shadow-lift">
                    <span
                      aria-hidden
                      className="absolute -top-[6px] left-7 h-2.5 w-2.5 rotate-45 rounded-[2px] border-l border-t border-bordeaux/15 bg-craie"
                    />
                    <p className="flex items-center gap-2 px-5 pb-1.5 pt-4 font-sans text-2xs font-medium uppercase tracking-eyebrow text-or-patine">
                      <span aria-hidden className="h-px w-4 bg-or/60" />
                      {item.label}
                    </p>
                    <div className="p-2 pt-0.5">
                      {item.children.map((c) => (
                        <Link
                          key={c.href}
                          to={c.href}
                          className="group/item flex items-center gap-2.5 rounded-lg px-3 py-2.5 font-sans text-sm text-ardoise transition-colors duration-200 hover:bg-craie-soft hover:text-bordeaux"
                        >
                          <span
                            aria-hidden
                            className="h-4 w-[3px] shrink-0 rounded-full bg-gradient-to-b from-bordeaux to-or opacity-0 transition-opacity duration-200 group-hover/item:opacity-100"
                          />
                          <span className="transition-transform duration-200 ease-calm group-hover/item:translate-x-0.5">{c.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-3">
          <a
            href={DOCTOLIB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden whitespace-nowrap rounded-card border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ease-calm hover:-translate-y-0.5 xl:inline-flex ${ctaCls}`}
          >
            Prendre rendez-vous&nbsp;→
          </a>

          {/* CTA abrégé — 640-1279 : même avec 5 items (FAQ retirée), le CTA complet déborde
              encore le viewport à 1024 (mesuré : ctaRight 1037 > 1024) → « RDV → » jusqu'à xl. */}
          <a
            href={DOCTOLIB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden whitespace-nowrap rounded-card border px-4 py-2 text-sm font-semibold transition-all duration-300 ease-calm sm:inline-flex xl:hidden ${ctaCls}`}
          >
            RDV&nbsp;→
          </a>

          {/* Hamburger (tablet + mobile) */}
          <button
            onClick={() => setOpenDrawer(true)}
            className={`flex h-11 w-11 items-center justify-center rounded-lg lg:hidden ${textCls}`}
            aria-label="Ouvrir le menu"
            aria-expanded={openDrawer}
            aria-controls="mobile-drawer"
          >
            <div className="space-y-[5px]">
              <span className="block h-0.5 w-6 rounded-full bg-current" />
              <span className="block h-0.5 w-6 rounded-full bg-current" />
              <span className="block h-0.5 w-6 rounded-full bg-current" />
            </div>
          </button>
        </div>
      </div>

    </header>

    {/* Rendered OUTSIDE <header>: the scrolled header uses backdrop-filter,
        which would otherwise become the containing block for this fixed
        overlay and mis-position it after scrolling. */}
    {/* og:image global — vit ici car Seo.jsx et App.jsx sont gelés (cf. OgImage.jsx) */}
    <OgImage />
    <MobileDrawer open={openDrawer} onClose={() => setOpenDrawer(false)} nav={primaryNav} />
    </>
  )
}
