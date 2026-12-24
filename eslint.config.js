import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import { defineConfig, globalIgnores } from 'eslint/config';
import ts from 'typescript-eslint';

export default defineConfig(
  globalIgnores(['.github', 'dist', '.astro', '.wrangler', '_local', 'playwright-report', 'test-results']),
  js.configs.recommended,
  ts.configs.recommended,
  astro.configs.recommended,
  { files: ['astro.config.mjs'], languageOptions: { globals: { URL: 'readonly' } } },
  {
    files: ['public/*.js'],
    languageOptions: { sourceType: 'script', globals: { document: 'readonly', localStorage: 'readonly', navigator: 'readonly' } },
  },
);
