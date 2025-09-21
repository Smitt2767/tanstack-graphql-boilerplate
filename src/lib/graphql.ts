import { GraphQLClient } from 'graphql-request'
import { toast } from 'sonner'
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
  async responseMiddleware(response) {
    if ('response' in response) {
      const errors = response.response.errors

      if (errors) {
        errors.forEach(async error => {
          toast.error(error.message)
        })
      } else {
        toast.error(response.message)
      }
    }
  },
})

export const api = getSdk(graphqlClient)
