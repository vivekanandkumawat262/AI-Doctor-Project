import Input from "./Input";

export default function TableToolbar({
  search,
  setSearch,
  title,
}) {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">

      <h2 className="text-2xl font-bold">
        {title}
      </h2>

      <div className="w-full md:w-80">

        <Input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

    </div>
  );
}