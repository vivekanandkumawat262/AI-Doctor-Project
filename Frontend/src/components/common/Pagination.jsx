export default function Pagination({ table }) {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-t px-6 py-4">

      <p className="text-sm text-gray-600">
        Page{" "}
        <strong>
          {table.getState().pagination.pageIndex + 1}
        </strong>{" "}
        of{" "}
        <strong>
          {table.getPageCount()}
        </strong>
      </p>

      <div className="flex gap-2">

        <button
          onClick={() => table.firstPage()}
          disabled={!table.getCanPreviousPage()}
          className="rounded-lg border px-4 py-2 disabled:opacity-40"
        >
          First
        </button>

        <button
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
          className="rounded-lg border px-4 py-2 disabled:opacity-40"
        >
          Previous
        </button>

        <button
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
          className="rounded-lg border px-4 py-2 disabled:opacity-40"
        >
          Next
        </button>

        <button
          onClick={() => table.lastPage()}
          disabled={!table.getCanNextPage()}
          className="rounded-lg border px-4 py-2 disabled:opacity-40"
        >
          Last
        </button>

      </div>

    </div>
  );
}