import { useMemo, useState } from 'react';

import { useInfiniteQuery } from '@tanstack/react-query';

import useDebounce from '@/hooks/use-debounce';
import { useRefValue } from '@/hooks/use-ref-value';
import type { ComboBoxProps, Option, ValueProps } from './combo-box';

import ComboBox from './combo-box';

const DEFAULT_LIMIT = 50;

export type { Option };

type SearchProps<TQueryData> =
  | {
      allowSearch?: false;
      fetcher: (options: {
        skip: number;
        limit: number;
      }) => Promise<TQueryData>;
    }
  | {
      allowSearch: true;
      fetcher: (options: {
        skip: number;
        limit: number;
        search: string;
      }) => Promise<TQueryData>;
    };

type AsyncInfiniteSelectProps<
  TQueryData = unknown,
  TOption extends Option = Option,
> = {
  queryKey: string[];
  dataSelector: (data: TQueryData) => TOption[];
  countSelector: (data: TQueryData) => number;
  limit?: number;
} & SearchProps<TQueryData> &
  ValueProps<TOption> &
  Pick<
    ComboBoxProps<TOption>,
    | 'filterOptions'
    | 'extraOptions'
    | 'placeholder'
    | 'searchPlaceholder'
    | 'renderOption'
    | 'classNames'
    | 'notFound'
    | 'loadingSkeleton'
  >;

export default function AsyncInfiniteSelect<
  TQueryData = unknown,
  TOption extends Option = Option,
>(props: AsyncInfiniteSelectProps<TQueryData, TOption>) {
  const {
    queryKey: queryKey$,
    fetcher,
    dataSelector,
    countSelector,
    limit = DEFAULT_LIMIT,
    allowSearch,
  } = props;

  const dataSelectorRef = useRefValue(dataSelector);

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const debounceSearch = useDebounce(search);

  const queryKey = useMemo(() => {
    if (allowSearch) {
      return [...queryKey$, { search: debounceSearch }];
    }
    return queryKey$;
  }, [queryKey$, allowSearch, debounceSearch]);

  const { data, hasNextPage, isLoading, isFetchingNextPage, fetchNextPage } =
    useInfiniteQuery({
      queryKey,
      queryFn({ pageParam }) {
        if (allowSearch) {
          return fetcher({ skip: pageParam.skip, limit, search });
        }
        return fetcher({ skip: pageParam.skip, limit });
      },
      initialPageParam: { skip: 0 },
      getNextPageParam(lastPage, allPages) {
        const data = allPages.map(dataSelector).flat();

        if (data.length < (countSelector(lastPage) ?? 0)) {
          return { skip: data.length };
        }

        return null;
      },
      enabled(query) {
        return open && !query.state.data?.pages.length;
      },
    });

  const options = useMemo(
    () => data?.pages.map(dataSelectorRef.current).flat() ?? [],
    [data],
  );

  return (
    <ComboBox<TOption>
      isInfinite
      options={options}
      allowSearch={allowSearch}
      hasMoreOptions={hasNextPage}
      searchValue={search}
      isLoading={isLoading}
      isLoadingMore={isFetchingNextPage}
      shouldFilter={false}
      onSearchValueChange={setSearch}
      onOpenChange={setOpen}
      onInViewChange={() => fetchNextPage()}
      {...props}
    />
  );
}
