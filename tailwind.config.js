/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // ═══ PALETTE 1 — HÉRITAGE BORDEAUX (actée équipe · réf maquettes/iteration8-palettes/p1-bordeaux) ═══
        // RÈGLE : fond ivoire · bordeaux dominant (surfaces + action) · or en accent.
        // Marine / navy = TEXTE UNIQUEMENT (titres, bouton fantôme). AUCUN aplat bleu (décision CEO).
        bordeaux: { DEFAULT: '#7B1C42', deep: '#5C1030', soft: '#A85875', glow: '#9E3358' }, // dominant + action
        or: { DEFAULT: '#C9A96E', patine: '#9A7526', clair: '#E4C88E', soft: '#E2D2B0' }, // patine (#9A7526)=AA texte sur ivoire · clair (#E4C88E)=texte or sur fond sombre
        craie: { DEFAULT: '#FFFDF9', soft: '#FAF7F2', pure: '#FFFFFF' },   // ivoire — cartes & texte sur sombre
        // Fonds de SECTION chauds (polish v2.2) : 2 nuances de crème alternées pour rythmer
        // la lecture verticale — les cartes claires (craie-pure) se détachent sur fond chaud.
        ivoire: { DEFAULT: '#FAF4E9' },                                    // crème claire — fond de section
        sable: { DEFAULT: '#F2E9D8' },                                     // crème soutenue — fond de section alterné
        encre: { DEFAULT: '#2B0F1D', nuit: '#1E0A14' },                    // bandes sombres = bordeaux-noir (JAMAIS navy)
        marine: { DEFAULT: '#0E2F47', soft: '#2B5672', deep: '#0E2F47' },  // navy — TEXTE seul (titres, ghost)
        ardoise: { DEFAULT: '#1D272F', soft: '#3A444E' },                  // corps de texte (foncé)
        brume: { DEFAULT: '#5A6570', light: '#8A94A0' },                   // légendes / texte secondaire
        petrole: { DEFAULT: '#7B1C42', glow: '#9E3358' },                  // trait ECG → bordeaux (réf p1)

        // ── Alias legacy → remappés pour que les 12 pages se re-skinnent seules (aucune chaîne touchée).
        signal: { DEFAULT: '#7B1C42', deep: '#5C1030', soft: '#A85875', glow: '#9E3358' }, // action → bordeaux
        prune: { DEFAULT: '#7B1C42', deep: '#5C1030', soft: '#A85875' },                    // → bordeaux
        alert: { DEFAULT: '#7B1C42', soft: '#E7C6D3' },                                     // callouts → bordeaux
        ink: { DEFAULT: '#0E2F47', soft: '#2B5672', mute: '#3A444E' },   // → navy (titres, TEXTE)
        paper: { DEFAULT: '#FFFDF9', warm: '#FAF7F2', pure: '#FFFFFF' }, // → ivoire
        gold: { DEFAULT: '#C9A96E', patine: '#9A7526', clair: '#E4C88E', soft: '#E2D2B0' }, // → or
        slate: { DEFAULT: '#5A6570', light: '#8A94A0' },                 // → brume
      },
      fontFamily: {
        // Réf actée : Fraunces (display) · Inter (corps) · Space Mono (chiffres [01][02][03], data).
        display: ['Fraunces', 'Georgia', 'serif'],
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
        // Ombres à 2 couches, teintées marine (43,86,114) et bordeaux (123,28,66) — jamais noires ni dures.
        // Couche 1 = contact 1px · Couche 2 = portée diffuse basse opacité (réf hero-cisele).
        card: '0 1px 2px rgba(43,86,114,0.06), 0 12px 32px rgba(43,86,114,0.08)',
        lift: '0 1px 2px rgba(43,86,114,0.06), 0 18px 44px -20px rgba(43,86,114,0.22)',
        panel: '0 1px 2px rgba(43,86,114,0.06), 0 18px 44px -20px rgba(43,86,114,0.22)',
        photo: '0 2px 6px rgba(43,86,114,0.07), 0 24px 60px rgba(43,86,114,0.12)',
        chip: '0 1px 2px rgba(43,86,114,0.06), 0 12px 30px -16px rgba(43,86,114,0.20)',
        nav: '0 1px 2px rgba(43,86,114,0.06), 0 12px 32px rgba(43,86,114,0.08)',
        mon: '0 1px 2px rgba(14,47,71,0.12), 0 14px 34px rgba(14,47,71,0.16)',
        // v2.4 (H1) : ombres CHAUDES teintées bordeaux pour les cartes au frame-premium
        // (l'ombre grise/marine « tech » est remplacée par une portée bordeaux basse opacité).
        warm: '0 1px 2px rgba(123,28,66,0.05), 0 14px 36px -10px rgba(123,28,66,0.12)',
        'warm-lift': '0 2px 5px rgba(123,28,66,0.07), 0 22px 48px -16px rgba(123,28,66,0.20)',
        btn: '0 1px 2px rgba(123,28,66,0.16), 0 10px 26px rgba(123,28,66,0.20)',
        'btn-hover': '0 2px 4px rgba(123,28,66,0.18), 0 16px 36px rgba(123,28,66,0.26)',
        accent: '0 1px 2px rgba(123,28,66,0.16), 0 10px 26px rgba(123,28,66,0.20)',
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
