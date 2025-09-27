import { createFileRoute } from '@tanstack/react-router';
import { PlusIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { t } from '@/lib/i18n';
import { requireAuth } from '@/lib/route-guards';
import {
  Page,
  PageActions,
  PageBreadcrumb,
  PageContent,
  PageDescription,
  PageHeader,
  PageTitle,
} from '@/components/page';
import { Button } from '@/components/ui/button';

export const Route = createFileRoute('/(main)/')({
  beforeLoad: requireAuth(),
  component: RouteComponent,
  head: () => ({
    meta: [
      {
        title: t('pages.home.meta.title'),
      },
      {
        name: 'description',
        content: t('pages.home.meta.description'),
      },
    ],
  }),
});

function RouteComponent() {
  const { t } = useTranslation();

  return (
    <Page>
      <PageBreadcrumb items={[{ title: t('pages.home.title') }]} />
      <PageHeader>
        <PageTitle>{t('pages.home.title')}</PageTitle>
        <PageDescription>{t('pages.home.description')}</PageDescription>
        <PageActions>
          <Button variant='outline'>
            <PlusIcon /> {t('common.actions.create')}
          </Button>
        </PageActions>
      </PageHeader>
      <PageContent />
    </Page>
  );
}
