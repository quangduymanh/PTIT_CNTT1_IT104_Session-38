interface Props {
  search: string;
  onSearch: (s: string) => void;
}

export default function SearchBook({ search, onSearch }: Props) {
  return (
    <div className="mb-4">
      <input className="border p-2 rounded w-80" placeholder="Search by title or author" value={search} onChange={(e) => onSearch(e.target.value)} />
    </div>
  );
}
