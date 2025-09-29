import { useCallback } from 'react';

import type { ChangeEvent } from 'react';

import { SearchIcon } from 'lucide-react';

import useDebounce from '@/hooks/use-debounce';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Route } from '@/routes/(main)';

import useAdmins from '../hooks/use-admins';

export default function Users() {
  const $search = Route.useSearch();
  const navigate = Route.useNavigate();

  const search = useDebounce($search);

  useAdmins({
    variables: {
      filter: {
        skip: (search.page - 1) * search.limit,
        limit: search.limit,
        search: search.search,
        isActive: search.status ? search.status === 'active' : undefined,
      },
      sort: [
        {
          sortBy: search.sortBy,
          sortOn: search.sortOn,
        },
      ],
    },
  });

  const setSearch = useCallback(
    (value: Partial<typeof search>) => {
      navigate({
        search: prev => ({ ...prev, ...value }),
        replace: true,
      });
    },
    [navigate],
  );

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch({
      search: e.target.value,
    });
  };

  const handleStatus = (value: string) => {
    setSearch({
      status: value as (typeof search)['status'],
    });
  };

  return (
    <div className='flex grow flex-col gap-4'>
      <div className='flex items-center gap-2'>
        <Input
          defaultValue={search.search}
          className='max-w-xs'
          placeholder='Search'
          onChange={handleSearch}
          suffix={<SearchIcon size={16} aria-hidden='true' />}
        />
        <Select defaultValue={search.status} onValueChange={handleStatus}>
          <SelectTrigger>
            <SelectValue placeholder='Status' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='active'>
              <span className='size-2 rounded-full bg-green-500' />
              Active
            </SelectItem>
            <SelectItem value='inactive'>
              <span className='size-2 rounded-full bg-red-500' /> Inactive
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
