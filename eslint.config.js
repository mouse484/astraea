import mouse, { GLOB_TS, GLOB_TSX } from '@mouse_484/eslint-config'
import pluginQuery from '@tanstack/eslint-plugin-query'
import pluginRouter from '@tanstack/eslint-plugin-router'
import eslintPluginZod from 'eslint-plugin-zod'

export default mouse(
  {
    typescript: {
      tsconfigPath: './tsconfig.json',
    },
    react: true,
    tailwind: {
      entryPoint: 'src/globals.css',
    },
    ignores: ['**/*.gen.ts', '**/src/shadcn-ui/**'],
  },
  {
    files: [GLOB_TSX],
    rules: {
      'react-refresh/only-export-components': ['error', {
        extraHOCs: ['createFileRoute'],
      }],
    },
  },
  {
    // Adopt newly enabled style rules separately from the dependency update.
    name: 'astraea/lint-compatibility',
    rules: {
      'antfu/reasonable-newline': 'off',
      'unicorn/consistent-boolean-name': 'off',
      'unicorn/consistent-compound-words': 'off',
      'unicorn/consistent-conditional-object-spread': 'off',
      'unicorn/max-nested-calls': 'off',
      'unicorn/no-asterisk-prefix-in-documentation-comments': 'off',
      'unicorn/no-top-level-side-effects': 'off',
      'unicorn/no-unnecessary-array-flat-map': 'off',
      'unicorn/no-unnecessary-global-this': 'off',
      'unicorn/no-useless-else': 'off',
      'unicorn/prefer-await': 'off',
      'unicorn/prefer-direct-iteration': 'off',
      'unicorn/prefer-dom-node-html-methods': 'off',
      'unicorn/prefer-early-return': 'off',
      'unicorn/prefer-number-coercion': 'off',
      'unicorn/prefer-split-limit': 'off',
      'unicorn/single-line-block-comment-style': 'off',
    },
  },
  {
    files: ['src/components/**/*.{jsx,tsx}'],
    rules: {
      'unicorn/filename-case': ['error', { case: 'pascalCase', checkDirectories: false }],
    },
  },
  {
    // React and rx-nostr's request names are kept as written in the project.
    files: ['src/lib/nostr/rx-nostr.ts', 'src/main.tsx'],
    rules: {
      'unicorn/name-replacements': ['error', {
        allowList: {
          props: true,
          Props: true,
          Ref: true,
          args: true,
          rxForwardReq: true,
          rxBackwardReq: true,
        },
      }],
    },
  },
  {
    // TODO: github.com/antfu/eslint-config/issues/803
    files: [GLOB_TS, GLOB_TSX],
    rules: {
      'unused-imports/no-unused-vars': 'off',
      'ts/no-unused-vars': 'error',
    },
  },
  pluginQuery.configs['flat/recommended'],
  pluginRouter.configs['flat/recommended'],
  eslintPluginZod.configs.recommended,
)
