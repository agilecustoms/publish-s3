// Bundles the action with its dependencies into one minified file dist/index.js (action.yml runs it with node24)
import { build } from 'esbuild'

await build({
  entryPoints: ['src/index.ts'],
  outfile: 'dist/index.js',
  bundle: true,
  minify: true,
  platform: 'node',
  target: 'node24',
  format: 'esm',
  // CommonJS dependencies call require(), which ES modules don't have. Alias: a dependency may import createRequire too
  banner: {
    js: 'import { createRequire as createRequire_ } from \'node:module\'; const require = createRequire_(import.meta.url);'
  },
})
