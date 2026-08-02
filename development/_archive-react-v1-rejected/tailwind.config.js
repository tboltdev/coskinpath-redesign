/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // ---- Color tokens — ported 1:1 from design/DESIGN.md §1 ----
      colors: {
        maroon: {
          900: '#63001b', // H1/H2/H3/H4, dark surfaces, CTA-band bg
        },
        garnet: {
          700: '#7d1417', // primary CTA bg (AA-passing swap for legacy coral)
          800: '#5c0f11', // primary CTA hover/active
        },
        plum: {
          700: '#741b47', // secondary accent — nav hover, feature icons
          500: '#a64d79', // mid tint (bold/large text only)
          300: '#c17ba0', // light tint — borders, trust-bar icon, hovers
        },
        surface: {
          tint: '#faf3f6', // alternating section bg
          DEFAULT: '#ffffff',
        },
        border: {
          DEFAULT: '#e8dee3', // hairline borders
        },
        ink: {
          900: '#222222', // nav text / UI icon default
        },
        body: {
          700: '#424242', // paragraph copy
        },
        focus: {
          DEFAULT: '#7d1417',
        },
        footer: {
          DEFAULT: '#1c0009', // site-footer bg (near-black maroon, not tokenized as a CSS var in source either)
        },
      },

      // ---- Typography — DESIGN.md §2 ----
      fontFamily: {
        sans: ['Raleway', 'sans-serif'], // body copy (Raleway serves both display and body)
        heading: ['Raleway', 'sans-serif'],
        ui: ['Lato', 'sans-serif'], // nav/buttons/eyebrows/chips/footer
      },
      fontSize: {
        display: ['3.25rem', { lineHeight: '1.1' }], // hero h1
        h1: ['2.5rem', { lineHeight: '1.15' }],
        h2: ['2rem', { lineHeight: '1.25' }],
        h3: ['1.375rem', { lineHeight: '1.35' }],
        h4: ['1.0625rem', { lineHeight: '1.4' }],
        'body-lg': ['1.125rem', { lineHeight: '1.7' }],
        body: ['1rem', { lineHeight: '1.75' }],
        caption: ['0.875rem', { lineHeight: '1.5' }],
        nav: ['0.75rem', { lineHeight: '1' }],
        button: ['0.9375rem', { lineHeight: '1' }],
        // responsive step-downs (@max-width:1024px / 640px in DESIGN.md §2)
        'display-tablet': ['2.5rem', { lineHeight: '1.1' }],
        'h2-tablet': ['1.625rem', { lineHeight: '1.25' }],
        'h1-mobile': ['2rem', { lineHeight: '1.15' }],
        'h2-mobile': ['1.5rem', { lineHeight: '1.25' }],
      },

      // ---- Spacing scale (4px base) — DESIGN.md §3 ----
      // Overrides the default Tailwind numeric spacing keys 1-10 to match the
      // design's named --space tokens exactly (gap-5/p-9/etc. == --space-5/--space-9).
      spacing: {
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        5: '24px',
        6: '32px',
        7: '48px',
        8: '64px',
        9: '96px',
        10: '128px',
      },

      // ---- Radii — DESIGN.md §4 ----
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '24px',
        full: '999px',
      },

      // ---- Layout — DESIGN.md §5 ----
      maxWidth: {
        container: '1280px',
      },
      height: {
        header: '88px',
      },

      // ---- Shadows (tinted maroon, not neutral grey) — DESIGN.md §6 ----
      boxShadow: {
        xs: '0 1px 2px rgba(34,17,23,0.06)',
        sm: '0 2px 8px rgba(34,17,23,0.08)',
        md: '0 8px 24px rgba(99,0,27,0.10)',
        lg: '0 16px 40px rgba(99,0,27,0.16)',
        header: '0 2px 16px rgba(34,17,23,0.08)',
      },

      // ---- Motion — DESIGN.md §7 ----
      // cubic-bezier(.4,0,.2,1) is Tailwind's built-in `ease-in-out` — reuse it.
      transitionDuration: {
        fast: '150ms',
        base: '220ms',
        slow: '420ms',
      },

      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 420ms cubic-bezier(.4,0,.2,1)',
      },
    },
  },
  plugins: [],
}
