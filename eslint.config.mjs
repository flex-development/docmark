/**
 * @file eslint
 * @module config/eslint
 * @see https://eslint.org/docs/user-guide/configuring
 */

import fldv from '@flex-development/eslint-config'
import pathe from '@flex-development/pathe'

/**
 * eslint configuration.
 *
 * @type {import('eslint').Linter.Config[]}
 * @const config
 */
const config = [
  ...fldv.configs.node,
  {
    ignores: [
      'examples/jaymark/__fixtures__/comments/*.json5',
      'examples/jaymark/__fixtures__/files/empty.json5'
    ]
  },
  {
    files: ['**/*.+(cjs|cts|js|jsx|mjs|mts|ts|tsx)'],
    languageOptions: {
      parserOptions: {
        project: false,
        projectService: true,
        tsconfigRootDir: pathe.cwd()
      }
    },
    rules: {
      'node/no-unsupported-features/node-builtins': [
        2,
        {
          allowExperimental: true,
          version: '>=17.0.0'
        }
      ],
      'unicorn/escape-case': [2, 'lowercase']
    }
  },
  {
    files: ['**/*.json5'],
    rules: {
      'jsonc/no-hexadecimal-numeric-literals': 0,
      'jsonc/no-infinity': 0,
      'jsonc/no-nan': 0,
      'jsonc/no-plus-sign': 0,
      'jsonc/no-sparse-arrays': 0,
      'jsonc/valid-json-number': 0
    }
  },
  {
    files: [
      '{examples,packages}/**/src/**/{constructs,initialize}/**/*.mts',
      '{examples,packages}/**/src/factory.mts',
      'packages/docmark-grammar/**/*.mts'
    ],
    rules: {
      'unicorn/no-this-assignment': 0
    }
  },
  {
    files: ['dprint/shfmt.mts'],
    rules: {
      '@typescript-eslint/no-misused-promises': 0
    }
  },
  {
    files: ['packages/docmark-util-symbol/src/codes.mts'],
    rules: {
      'sort-keys': 0
    }
  },
  {
    files: ['packages/docmark-util-types/src/interfaces/**/encoding-map.*mts'],
    rules: {
      'unicorn/text-encoding-identifier-case': 0
    }
  },
  {
    files: ['packages/docmark-util-types/src/types/preprocessor.mts'],
    rules: {
      'jsdoc/valid-types': 0
    }
  }
]

export default config
