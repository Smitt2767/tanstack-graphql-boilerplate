import type { CodegenConfig } from '@graphql-codegen/cli'

import { config } from 'dotenv'

config({ path: '.env' })

export default {
  schema: process.env.VITE_GRAPHQL_SERVER_URL,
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
        skipTypename: false,
        exportFragmentSpreadSubTypes: true,
        dedupeFragments: true,
        preResolveTypes: true,
      },
    },
  },
  ignoreNoDocuments: true,
} satisfies CodegenConfig
