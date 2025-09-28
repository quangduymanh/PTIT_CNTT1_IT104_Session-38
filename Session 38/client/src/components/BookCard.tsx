import { Book } from "../types";

interface Props {
  book: Book;
  onEdit: (book: Book) => void;
  onDelete: (id: number) => void;
}

export default function BookCard({ book, onEdit, onDelete }: Props) {
  return (
    <div className="p-3 border rounded shadow flex justify-between items-center mb-2">
      <div>
        <p className="font-bold">{book.title}</p>
        <p className="text-sm text-gray-600">{book.author} • {book.year} • {book.category}</p>
      </div>
      <div className="flex gap-2">
        <button onClick={() => onEdit(book)} className="bg-yellow-400 px-3 py-1 rounded text-white">Edit</button>
        <button onClick={() => onDelete(book.id)} className="bg-red-500 px-3 py-1 rounded text-white">Delete</button>
      </div>
    </div>
  );
}
