import z from 'zod';

export const paginationSchema = z.object({
  page: z.coerce.number().default(1).catch(1),
  limit: z.coerce.number().default(10).catch(10),
});
