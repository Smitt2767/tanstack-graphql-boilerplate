import { createFileRoute, stripSearchParams } from '@tanstack/react-router';
import { zodValidator } from '@tanstack/zod-adapter';
import { PlusIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import type { DashboardSearchParams } from '@/modules/dashboard/schema';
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
import Users from '@/modules/dashboard/components/users';
import { dashboardSearchParamsSchema } from '@/modules/dashboard/schema';
import { AdminSortOnEnum, SortOrder } from '@/types/__generated__/graphql';

const defaultValues: DashboardSearchParams = {
  page: 1,
  limit: 10,
  search: '',
  status: undefined,
  sortBy: SortOrder.Desc,
  sortOn: AdminSortOnEnum.CreatedAt,
};

export const Route = createFileRoute('/(main)/')({
  validateSearch: zodValidator(dashboardSearchParamsSchema),
  search: {
    middlewares: [stripSearchParams(defaultValues)],
  },
  component: RouteComponent,
  beforeLoad: requireAuth(),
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
      <PageContent>
        <Users />
      </PageContent>
    </Page>
  );
}
