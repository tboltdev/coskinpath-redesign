import { Outlet } from 'react-router-dom';
import { CommentLayer } from '@thunderbolt/devy-review';
import Header from './Header';
import Footer from './Footer';
import ResponsivePreview from './ResponsivePreview';
import { SERVICE_ITEMS } from '../../data/chrome';

/**
 * Friendly page names for the review panel's "All pages" list.
 *
 * This is the one thing the shared review widget can't know — every site's nav is
 * different — so it's passed in rather than imported by the widget. v2 has no single
 * NAV_ITEMS list: the nav is the three top-level links (hardcoded in Header.tsx) plus
 * the Services disclosure children (SERVICE_ITEMS), so the map is built from both.
 * Unlisted routes fall back to a de-slugified title inside the widget.
 */
const ROUTE_LABELS: Record<string, string> = {
  '/': 'Home',
  '/about': 'About',
  '/contact': 'Contact',
  ...Object.fromEntries(SERVICE_ITEMS.map((s) => [s.path, s.label])),
};

export default function Layout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
      {/* Staging-only chrome. Gated HERE (not just internally) so Vite tree-shakes
          both modules out of the production bundle entirely — an internal
          `if (!import.meta.env.DEV) return null` still leaves the hooks that run
          before it (and their string literals) in the built JS.

          The review widget's own strip guard (apply:'build') independently FAILS the
          build if this guard is ever dropped, or if its CSS/avatar reach dist/ by any
          other route — see vite.config.ts. */}
      {import.meta.env.DEV && <ResponsivePreview />}
      {import.meta.env.DEV && <CommentLayer routeLabels={ROUTE_LABELS} />}
    </>
  );
}
