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
          multiple
          allowSearch
          overflowBehavior='cutoff'
          placeholder='Select admin'
          queryKey={['admins', 'list']}
          fetcher={({ skip, limit, search }) => {
            return api.Admins({
              filter: {
                limit,
                skip,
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
          limit={5}
        />
      </PageContent>
    </Page>
  );
}
