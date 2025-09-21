import { GraphQLClient } from 'graphql-request'

import { env } from '@/lib/env'
import { getSdk } from '@/types/__generated__/graphql'

export const graphqlClient = new GraphQLClient(env.VITE_GRAPHQL_SERVER_URL, {
  headers: {
    'Content-Type': 'application/json',
  },
})

export const api = getSdk(graphqlClient)
