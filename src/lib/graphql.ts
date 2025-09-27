import type { GraphQLError } from 'node_modules/graphql-request/build/legacy/helpers/types';

import { GraphQLClient } from 'graphql-request';
import { toast } from 'sonner';
import z from 'zod';

import type { SdkFunctionWrapper } from '@/types/__generated__/graphql';
import { env } from '@/lib/env';
import { getSdk } from '@/types/__generated__/graphql';

import Storage from './storage';

let refreshTokenPromise: Promise<void> | null = null;

const refreshToken = () => {
  if (refreshTokenPromise) {
    return refreshTokenPromise;
  }

  refreshTokenPromise = (async () => {
    try {
      const token = Storage.get('refreshToken', z.string());
      if (!token) throw new Error('Session expired');

      const { refreshToken } = await getSdk(graphqlClient).RefreshToken({
        data: {
          refreshToken: token,
        },
      });

      if (!refreshToken?.accessToken) throw new Error('Invalid token');
      Storage.set('accessToken', refreshToken.accessToken);
    } finally {
      refreshTokenPromise = null;
    }
  })();

  return refreshTokenPromise;
};

const withResponseWrapper: SdkFunctionWrapper = async <T>(
  action: () => Promise<T>,
  _operationName: string,
  operationType?: string,
): Promise<T> => {
  try {
    const response = await action();

    if (operationType === 'mutation' && typeof response === 'object') {
      const responseObj = response as Record<string, { message?: string }>;
      const firstKey = Object.keys(responseObj)[0];
      if (firstKey && responseObj[firstKey]?.message) {
        toast.success(responseObj[firstKey].message);
      }
    }

    return response;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (errorResponse: any) {
    if ('response' in errorResponse) {
      const error = errorResponse.response.errors?.[0] as GraphQLError;

      if (error) {
        const code = error.extensions?.code;

        switch (code) {
          case 'INVALID_TOKEN': {
            try {
              await refreshToken();
              return await action();
            } catch {
              Storage.remove('accessToken');
              Storage.remove('refreshToken');
              window.location.href = '/';
            }

            break;
          }
          default: {
            toast.error(error.message);
          }
        }
      } else {
        toast.error(errorResponse.message);
      }
    }

    return errorResponse;
  }
};

export const graphqlClient = new GraphQLClient(env.VITE_GRAPHQL_SERVER_URL, {
  headers() {
    const accessToken = Storage.get('accessToken', z.string());
    return {
      'Content-Type': 'application/json',
      ...(accessToken && { authorization: `Bearer ${accessToken}` }),
    };
  },
});

export const api = getSdk(graphqlClient, withResponseWrapper);
