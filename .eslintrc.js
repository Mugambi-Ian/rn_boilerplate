module.exports = {
  root: true,
  extends: ['@react-native', 'plugin:prettier/recommended', 'plugin:import/recommended'],
  rules: {
    'prettier/prettier': [
      'error',
      {
        singleQuote: true,
        endOfLine: 'auto',
      },
    ],
  },
  settings: {
    react: {
      version: 'detect',
    },
    'import/resolver': {
      typescript: {
        project: './tsconfig.json',
      },
      node: {
        paths: ['.'],
      },
    },
  },
  overrides: [
    // Configuration for TypeScript files
    {
      files: ['./src/**/*.ts', './src/**/*.tsx'],
      plugins: ['@typescript-eslint', 'unused-imports', 'tailwindcss', 'simple-import-sort'],
      extends: ['plugin:tailwindcss/recommended', 'plugin:prettier/recommended'],
      parserOptions: {
        project: './tsconfig.json',
      },
      rules: {
        'prettier/prettier': [
          'error',
          {
            singleQuote: true,
            endOfLine: 'auto',
          },
        ],
        'no-restricted-imports': [
          'error',
          {
            patterns: [
              {
                group: ['../../'],
                message: 'Relative imports are not allowed.',
              },
            ],
          },
        ],
        'react-native/no-inline-styles': 'off',
        'react/function-component-definition': 2, // Disable Airbnb"s specific function type
        'react/destructuring-assignment': 'off', // Vscode doesn"t support automatically destructuring, it"s a pain to add a new variable
        'react/require-default-props': 'off', // Allow non-defined react props as undefined
        'react/jsx-props-no-spreading': 'off', // _Home.tsx uses spread operator and also, react-hook-form
        'react-hooks/exhaustive-deps': 'off', // Incorrectly report needed dependency with Next.js router
        '@next/next/no-img-element': 'off', // We currently not using next/image because it isn"t supported with SSG mode
        '@typescript-eslint/comma-dangle': 'off', // Avoid conflict rule between Eslint and Prettier
        '@typescript-eslint/consistent-type-imports': 'error', // Ensure `import type` is used when it"s necessary
        'no-restricted-syntax': ['error', 'ForInStatement', 'LabeledStatement', 'WithStatement'], // Overrides Airbnb configuration and enable no-restricted-syntax
        'import/prefer-default-export': 'off', // Named export is easier to refactor automatically
        'simple-import-sort/imports': 'off', // Import configuration for `eslint-plugin-simple-import-sort`
        'simple-import-sort/exports': 'error', // Export configuration for `eslint-plugin-simple-import-sort`
        '@typescript-eslint/no-unused-vars': 'off',
        'unused-imports/no-unused-imports': 'error',
        'react/react-in-jsx-scope': 'off',
        'unused-imports/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
        'import/extensions': [
          'off',
          'ignorePackages',
          {
            js: 'never',
            jsx: 'never',
            ts: 'never',
            tsx: 'never',
          },
        ],
        'tailwindcss/no-custom-classname': [
          'error',
          {
            cssFiles: ['**/*.css'],
          },
        ],
        'class-methods-use-this': ['off'],
        '@typescript-eslint/naming-convention': [
          'error',
          {
            selector: ['function', 'variable'],
            format: ['camelCase', 'PascalCase', 'snake_case', 'UPPER_CASE'],
          },
        ],
      },
    },
  ],
};
