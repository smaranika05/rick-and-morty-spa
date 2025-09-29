
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useReactTable, type ColumnDef, getCoreRowModel, flexRender } from '@tanstack/react-table';
import { queryKeys, fetchCharacters, type Character } from '../api';
import { RowLink } from '../ui/RowLink';

export function CharacterList() {
  const url = new URL(window.location.href);
  const sp = url.searchParams;
  const initialPage = Number(sp.get('page') || localStorage.getItem('ram_page') || 1);
  const [page, setPage] = React.useState<number>(initialPage > 0 ? initialPage : 1);

  React.useEffect(() => {
    const u = new URL(window.location.href);
    u.searchParams.set('page', String(page));
    window.history.replaceState({}, '', u.toString());
    localStorage.setItem('ram_page', String(page));
  }, [page]);

  // Fetch characters with TanStack Query v5
  const { data, error, isLoading, refetch } = useQuery({
    queryKey: queryKeys.characters(page),
    queryFn: () => fetchCharacters(page),
    placeholderData: (prev) => prev, // preserves previous page
  });

  // Table columns
  const columns = React.useMemo<ColumnDef<Character, any>[]>(
    () => [
      {
        accessorKey: 'image',
        header: 'Avatar',
        cell: ({ getValue }) => (
          <img src={getValue() as string} alt="avatar" className="w-12 h-12 rounded-full" />
        ),
      },
      {
        accessorKey: 'name',
        header: 'Name',
        cell: ({ row }) => <RowLink id={row.original.id}>{row.original.name}</RowLink>,
      },
      { accessorKey: 'status', header: 'Status' },
      { accessorKey: 'species', header: 'Species' },
      { accessorKey: 'gender', header: 'Gender' },
      { accessorFn: (row) => row.origin?.name, id: 'origin', header: 'Origin' },
      { accessorFn: (row) => row.location?.name, id: 'location', header: 'Location' },
    ],
    []
  );

  // Initialize table
  const table = useReactTable({
    data: data?.results ?? [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const totalPages = data?.info.pages ?? 1;

  function goTo(newPage: number) {
    if (newPage < 1) newPage = 1;
    if (data && newPage > totalPages) newPage = totalPages;
    setPage(newPage);
  }

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => refetch()} className="px-3 py-1 border rounded text-sm">Refresh</button>
        <div className="text-sm text-gray-700">Page {page} of {totalPages}</div>
      </div>

      {isLoading ? (
        <div>Loading...</div>
      ) : error ? (
        <div className="text-red-600">Failed to load characters.</div>
      ) : (
        <>
          <table className="w-full table-auto border-collapse">
            <thead>
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id}>
                  {hg.headers.map((h) => (
                    <th key={h.id} className="text-left p-2 border-b">
                      {flexRender(h.column.columnDef.header, h.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="p-2 border-b">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-4 flex items-center gap-2">
            <button onClick={() => goTo(1)} disabled={page === 1}>« First</button>
            <button onClick={() => goTo(page - 1)} disabled={page === 1}>‹ Prev</button>
            <input
              type="number"
              min={1}
              max={totalPages}
              value={page}
              onChange={(e) => goTo(Number(e.target.value))}
              className="w-20 px-2 py-1 border rounded text-sm"
            />
            <button onClick={() => goTo(page + 1)} disabled={page === totalPages}>Next ›</button>
            <button onClick={() => goTo(totalPages)} disabled={page === totalPages}>Last »</button>
            <div className="ml-auto text-sm text-gray-600">Total: {data?.info.count ?? '—'}</div>
          </div>
        </>
      )}
    </div>
  );
}
