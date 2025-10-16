import config from 'eslint-config-xo/space';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['tools/', 'scripts/external/']),
  {
    rules: {
      'no-undef': 'off',
      '@stylistic/object-curly-spacing': ['error', 'always'],
      'capitalized-comments': 'off',
      'curly': ['error', 'multi'],
      '@stylistic/quote-props': ['error', 'consistent-as-needed'],
    },
    extends: config,
  },
]);
