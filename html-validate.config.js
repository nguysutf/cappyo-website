import { defineFlatConfig } from 'html-validate'
import html5 from 'html-validate/elements/html5'
import { recommended } from 'html-validate/presets'

export default defineFlatConfig([
  {
    ...recommended,
    files: ['**/*.html'],
    elements: [html5],
  },
  {
    files: ['docs/index.html', 'docs/roteiro.html'],
    rules: {
      'prefer-native-element': 'off',
    },
  },
  {
    files: ['docs/index.html'],
    rules: {
      'no-inline-style': 'off',
      'valid-id': ['error', { relaxed: true }],
    },
  },
  {
    files: ['docs/roteiro.html'],
    rules: {
      'void-style': 'off',
    },
  },
])
