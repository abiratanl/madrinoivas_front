import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
  },
  {
    // Context files export both the provider component and the consumer hook;
    // test-utils re-exports testing-library helpers. Neither is a fast-refresh boundary issue.
    files: ['src/contexts/**/*.tsx', 'src/utils/test-utils.tsx'],
    rules: {
      'react-refresh/only-export-components': 'off',
    },
  },
])
