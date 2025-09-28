import { createFileRoute } from '@tanstack/react-router';

import { t } from '@/lib/i18n';
import Unauthorized from '@/components/unauthorized';

export const Route = createFileRoute('/(status)/unauthorized')({
  component: RouteComponent,
  head: () => ({
    meta: [
      {
        title: t('pages.unauthorized.meta.title'),
      },
      {
        name: 'description',
        content: t('pages.unauthorized.meta.description'),
      },
    ],
  }),
});

function RouteComponent() {
  return <Unauthorized />;
}
