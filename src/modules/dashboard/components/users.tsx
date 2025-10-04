import { useCallback } from 'react';

import type { ColumnDef } from '@tanstack/react-table';
import type { ChangeEvent } from 'react';

import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { SearchIcon } from 'lucide-react';

import type { InferQueryData } from '@/types';
import type { AdminsQuery } from '@/types/__generated__/graphql';
import useDebounce from '@/hooks/use-debounce';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Route } from '@/routes/(main)';

import useAdmins from '../hooks/use-admins';

const columns = [
  {
    accessorKey: 'firstName',
    header: 'First name',
  },
  { accessorKey: 'lastName', header: 'Last name' },
  {
    accessorKey: 'email',
    header: 'Email',
    cell({ row }) {
      return (
        <a className='underline' href={`mailto:${row.original.email}`}>
          {row.original.email}
        </a>
      );
    },
  },
] satisfies ColumnDef<InferQueryData<AdminsQuery, 'admins', 'data'>>[];

export default function Users() {
  const $search = Route.useSearch();
  const navigate = Route.useNavigate();

  const search = useDebounce($search);

  useAdmins({ search });

  const table = useReactTable({
    data: [],
    columns,
    getCoreRowModel: getCoreRowModel(),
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
      <div className='bg-background overflow-hidden rounded-md border'>
        <Table className='table-fixed'>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow className='hover:bg-transparent' key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <TableHead
                    key={header.id}
                    style={{ width: `${header.getSize()}px` }}
                    className='h-11'
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                >
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className='h-24 text-center'
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
