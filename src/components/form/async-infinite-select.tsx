import { useMemo, useState } from 'react';

import type React from 'react';

import { useInfiniteQuery } from '@tanstack/react-query';

import useDebounce from '@/hooks/use-debounce';
import { useRefValue } from '@/hooks/use-ref-value';
import type { Option, ValueProps } from './combo-box';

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

type AsyncSelectProps<TQueryData = unknown, TData extends Option = Option> = {
  queryKey: string[];
  dataSelector: (data: TQueryData) => TData[];
  countSelector: (data: TQueryData) => number;
  limit?: number;
  placeholder?: string;
  searchPlaceholder?: string;
  renderOption?: (option: TData) => React.ReactNode;
  classNames?: {
    input?: string;
    popover?: string;
  };
} & SearchProps<TQueryData> &
  ValueProps<TData>;

export default function AsyncInfiniteSelect<
  TQueryData = unknown,
  TData extends Option = Option,
>(props: AsyncSelectProps<TQueryData, TData>) {
  const {
    queryKey: queryKey$,
    fetcher,
    dataSelector,
    countSelector,
    limit = DEFAULT_LIMIT,
    allowSearch,
  } = props;

  const dataSelectorRef = useRefValue(dataSelector);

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
    });

  const options = useMemo(
    () => data?.pages.map(dataSelectorRef.current).flat() ?? [],
    [data],
  );

  return (
    <ComboBox<TData>
      options={options}
      allowSearch={allowSearch}
      hasMoreOptions={hasNextPage}
      searchValue={search}
      onSearchValueChange={setSearch}
      isLoading={isLoading}
      isLoadingMore={isFetchingNextPage}
      isInfinite
      onInViewChange={() => fetchNextPage()}
      {...props}
    />
  );
}
