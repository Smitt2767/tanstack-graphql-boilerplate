import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import type { ReactNode } from 'react';

import { CheckIcon, ChevronsUpDownIcon, XIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { InView } from 'react-intersection-observer';

import { cn, loop } from '@/lib/utils';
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
import { Skeleton } from '../ui/skeleton';
import { Spinner } from '../ui/spinner';

export type Option = {
  label: string;
  value: string;
};

export type OverflowBehavior = 'wrap' | 'cutoff';

export type InfiniteOptionsProps = {
  isInfinite?: boolean;
  isLoadingMore?: boolean;
  hasMoreOptions?: boolean;
  onInViewChange?: () => void;
};

export type ValueProps<TData extends Option = Option> =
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

export type ComboBoxProps<TData extends Option = Option> = {
  allowSearch?: boolean;
  searchValue?: string;
  onSearchValueChange?: (value: string) => void;
  options: TData[];
  placeholder?: string;
  searchPlaceholder?: string;
  renderOption?: (option: TData) => React.ReactNode;
  classNames?: {
    input?: string;
    popover?: string;
  };
  isLoading?: boolean;
  extraOptions?: TData[];
  filterOptions?: (data: TData) => boolean;
  shouldFilter?: boolean;
  notFound?: ReactNode;
  loadingSkeleton?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
} & InfiniteOptionsProps &
  ValueProps<TData>;

export default function ComboBox<TData extends Option = Option>(
  props: ComboBoxProps<TData>,
) {
  const { t } = useTranslation();

  const {
    allowSearch,
    multiple,
    classNames,
    placeholder = t('components.comboBox.placeholder'),
    searchPlaceholder = t('components.comboBox.searchPlaceholder'),
    isLoading,
    searchValue,
    isLoadingMore,
    isInfinite,
    hasMoreOptions,
    extraOptions,
    shouldFilter,
    loadingSkeleton = <Skeleton className='h-5 w-3/4' />,
    notFound = t('components.comboBox.notFound'),
    filterOptions,
    onSearchValueChange,
    renderOption,
    onInViewChange,
  } = props;

  const filterOptionsRef = useRefValue(filterOptions);

  const getValue = useCallback(() => {
    if (multiple) {
      return props.value ?? [];
    }
    return props.value ? [props.value] : [];
  }, [props.value, multiple]);

  const [value, setValue] = useState(getValue);
  const [open, setOpen] = useState(props.open);

  useEffect(() => setValue(getValue), [getValue]);
  useEffect(() => setOpen(props.open), [props.open]);

  const handleOpenChange = (open: boolean) => {
    setOpen(open);
    props?.onOpenChange?.(open);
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
      handleOpenChange(false);
    }
  };

  const getOption = (option: TData) => {
    if (renderOption) {
      return renderOption(option);
    } else return option.label;
  };

  const options = useMemo(() => {
    let newData = [...props.options];

    if (extraOptions && extraOptions.length > 0) {
      newData = [...extraOptions, ...newData];
    }

    if (filterOptionsRef.current) {
      newData = newData.filter(filterOptionsRef.current);
    }

    return newData;
  }, [props.options, extraOptions]);

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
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
        <Command shouldFilter={shouldFilter}>
          {allowSearch && (
            <CommandInput
              value={searchValue}
              onValueChange={onSearchValueChange}
              placeholder={searchPlaceholder}
            />
          )}
          <CommandList>
            <CommandEmpty>{notFound}</CommandEmpty>
            <CommandGroup>
              {isLoading
                ? loop(10).map(key => (
                    <CommandItem disabled key={key}>
                      {loadingSkeleton}
                    </CommandItem>
                  ))
                : options.map(option => {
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
              {isInfinite && (
                <>
                  {isLoadingMore && (
                    <CommandItem disabled>
                      <Spinner className='mx-auto' />
                    </CommandItem>
                  )}
                  {hasMoreOptions && !isLoadingMore && !isLoading && (
                    <CommandItem disabled>
                      <InView
                        triggerOnce
                        className='h-[1px]'
                        onChange={inView => {
                          if (inView) {
                            onInViewChange?.();
                          }
                        }}
                      />
                    </CommandItem>
                  )}
                </>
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
