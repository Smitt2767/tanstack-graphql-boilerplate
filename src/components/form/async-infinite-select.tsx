import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import { useInfiniteQuery } from '@tanstack/react-query';
import { CheckIcon, ChevronsUpDownIcon, XIcon } from 'lucide-react';
import { InView } from 'react-intersection-observer';

import { cn } from '@/lib/utils';
import useDebounce from '@/hooks/use-debounce';
import { useRefValue } from '@/hooks/use-ref-value';

import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '../ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Spinner } from '../ui/spinner';

const DEFAULT_LIMIT = 50;

export type Option = {
  label: string;
  value: string;
};

type OverflowBehavior = 'wrap' | 'cutoff';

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

type ValueProps<TData extends Option = Option> =
  | {
      multiple?: false;
      value?: null | TData;
      onValueChange?: (value: null | TData) => void;
    }
  | {
      multiple: true;
      value?: TData[];
      onValueChange?: (value: TData[]) => void;
      overflowBehavior?: OverflowBehavior;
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
    placeholder = 'Select',
    searchPlaceholder = 'Search',
    renderOption,
    classNames,
    multiple,
  } = props;

  const dataSelectorRef = useRefValue(dataSelector);

  const getValue = useCallback(() => {
    if (multiple) {
      return props.value ?? [];
    }
    return props.value ? [props.value] : [];
  }, [props.value, multiple]);

  const [value, setValue] = useState(getValue);
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = useState('');

  const debounceSearch = useDebounce(search);

  useEffect(() => setValue(getValue), [getValue]);

  const queryKey = useMemo(() => {
    if (allowSearch) {
      return [...queryKey$, { search: debounceSearch }];
    }
    return queryKey$;
  }, [queryKey$, allowSearch, debounceSearch]);

  const { data, hasNextPage, isLoading, isFetchingNextPage, fetchNextPage } =
    useInfiniteQuery({
      queryKey,
      queryFn() {
        if (allowSearch) {
          return fetcher({ skip: 0, limit, search });
        }
        return fetcher({ skip: 0, limit });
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

  const getOption = (option: TData) => {
    if (renderOption) {
      return renderOption(option);
    } else return option.label;
  };

  const handleValueChange = (newValue: TData) => {
    if (multiple) {
      if (value.some(item => item.value === newValue.value)) {
        const updatedValue = value.filter(
          item => item.value !== newValue.value,
        );
        setValue(updatedValue);
        props.onValueChange?.(updatedValue);
      } else {
        const updatedValue = [...value, newValue];
        setValue(updatedValue);
        props.onValueChange?.(updatedValue);
      }
    } else {
      if (value[0]?.value === newValue.value) {
        setValue([]);
        props.onValueChange?.(null);
      } else {
        setValue([newValue]);
        props.onValueChange?.(newValue);
      }
      setOpen(false);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant='outline'
          role='combobox'
          aria-expanded={open}
          className={cn(
            'justify-between',
            !value.length && 'text-muted-foreground',
            classNames?.input,
            multiple && 'h-auto min-h-9',
          )}
        >
          {multiple ? (
            <MultipleValue
              value={value}
              onValueChange={handleValueChange}
              placeholder={placeholder}
              overflowBehavior={props.overflowBehavior}
            />
          ) : (
            <SingleValue value={value[0]} placeholder={placeholder} />
          )}
          {isLoading ? (
            <Spinner className='ml-2 h-4 w-4 shrink-0 opacity-50' />
          ) : (
            <ChevronsUpDownIcon className='ml-2 h-4 w-4 shrink-0 opacity-50' />
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align='start' className={cn('p-0', classNames?.popover)}>
        <Command shouldFilter={false}>
          {allowSearch && (
            <CommandInput
              value={search}
              onValueChange={setSearch}
              placeholder={searchPlaceholder}
            />
          )}
          <CommandList>
            <CommandEmpty>No data found.</CommandEmpty>
            <CommandGroup>
              {options.map(option => {
                const isSelected = value.some(
                  item => item.value === option.value,
                );

                return (
                  <CommandItem
                    key={option.value}
                    value={option.value}
                    onSelect={() => {
                      handleValueChange(option);
                    }}
                  >
                    <span className='truncate'>{getOption(option)}</span>
                    {isSelected && <CheckIcon className='ml-auto size-4' />}
                  </CommandItem>
                );
              })}
              {isFetchingNextPage && (
                <CommandItem disabled>
                  <Spinner className='mx-auto' />
                </CommandItem>
              )}
              {hasNextPage && !isFetchingNextPage && !isLoading && (
                <CommandItem disabled>
                  <InView
                    triggerOnce
                    className='h-[1px]'
                    onChange={inView => {
                      if (inView) {
                        fetchNextPage();
                      }
                    }}
                  />
                </CommandItem>
              )}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

function SingleValue<TData extends Option = Option>({
  value,
  placeholder = 'Select',
}: {
  value: TData | null;
  placeholder: string;
}) {
  return value ? value.label : placeholder;
}

function MultipleValue<TData extends Option = Option>({
  value,
  onValueChange,
  placeholder = 'Select',
  overflowBehavior = 'wrap',
}: {
  value: TData[];
  onValueChange: (value: TData) => void;
  placeholder: string;
  overflowBehavior?: OverflowBehavior;
}) {
  const [overflowAmount, setOverflowAmount] = useState(0);
  const valueRef = useRef<HTMLDivElement>(null);
  const overflowRef = useRef<HTMLDivElement>(null);

  const shouldWrap = overflowBehavior === 'wrap';

  const checkOverflow = useCallback(() => {
    if (valueRef.current == null) return;

    const containerElement = valueRef.current;
    const overflowElement = overflowRef.current;
    const items = containerElement.querySelectorAll<HTMLElement>(
      '[data-selected-item]',
    );

    if (overflowElement != null) overflowElement.style.display = 'none';
    items.forEach(child => child.style.removeProperty('display'));
    let amount = 0;
    for (let i = items.length - 1; i >= 0; i--) {
      const child = items[i]!;
      if (containerElement.scrollWidth <= containerElement.clientWidth) {
        break;
      }
      amount = items.length - i;
      child.style.display = 'none';
      overflowElement?.style.removeProperty('display');
    }
    setOverflowAmount(amount);
  }, []);

  const handleResize = useCallback(
    (node: HTMLDivElement) => {
      valueRef.current = node;

      const observer = new ResizeObserver(checkOverflow);
      observer.observe(node);

      return () => {
        observer.disconnect();
        valueRef.current = null;
      };
    },
    [checkOverflow],
  );

  useLayoutEffect(() => checkOverflow(), [value, checkOverflow]);

  if (!value?.length) return placeholder;

  return (
    <div
      className={cn(
        'flex w-full gap-1.5 overflow-hidden',
        shouldWrap && 'flex-wrap',
      )}
      ref={handleResize}
    >
      {value.map(item => (
        <Badge
          className={cn('group cursor-pointer')}
          key={item.value}
          variant='outline'
          data-selected-item
          onClick={e => {
            e.stopPropagation();
            onValueChange(item);
          }}
        >
          {item.label}
          <XIcon className='group-hover:text-destructive size-2' />
        </Badge>
      ))}
      <Badge
        style={{
          display: overflowAmount > 0 && !shouldWrap ? 'block' : 'none',
        }}
        variant='outline'
        ref={overflowRef}
      >
        +{overflowAmount}
      </Badge>
    </div>
  );
}
