import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/**/*.{test,property}.js'],
    reporters: ['verbose'],
    coverage: {
      include: ['src/**/*.js'],
      exclude: ['src/data/**'],
    },
  },
});
