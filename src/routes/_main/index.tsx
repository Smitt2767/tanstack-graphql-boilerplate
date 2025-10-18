import { createFileRoute } from '@tanstack/react-router';
import { PlusIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import type { AdminsQuery } from '@/types/__generated__/graphql';
import { api } from '@/lib/graphql';
import { t } from '@/lib/i18n';
import { requireAuth } from '@/lib/route-guards';
import AsyncInfiniteSelect from '@/components/form/async-infinite-select';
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

export const Route = createFileRoute('/_main/')({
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
      <PageContent>
        <AsyncInfiniteSelect<AdminsQuery>
          allowSearch
          multiple
          overflowBehavior='cutoff'
          queryKey={['admins', 'list']}
          fetcher={({ skip, limit, search }) => {
            return api.Admins({
              filter: {
                skip,
                limit,
                search,
              },
            });
          }}
          dataSelector={data =>
            data.admins?.data?.map(item => ({
              label: `${item?.firstName} ${item?.lastName}`,
              value: item?.id ?? '',
            })) ?? []
          }
          countSelector={data => data.admins?.count ?? 0}
          value={[
            {
              label: 'Smit Vekariya',
              value: '0b31af84-9c8d-4f17-8956-3e31000d93e2',
            },
            {
              label: 'Vishwa Derasariya',
              value: 'f13afb50-e3af-4d56-b394-e9bc19e54c01',
            },
            {
              label: 'Sahil Patel',
              value: '9bfc642d-9061-4c3c-91c9-ba285fbce23c',
            },
            {
              label: 'Vishwa Derasariya',
              value: '6d55388e-74a3-4146-aa48-e09784180b78',
            },
            {
              label: 'admin-1 user',
              value: '5b37e298-b2b2-4a50-b459-d71a32c3e62b',
            },
            {
              label: 'Superrr Admin',
              value: '39729000-3335-468a-8dc0-4883ed26e597',
            },
            {
              label: 'Admin Admin',
              value: '8c605a11-5b7e-415e-bf30-4443fa51390c',
            },
            {
              label: 'Vishwa Derasariya',
              value: '2a16a62c-56eb-445c-8756-3bfb7ddb1e4b',
            },
            {
              label: 'Vishwa Derasariya',
              value: 'c40ee817-c9d5-4e2c-960b-21fdc0904dbe',
            },
          ]}
        />
      </PageContent>
    </Page>
  );
}
