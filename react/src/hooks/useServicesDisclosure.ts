import { useEffect, useRef, useState } from 'react';

/**
 * Desktop "Services" disclosure — hover AND click/focus, faithfully ported
 * from home.html's inline <script> (see DESIGN.md "Navigation — FINALISED").
 *
 * The `pinned` flag is load-bearing — do NOT simplify it away. On a
 * hover-capable pointer the mouse is, by definition, hovering when it
 * clicks — so a naive click-toggle would slam the menu shut the instant you
 * click it (hover opened it -> the click toggles it closed). Contract:
 * hover opens TRANSIENTLY; a click PINS it open; a second click unpins and
 * closes; keyboard opens pinned straight away. Hover handlers are gated
 * behind (hover: hover) and (pointer: fine) so touch devices never
 * phantom-open it. Mouseleave closes after a 150ms timer, only if not
 * pinned and focus is not inside.
 */
export function useServicesDisclosure() {
  const wrapRef = useRef<HTMLLIElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const [expanded, setExpanded] = useState(false);
  const pinnedRef = useRef(false);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  function getItems(): HTMLAnchorElement[] {
    const menu = menuRef.current;
    return menu ? Array.from(menu.querySelectorAll('a')) : [];
  }

  function open() {
    setExpanded(true);
  }
  function close() {
    pinnedRef.current = false;
    setExpanded(false);
  }
  function closeAndFocus() {
    close();
    btnRef.current?.focus();
  }
  function focusItem(i: number) {
    const items = getItems();
    if (!items.length) return;
    items[(i + items.length) % items.length].focus();
  }

  function handleTriggerClick(e: React.MouseEvent) {
    e.preventDefault();
    if (pinnedRef.current) {
      close();
    } else {
      pinnedRef.current = true;
      open();
    }
  }

  function handleTriggerKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      pinnedRef.current = true;
      open();
      focusItem(0);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      pinnedRef.current = true;
      open();
      focusItem(-1);
    } else if (e.key === 'Escape' && expanded) {
      e.preventDefault();
      close();
    }
  }

  function handleMenuKeyDown(e: React.KeyboardEvent) {
    const items = getItems();
    const i = items.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === 'Escape') {
      e.preventDefault();
      closeAndFocus();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      focusItem(i + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      focusItem(i - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      focusItem(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      focusItem(items.length - 1);
    }
  }

  function handleMouseEnter() {
    if (!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches)) return;
    clearTimeout(hoverTimerRef.current);
    open();
  }
  function handleMouseLeave() {
    if (!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches)) return;
    clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      const wrap = wrapRef.current;
      if (!pinnedRef.current && wrap && !wrap.contains(document.activeElement)) close();
    }, 150);
  }

  function handleFocusOut(e: React.FocusEvent) {
    const wrap = wrapRef.current;
    if (wrap && !wrap.contains(e.relatedTarget as Node)) close();
  }

  // click-outside + global Escape
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      const wrap = wrapRef.current;
      if (wrap && !wrap.contains(e.target as Node)) close();
    }
    function onDocKeyDown(e: KeyboardEvent) {
      const wrap = wrapRef.current;
      if (e.key === 'Escape' && expanded && wrap && !wrap.contains(document.activeElement)) close();
    }
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onDocKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onDocKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expanded]);

  return {
    wrapRef,
    btnRef,
    menuRef,
    expanded,
    handleTriggerClick,
    handleTriggerKeyDown,
    handleMenuKeyDown,
    handleMouseEnter,
    handleMouseLeave,
    handleFocusOut,
  };
}
