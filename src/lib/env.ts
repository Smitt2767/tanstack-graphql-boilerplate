import { createEnv } from '@t3-oss/env-core';
import { z } from 'zod';

export const env = createEnv({
  clientPrefix: 'VITE_',
  client: {
    VITE_ENV: z
      .enum(['development', 'staging', 'uat', 'production'])
      .default('development'),
    VITE_GRAPHQL_SERVER_URL: z.string().url(),
    VITE_NODE_ENV: z.enum(['development', 'production']).default('development'),
  },
  runtimeEnv: import.meta.env,
  emptyStringAsUndefined: true,
});
