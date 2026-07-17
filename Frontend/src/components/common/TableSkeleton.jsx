export default function TableSkeleton({
  rows = 8,
  columns = 5,
}) {
  return (
    <div className="rounded-xl border bg-white overflow-hidden">

      <div className="h-14 bg-slate-100" />

      {Array.from({ length: rows }).map((_, row) => (
        <div
          key={row}
          className="grid gap-4 border-t p-5"
          style={{
            gridTemplateColumns: `repeat(${columns},1fr)`,
          }}
        >
          {Array.from({ length: columns }).map((__, col) => (
            <div
              key={col}
              className="h-5 rounded bg-gray-200 animate-pulse"
            />
          ))}
        </div>
      ))}

    </div>
  );
}