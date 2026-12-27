import { defineConfig } from 'vite'

/**
 * Standalone browser build for static hosts without a bundler, plus the
 * strict-CSP browser smoke.
 */
export default defineConfig({
  resolve: {
    dedupe: ['glass-easel'],
  },
  build: {
    commonjsOptions: {
      include: [/node_modules/, /packages[\\/]/, /hosts[\\/]/, /components[\\/]/],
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
