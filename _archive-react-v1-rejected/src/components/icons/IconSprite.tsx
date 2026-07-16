// Self-contained inline SVG icon sprite — ported verbatim from design/html/*.html
// (both pages share the identical sprite). Mounted once in Layout; individual
// icons are then rendered anywhere via <Icon name="microscope" />.
export function IconSprite() {
  return (
    <svg style={{ display: 'none' }} aria-hidden="true">
      <symbol id="icon-check" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" /></symbol>
      <symbol id="icon-microscope" viewBox="0 0 24 24"><path d="M9 19h8M12 19v-4M8 3l4 4M6 15a6 6 0 1 1 8.66 5.37M14 12l3-3M17 9l3 3-2 2-3-3z" /></symbol>
      <symbol id="icon-layers" viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 8l9 5 9-5" /></symbol>
      <symbol id="icon-flask" viewBox="0 0 24 24"><path d="M9 3h6M10 3v6l-6 10a1.5 1.5 0 0 0 1.3 2.3h13.4A1.5 1.5 0 0 0 20 19L14 9V3M8 15h8" /></symbol>
      <symbol id="icon-chat" viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></symbol>
      <symbol id="icon-shield" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></symbol>
      <symbol id="icon-users" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></symbol>
      <symbol id="icon-handshake" viewBox="0 0 24 24"><path d="M11 17l-2 2a2 2 0 0 1-3-3l5-5 2 2 4-4 4 4-4 4M8 12L3 7l3-3 5 5M13 13l3 3" /></symbol>
      <symbol id="icon-grid" viewBox="0 0 24 24"><path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z" /></symbol>
      <symbol id="icon-building" viewBox="0 0 24 24"><path d="M3 21h18M6 21V5l6-2 6 2v16M10 9h1M13 9h1M10 13h1M13 13h1M10 17h1M13 17h1" /></symbol>
      <symbol id="icon-phone" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.4 2.1L8 9.9a16 16 0 0 0 6 6l1.4-1.4a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.8 2.2z" /></symbol>
      <symbol id="icon-mail" viewBox="0 0 24 24"><path d="M4 4h16v16H4zM4 6l8 7 8-7" /></symbol>
      <symbol id="icon-pin" viewBox="0 0 24 24"><path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></symbol>
      <symbol id="icon-fb" viewBox="0 0 24 24"><path d="M14 9h3V6h-3a4 4 0 0 0-4 4v2H8v3h2v6h3v-6h3l1-3h-4v-2a1 1 0 0 1 1-1z" /></symbol>
      <symbol id="icon-in" viewBox="0 0 24 24"><path d="M4 4h4v16H4zM6 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM11 9h4v11h-4zM11 13a4 4 0 0 1 8 0v7h-4v-6a1.5 1.5 0 0 0-3 0" /></symbol>
      <symbol id="icon-menu" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18" /></symbol>
      <symbol id="icon-close" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12" /></symbol>
      <symbol id="icon-fax" viewBox="0 0 24 24"><path d="M6 3h9l3 3v6H6zM6 12H4a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2M15 21H9v-6h6z" /></symbol>
    </svg>
  )
}
