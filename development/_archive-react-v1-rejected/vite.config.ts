import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteCommentsPlugin } from './plugins/viteCommentsPlugin'

export default defineConfig({
  plugins: [react(), viteCommentsPlugin()],
  // Allow a Cloudflare quick-tunnel host (*.trycloudflare.com) to reach the dev
  // server for team review. Vite blocks unknown Hosts by default (anti DNS
  // rebinding); localhost is always allowed regardless. Port pinned so a tunnel
  // target stays stable across dev-server restarts.
  server: { port: 5179, strictPort: true, allowedHosts: ['.trycloudflare.com'] },
})
