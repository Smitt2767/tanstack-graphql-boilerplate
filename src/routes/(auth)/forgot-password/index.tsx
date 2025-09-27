import { createFileRoute } from '@tanstack/react-router';

import { t } from '@/lib/i18n';
import { requireGuest } from '@/lib/route-guards';
import ForgotPasswordForm from '@/modules/auth/components/forgot-password/form';

export const Route = createFileRoute('/(auth)/forgot-password/')({
  beforeLoad: requireGuest(),
  component: RouteComponent,
  head: () => ({
    meta: [
      {
        title: t('pages.forgotPassword.meta.title'),
      },
      {
        name: 'description',
        content: t('pages.forgotPassword.meta.description'),
      },
    ],
  }),
});

function RouteComponent() {
  return <ForgotPasswordForm />;
}
