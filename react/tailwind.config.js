/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  // The design's own CSS reset (ported verbatim into src/styles/shell.css) IS
  // the reset for this site. Tailwind's Preflight would fight it and silently
  // change rendering (different default margins/line-heights/etc). Off.
  corePlugins: {
    preflight: false,
    // The design ships its own `.container{max-width:1440px;margin:0 auto;
    // padding:0 var(--space-8)}` (shell.css). Tailwind's container core plugin
    // emits a colliding `.container` (width:100%, breakpoint max-widths capping
    // at 1280px, then widening to 1536px) that lands AFTER the design CSS in
    // source order and wins, shrinking/insetting every page. Off.
    container: false,
  },
  theme: {
    extend: {
      // Same hex values / slugs as DESIGN.md and (per the contract) the same
      // slugs the WordPress theme.json track will use, so the two builds stay
      // comparable. These tokens are available for the rare Tailwind utility
      // use, but the pages render from the ported CSS custom properties
      // (--color-wine etc in shell.css/pages/*.css), not from these utilities.
      colors: {
        wine: '#741B47',
        mauve: '#A64D79',
        blush: '#C17BA0',
        brick: '#7D1417',
        'maroon-ink': '#63001B',
        ink: '#212121',
        slate: '#424242',
        'near-black-maroon': '#0A0000',
        'blush-mist': '#FBF3F6',
        hairline: '#EAD9E1',
        cloud: '#F7F5F6',
      },
      fontFamily: {
        display: ['Raleway', 'sans-serif'],
        nav: ['Lato', 'sans-serif'],
        body: ['Roboto', 'sans-serif'],
      },
      borderRadius: {
        sm: '8px',
        md: '16px',
        lg: '32px',
        pill: '999px',
      },
      boxShadow: {
        1: '0 1px 3px rgba(10,0,0,.06)',
        2: '0 4px 6px rgba(10,0,0,.08)',
        3: '0 10px 20px rgba(116,27,71,.10)',
        4: '0 20px 48px rgba(116,27,71,.16)',
      },
      // DELIBERATELY NOT TOUCHED: theme.extend.spacing.
      // The design's spacing scale (--space-1..--space-32) lives ONLY as CSS
      // custom properties in shell.css, exactly as the source HTML has it.
      // Tailwind feeds `spacing` to h-*/w-* utilities too — that is exactly
      // how a previous React build's logo blew up to 128px (a height utility
      // resolved against the spacing scale instead of a literal pixel value).
    },
  },
  plugins: [],
};
