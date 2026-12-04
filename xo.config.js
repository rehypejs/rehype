/**
 * @import {FlatXoConfig} from 'xo'
 */

/** @type {FlatXoConfig} */
const xoConfig = [
  {
    name: 'default',
    prettier: 'compat',
    rules: {
      curly: 'off',
      'import-x/order': 'off',
      'jsdoc/check-indentation': 'off',
      'jsdoc/check-line-alignment': 'off',
      'jsdoc/informative-docs': 'off',
      'jsdoc/require-asterisk-prefix': 'off',
      'jsdoc/valid-types': 'off',
      'node-test/no-conditional-assertion': 'off',
      'prefer-arrow-callback': 'off',
      'require-unicode-regexp': 'off',
      'unicorn/max-nested-calls': 'off',
      'unicorn/no-array-sort': 'off',
      'unicorn/no-this-assignment': 'off',
      'unicorn/prefer-code-point': 'off',
      'unicorn/prefer-early-return': 'off',
      'unicorn/require-array-sort-compare': 'off',
      'unicorn/single-line-block-comment-style': 'off'
    },
    space: true
  },
  {ignores: ['**/*.md']},
  {ignores: ['test/**/*.html']},
  {
    files: ['**/*.ts'],
    rules: {
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
      '@typescript-eslint/no-empty-object-type': 'off',
      '@typescript-eslint/no-restricted-types': 'off',
      '@typescript-eslint/triple-slash-reference': 'off',
      'jsdoc/check-tag-names': 'off'
    }
  },
  {
    files: ['test/**/*.js'],
    rules: {
      'n/no-extraneous-import': 'off',
      'no-await-in-loop': 'off',
      'unicorn/prefer-structured-clone': 'off'
    }
  },
  {
    files: ['test/index.js'],
    rules: {
      'import-x/no-unassigned-import': 'off',
      'node-test/no-import-test-files': 'off'
    }
  },
  {
    files: ['**/package.json'],
    rules: {
      'package-json/consistent-path-prefix': 'off',
      'package-json/no-empty-fields': 'off',
      'package-json/no-nested-exports': 'off',
      'package-json/no-orphan-types': 'off',
      'package-json/no-redundant-files': 'off',
      'package-json/prefer-side-effects-field': 'off',
      'package-json/require-engines': 'off',
      'package-json/sort-files': 'off',
      'package-json/sort-properties': 'off',
      'package-json/valid-fields': 'off'
    }
  }
]

export default xoConfig
