// @ts-check

/** @type {import('prettier').Config} */
const config = {
  // Core formatting
  semi: true,
  singleQuote: true,
  trailingComma: 'all',
  tabWidth: 2,
  useTabs: false,
  printWidth: 80,
  endOfLine: 'lf',

  // JSX formatting
  jsxSingleQuote: true,
  bracketSpacing: true,
  bracketSameLine: false,
  arrowParens: 'avoid',

  // Plugins
  plugins: [
    '@ianvs/prettier-plugin-sort-imports',
    'prettier-plugin-tailwindcss',
  ],

  // Import sorting configuration
  importOrder: [
    // Built-in Node.js modules (fs, path, etc.)
    '<BUILTIN_MODULES>',

    '',

    // React core imports (always first in external libraries)
    '^react$',
    '^react/(.*)$',
    '^react-dom$',
    '^react-dom/(.*)$',

    '',

    // External library types
    '<TYPES>',
    '',
    // External libraries (React ecosystem and others)
    '<THIRD_PARTY_MODULES>',

    '',

    // Internal type imports from the project
    '<TYPES>^@/',

    // Internal library/utility imports
    '^@/lib/(.*)$',
    '^@/constants/(.*)$',
    '^@/providers/(.*)$',
    '^@/hooks/(.*)$',

    // Components imports
    '^@/components/(.*)$',

    // Module/feature imports
    '^@/modules/(.*)$',

    // Other internal imports (catch-all for @/ paths)
    '^@/(.*)$',

    // Local type imports (relative paths)
    '<TYPES>^[.]',

    '',

    // Relative imports from parent directories
    '^[.][.]/(.*)$',

    // Relative imports from current directory
    '^[.]/(.*)$',
  ],
  importOrderParserPlugins: ['typescript', 'jsx', 'decorators-legacy'],
  importOrderTypeScriptVersion: '5.0.0',
  importOrderCaseSensitive: false,

  // File specific overrides
  overrides: [
    {
      files: '*.md',
      options: {
        printWidth: 100,
        proseWrap: 'preserve',
      },
    },
    {
      files: '*.json',
      options: {
        tabWidth: 2,
      },
    },
  ],
};

export default config;
