import type { CodegenConfig } from '@graphql-codegen/cli';

import { config } from 'dotenv';

config({ path: '.env' });

export default {
  schema: {
    [process.env.VITE_GRAPHQL_SERVER_URL!]: {
      headers: {
        'x-introspection-restriction-secret':
          process.env.VITE_GRAPHQL_SERVER_INTROSPECTION_RESTRICTION_SECRET!,
      },
    },
  },
  documents: ['src/graphql/**/*.ts', 'src/modules/**/graphql/**/*.ts'],
  generates: {
    'src/types/__generated__/graphql.ts': {
      plugins: [
        'typescript',
        'typescript-operations',
        'typescript-graphql-request',
      ],
      config: {
        rawRequest: false,
        inlineFragmentTypes: 'combine',
        skipTypename: true,
        exportFragmentSpreadSubTypes: true,
        dedupeFragments: true,
        preResolveTypes: true,
        useTypeImports: true,
      },
    },
  },
  ignoreNoDocuments: true,
} satisfies CodegenConfig;
