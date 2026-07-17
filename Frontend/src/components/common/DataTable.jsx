import React, { useMemo } from "react";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";

import Pagination from "./Pagination";
import EmptyState from "./EmptyState";

export default function DataTable({
  columns,
  data,
  search = "",
  loading = false,
}) {
  const tableData = useMemo(() => data ?? [], [data]);

  const table = useReactTable({
    data: tableData,
    columns,
    state: {
      globalFilter: search,
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-14 rounded-lg bg-gray-200 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (!table.getRowModel().rows.length) {
    return (
      <EmptyState
        title="No Records Found"
        description="No data available."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow">

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-slate-100">

            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>

                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className="cursor-pointer px-6 py-4 text-left font-semibold"
                  >
                    <div className="flex items-center gap-2">

                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}

                      {{
                        asc: "▲",
                        desc: "▼",
                      }[header.column.getIsSorted()] ?? ""}

                    </div>
                  </th>
                ))}

              </tr>
            ))}

          </thead>

          <tbody>

            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className="border-t hover:bg-slate-50"
              >
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className="px-6 py-4"
                  >
                    {flexRender(
                      cell.column.columnDef.cell,
                      cell.getContext()
                    )}
                  </td>
                ))}
              </tr>
            ))}

          </tbody>

        </table>

      </div>

      <Pagination table={table} />

    </div>
  );
}