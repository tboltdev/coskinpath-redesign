import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { devyReview } from '@thunderbolt/devy-review/vite';

export default defineConfig({
  // The review widget is ONE SHARED PACKAGE (@thunderbolt/devy-review), not a
  // per-project copy. Four hand-maintained copies is exactly how the four sites
  // drifted apart — only this one ever got Linkify, none of the others got
  // reply-delete.
  //
  // devyReview() returns three plugins:
  //   comments-api  (serve) — THIS project's feedback/comments.json, nobody else's
  //   assets        (serve) — the widget's CSS + brand marks + Devy's avatar,
  //                           served from inside the package, never from public/
  //   strip-guard   (build) — FAILS the build if any of that reached dist/
  plugins: [react(), ...devyReview()],
  // Port/tunnel config is deliberately NOT the package's business — each project
  // pins a different dev port and a shared default would collide the moment two ran
  // at once. 5179 is coskinpath's review port (matches the v1 tunnel target);
  // strictPort so a tunnel stays stable across dev-server restarts. allowedHosts
  // lets a Cloudflare quick-tunnel host reach the dev server for team review (Vite
  // blocks unknown Hosts by default — anti DNS-rebinding; localhost always works).
  server: { port: 5179, strictPort: true, allowedHosts: ['.trycloudflare.com'] },
});
