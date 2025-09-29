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

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    navigate({
      search: prev => ({ ...prev, search: e.target.value }),
    });
  };

  const handleStatus = (value: string) => {
    navigate({
      search: prev => ({ ...prev, status: value }),
    });
  };

  return (
    <div className='flex grow flex-col gap-4'>
      <div className='flex items-center gap-2'>
        <div className='relative'>
          <Input
            defaultValue={search.search}
            className='peer max-w-xs ps-9'
            placeholder='Search'
            onChange={handleSearch}
          />
          <div className='text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50'>
            <SearchIcon size={16} aria-hidden='true' />
          </div>
        </div>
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
