/** @type {import('tailwindcss').Config} */

// v2.5 (I5) — les tokens couleur pointent sur les canaux CSS « R G B » définis dans
// globals.css (:root = Palette A « Héritage Bordeaux », html[data-palette="b"] = Palette B
// proposée). `<alpha-value>` préserve les modificateurs d'opacité (/25, /[0.08]).
// ⚠️ Rappel v2.4 : opacité Tailwind = multiples de 5, sinon syntaxe crochets [0.xx].
const v = (ch) => `rgb(var(${ch}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // ═══ PALETTE 1 — HÉRITAGE BORDEAUX (actée équipe · réf maquettes/iteration8-palettes/p1-bordeaux) ═══
        // RÈGLE : fond ivoire · bordeaux dominant (surfaces + action) · or en accent.
        // Marine / navy = TEXTE UNIQUEMENT (titres, bouton fantôme). AUCUN aplat bleu (décision CEO).
        bordeaux: { DEFAULT: v('--c-bordeaux'), deep: v('--c-bordeaux-deep'), soft: v('--c-bordeaux-soft'), glow: v('--c-bordeaux-glow') }, // dominant (surfaces)
        // v2.5 (I1) — couleur d'ACTION centralisée : TOUS les CTA primaires pleins
        // (nav, hero, StickyBookingBar, Button primary/signal, FloatingCall, drawer).
        action: { DEFAULT: v('--c-action'), hover: v('--c-action-hover') },
        or: { DEFAULT: v('--c-or'), patine: v('--c-or-patine'), profond: v('--c-or-profond'), clair: v('--c-or-clair'), soft: v('--c-or-soft') }, // patine=AA texte sur ivoire · profond=AA sur crème · clair=texte or sur sombre
        craie: { DEFAULT: v('--c-craie'), soft: v('--c-craie-soft'), pure: v('--c-craie-pure') },   // ivoire — cartes & texte sur sombre
        // Fonds de SECTION chauds (polish v2.2) : 2 nuances de crème alternées pour rythmer
        // la lecture verticale — les cartes claires (craie-pure) se détachent sur fond chaud.
        ivoire: { DEFAULT: v('--c-ivoire') },                                    // crème claire — fond de section
        sable: { DEFAULT: v('--c-sable') },                                      // crème soutenue — fond de section alterné
        creme: { DEFAULT: v('--c-creme') },                                      // fond carte lecteur (v2.4 H2)
        encre: { DEFAULT: v('--c-encre'), nuit: v('--c-nuit'), lift: v('--c-encre-lift'), lift2: v('--c-encre-lift2') }, // bandes sombres = bordeaux-noir (JAMAIS navy)
        marine: { DEFAULT: v('--c-navy'), soft: v('--c-navy-soft'), deep: v('--c-navy') },  // navy — TEXTE seul (titres, ghost)
        ardoise: { DEFAULT: v('--c-ardoise'), soft: v('--c-ardoise-soft') },     // corps de texte (foncé)
        brume: { DEFAULT: v('--c-brume'), light: v('--c-brume-light') },         // légendes / texte secondaire
        petrole: { DEFAULT: v('--c-bordeaux'), glow: v('--c-bordeaux-glow') },   // trait ECG → bordeaux (réf p1)
        // Heros sombres (PageHero + hero home) — centralisés pour la Palette B (I5).
        hero: { g1: v('--c-hero-g1'), g2: v('--c-hero-g2'), g3: v('--c-hero-g3'), g4: v('--c-hero-g4'), home: v('--c-hero-home'), home2: v('--c-hero-home2') },

        // ── Alias legacy → remappés pour que les 12 pages se re-skinnent seules (aucune chaîne touchée).
        signal: { DEFAULT: v('--c-bordeaux'), deep: v('--c-bordeaux-deep'), soft: v('--c-bordeaux-soft'), glow: v('--c-bordeaux-glow') }, // action → bordeaux
        prune: { DEFAULT: v('--c-bordeaux'), deep: v('--c-bordeaux-deep'), soft: v('--c-bordeaux-soft') },                    // → bordeaux
        // v2.9 : le dernier hex en dur du fichier (#E7C6D3, rose pâle hors palette CCU) est
        // remplacé par le canal bordeaux — `alert` n'est utilisé nulle part dans src/, donc
        // aucun rendu ne change ; l'objectif est qu'aucun hex ne subsiste hors des blocs de
        // palette. Une nuance claire se fabrique par opacité au point d'usage (bg-alert-soft/15).
        alert: { DEFAULT: v('--c-bordeaux'), soft: v('--c-bordeaux-soft') },                        // callouts → bordeaux
        ink: { DEFAULT: v('--c-navy'), soft: v('--c-navy-soft'), mute: v('--c-ardoise-soft') },   // → navy (titres, TEXTE)
        paper: { DEFAULT: v('--c-craie'), warm: v('--c-craie-soft'), pure: v('--c-craie-pure') }, // → ivoire
        gold: { DEFAULT: v('--c-or'), patine: v('--c-or-patine'), clair: v('--c-or-clair'), soft: v('--c-or-soft') }, // → or
        slate: { DEFAULT: v('--c-brume'), light: v('--c-brume-light') },                 // → brume
      },
      fontFamily: {
        // v2.8 (M3) : Cormorant Garamond — directive Maneesh « font to be same as
        // cardio-check-up.com » (relevé live : display Cormorant Garamond, corps Inter).
        // Remplace Source Serif 4 (v2.5 I2, elle-même après Fraunces).
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.75rem', { lineHeight: '1.4' }],
        xs: ['0.8125rem', { lineHeight: '1.5' }],
        sm: ['0.9375rem', { lineHeight: '1.6' }],
        base: ['1rem', { lineHeight: '1.65' }],
        lg: ['1.1875rem', { lineHeight: '1.55' }],
        xl: ['1.375rem', { lineHeight: '1.4' }],
        '2xl': ['1.75rem', { lineHeight: '1.2' }],
        '3xl': ['2.25rem', { lineHeight: '1.12' }],
        '4xl': ['2.75rem', { lineHeight: '1.08' }],
        '5xl': ['3.5rem', { lineHeight: '1.04' }],
        '6xl': ['4.5rem', { lineHeight: '1.0' }],
        '7xl': ['5.5rem', { lineHeight: '0.98' }],
      },
      letterSpacing: { eyebrow: '0.22em', tightish: '-0.02em', wide: '0.18em' },
      borderRadius: { card: '8px', xl2: '20px', pill: '999px' },
      maxWidth: { prose: '46ch', reading: '68ch', def: '720px', edge: '1160px' },
      spacing: {
        // Rythme d'espacement 8px strict (réf hero-cisele : 8·16·24·32·40·48·56·64·72).
        // La grille Tailwind par défaut couvre déjà les multiples de 8 (2,4,6,8,10,12,14,16,20…) ;
        // on ajoute les crans manquants du rythme.
        18: '4.5rem', // 72px — padding vertical hero
        22: '5.5rem', // 88px
      },
      boxShadow: {
        // Ombres à 2 couches, teintées via les canaux (--c-shadow-cool = marine acier,
        // --c-shadow-warm = dominante) — jamais noires ni dures ; suivent la Palette B.
        // Couche 1 = contact 1px · Couche 2 = portée diffuse basse opacité (réf hero-cisele).
        card: '0 1px 2px rgb(var(--c-shadow-cool) / 0.06), 0 12px 32px rgb(var(--c-shadow-cool) / 0.08)',
        lift: '0 1px 2px rgb(var(--c-shadow-cool) / 0.06), 0 18px 44px -20px rgb(var(--c-shadow-cool) / 0.22)',
        panel: '0 1px 2px rgb(var(--c-shadow-cool) / 0.06), 0 18px 44px -20px rgb(var(--c-shadow-cool) / 0.22)',
        photo: '0 2px 6px rgb(var(--c-shadow-cool) / 0.07), 0 24px 60px rgb(var(--c-shadow-cool) / 0.12)',
        chip: '0 1px 2px rgb(var(--c-shadow-cool) / 0.06), 0 12px 30px -16px rgb(var(--c-shadow-cool) / 0.20)',
        nav: '0 1px 2px rgb(var(--c-shadow-cool) / 0.06), 0 12px 32px rgb(var(--c-shadow-cool) / 0.08)',
        mon: '0 1px 2px rgb(var(--c-navy) / 0.12), 0 14px 34px rgb(var(--c-navy) / 0.16)',
        // v2.4 (H1) : ombres CHAUDES teintées bordeaux pour les cartes au frame-premium
        // (l'ombre grise/marine « tech » est remplacée par une portée bordeaux basse opacité).
        warm: '0 1px 2px rgb(var(--c-shadow-warm) / 0.05), 0 14px 36px -10px rgb(var(--c-shadow-warm) / 0.12)',
        'warm-lift': '0 2px 5px rgb(var(--c-shadow-warm) / 0.07), 0 22px 48px -16px rgb(var(--c-shadow-warm) / 0.20)',
        btn: '0 1px 2px rgb(var(--c-shadow-warm) / 0.16), 0 10px 26px rgb(var(--c-shadow-warm) / 0.20)',
        'btn-hover': '0 2px 4px rgb(var(--c-shadow-warm) / 0.18), 0 16px 36px rgb(var(--c-shadow-warm) / 0.26)',
        accent: '0 1px 2px rgb(var(--c-shadow-warm) / 0.16), 0 10px 26px rgb(var(--c-shadow-warm) / 0.20)',
      },
      transitionTimingFunction: { calm: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      keyframes: {
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        'ecg-draw': { to: { strokeDashoffset: '0' } },
        beat: { '0%,100%': { opacity: '0.5' }, '50%': { opacity: '1' } },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both',
        beat: 'beat 1s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
