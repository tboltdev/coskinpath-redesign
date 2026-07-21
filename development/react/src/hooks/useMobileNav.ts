import { useEffect, useRef, useState } from 'react';

/**
 * Mobile hamburger drawer (<=900px) — faithfully ported from home.html's
 * inline <script>. Real <button> triggers, aria-expanded/aria-controls kept
 * in sync, Services sub-disclosure expands on tap (never hover-only), ESC
 * closes and returns focus to the hamburger, focus trapped while open with
 * the hamburger as the FIRST stop in the ring (so Shift+Tab from the first
 * link lands back on it), scrim click closes, body scroll locked while
 * open, crossing back above 900px force-closes and restores scroll.
 */
export function useMobileNav() {
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  function open() {
    setIsOpen(true);
    document.body.classList.add('nav-open');
  }
  function close(returnFocus: boolean) {
    setIsOpen(false);
    document.body.classList.remove('nav-open');
    if (returnFocus) toggleRef.current?.focus();
  }
  function toggle() {
    if (isOpen) close(false);
    else open();
  }
  function toggleServices() {
    setServicesOpen((v) => !v);
  }

  // the focus ring: the hamburger + every VISIBLE control in the panel. A
  // collapsed .m-submenu is display:none, so its links drop out of the ring
  // automatically and Tab never lands on an invisible link.
  function ring(): HTMLElement[] {
    const panel = panelRef.current;
    const toggle = toggleRef.current;
    if (!panel || !toggle) return [];
    const els = Array.from(
      panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    ).filter((el) => el.offsetParent !== null);
    return [toggle, ...els];
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        close(true);
        return;
      }
      if (e.key !== 'Tab') return;
      const r = ring();
      if (!r.length) return;
      const first = r[0];
      const last = r[r.length - 1];
      const active = document.activeElement as HTMLElement;
      if (r.indexOf(active) === -1) {
        e.preventDefault();
        first.focus();
        return;
      }
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    const MQ = window.matchMedia('(max-width: 900px)');
    function sync() {
      if (!MQ.matches && isOpen) close(false);
    }
    if (MQ.addEventListener) MQ.addEventListener('change', sync);
    else if ((MQ as any).addListener) (MQ as any).addListener(sync);
    window.addEventListener('resize', sync);
    return () => {
      if (MQ.removeEventListener) MQ.removeEventListener('change', sync);
      else if ((MQ as any).removeListener) (MQ as any).removeListener(sync);
      window.removeEventListener('resize', sync);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // route change should close the drawer (SPA nav has no full reload)
  function closeOnNavigate() {
    if (isOpen) close(false);
    if (servicesOpen) setServicesOpen(false);
  }

  return {
    toggleRef,
    panelRef,
    isOpen,
    servicesOpen,
    toggle,
    toggleServices,
    close,
    closeOnNavigate,
  };
}
