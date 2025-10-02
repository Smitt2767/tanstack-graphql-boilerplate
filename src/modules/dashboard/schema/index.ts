import z from 'zod';

import { paginationSchema } from '@/schema';
import { AdminSortOnEnum, SortOrder } from '@/types/__generated__/graphql';

export const dashboardSearchParamsSchema = paginationSchema.extend({
  search: z.string().trim().default('').catch(''),
  sortBy: z.nativeEnum(SortOrder).default(SortOrder.Desc).catch(SortOrder.Desc),
  sortOn: z
    .nativeEnum(AdminSortOnEnum)
    .default(AdminSortOnEnum.CreatedAt)
    .catch(AdminSortOnEnum.CreatedAt),
  status: z.enum(['active', 'inactive']).optional().catch(undefined),
});

export type DashboardSearchParams = z.infer<typeof dashboardSearchParamsSchema>;
