import { defineConfig } from 'vite'

/**
 * Standalone browser build for static hosts without a bundler, plus the
 * strict-CSP browser smoke.
 */
export default defineConfig({
  resolve: {
    dedupe: ['@tiny-devkit/runtime'],
  },
  build: {
    commonjsOptions: {
      include: [/node_modules/, /packages[\\/]/, /host[\\/]/, /components[\\/]/, /renderers[\\/]/],
    },
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: () => 'browser.js',
    },
    outDir: 'dist',
    emptyOutDir: false,
    target: 'es2022',
    minify: 'esbuild',
    sourcemap: false,
  },
})
