import { useMemo, useState } from 'react';

import { useQuery } from '@tanstack/react-query';

import useDebounce from '@/hooks/use-debounce';
import { useRefValue } from '@/hooks/use-ref-value';
import type { ComboBoxProps, Option, ValueProps } from './combo-box';

import ComboBox from './combo-box';

type SearchProps<TQueryData> =
  | {
      allowSearch?: false;
      fetcher: () => Promise<TQueryData>;
    }
  | {
      allowSearch: true;
      fetcher: (options: { search: string }) => Promise<TQueryData>;
    };

type AsyncSelectProps<TQueryData = unknown, TOption extends Option = Option> = {
  queryKey: string[];
  dataSelector: (data: TQueryData) => TOption[];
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

export default function AsyncSelect<
  TQueryData = unknown,
  TOption extends Option = Option,
>(props: AsyncSelectProps<TQueryData, TOption>) {
  const { queryKey: queryKey$, fetcher, dataSelector, allowSearch } = props;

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

  const { data, isLoading } = useQuery({
    queryKey,
    queryFn() {
      if (allowSearch) {
        return fetcher({ search });
      }
      return fetcher();
    },
    enabled(query) {
      return open && !query.state.data;
    },
  });

  const options = useMemo(
    () => (data ? dataSelectorRef.current(data) : []),
    [data],
  );

  return (
    <ComboBox<TOption>
      options={options}
      allowSearch={allowSearch}
      searchValue={search}
      isLoading={isLoading}
      shouldFilter={false}
      onSearchValueChange={setSearch}
      onOpenChange={setOpen}
      {...props}
    />
  );
}
