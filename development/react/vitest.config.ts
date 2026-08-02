import { defineConfig } from 'vitest/config'

/**
 * Project-local test config. Deliberately standalone (NOT vite.config.ts) so a unit
 * run doesn't drag in the React plugin, the dev-only review API, or the pinned
 * dev-server port.
 *
 * THE REVIEW WIDGET'S SUITE NO LONGER LIVES HERE. It moved into the widget itself —
 * @thunderbolt/devy-review — where it protects all four consuming sites instead of
 * only this one, and where the release script runs it before packing (so a broken
 * store or a regressed XSS gate can't be published to the other projects at all):
 *
 *   cd ../../packages/devy-review && npm test
 *
 * `--passWithNoTests` is in the npm script because this project currently has no
 * tests of its OWN. Add one under src/ and it runs here.
 */
export default defineConfig({
  test: {
    include: ['src/**/*.test.{ts,tsx}'],
    environment: 'node',
  },
})
