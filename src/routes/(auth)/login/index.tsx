import { createFileRoute } from '@tanstack/react-router';

import { t } from '@/lib/i18n';
import { requireGuest } from '@/lib/route-guards';
import LoginForm from '@/modules/auth/components/login/form';

export const Route = createFileRoute('/(auth)/login/')({
  beforeLoad: requireGuest(),
  component: RouteComponent,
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
