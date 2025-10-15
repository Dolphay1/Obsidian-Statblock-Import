import config from 'eslint-config-xo/space';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['tools/']),
  {
    rules: {
      'no-undef': 'off',
      '@stylistic/object-curly-spacing': ['error', 'always'],
    },
    extends: config,
  },
]);
