import { GraphQLClient } from 'graphql-request'
import z from 'zod'

import { env } from '@/lib/env'
import { getSdk } from '@/types/__generated__/graphql'

import Storage from './storage'

export const graphqlClient = new GraphQLClient(env.VITE_GRAPHQL_SERVER_URL, {
  headers() {
    const accessToken = Storage.get('accessToken', z.string())

    return {
      'Content-Type': 'application/json',
      ...(accessToken && { authorization: `Bearer ${accessToken}` }),
    }
  },
})

export const api = getSdk(graphqlClient)
