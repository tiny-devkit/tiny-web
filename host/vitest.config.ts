import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    dedupe: ['glass-easel'],
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
})
