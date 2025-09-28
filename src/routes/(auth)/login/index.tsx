import { createFileRoute } from '@tanstack/react-router';
import { zodValidator } from '@tanstack/zod-adapter';
import { z } from 'zod';

import { t } from '@/lib/i18n';
import { requireGuest } from '@/lib/route-guards';
import LoginForm from '@/modules/auth/components/login/form';

const redirectSearchSchema = z.object({
  redirectTo: z.string().optional(),
});

export const Route = createFileRoute('/(auth)/login/')({
  validateSearch: zodValidator(redirectSearchSchema),
  component: RouteComponent,
  beforeLoad: requireGuest(),
  head: () => ({
    meta: [
      {
        title: t('pages.login.meta.title'),
      },
      {
        name: 'description',
        content: t('pages.login.meta.description'),
      },
    ],
  }),
});

function RouteComponent() {
  return <LoginForm />;
}
