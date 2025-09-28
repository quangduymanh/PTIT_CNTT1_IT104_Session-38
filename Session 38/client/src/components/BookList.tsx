import { Book } from "../types";
import BookCard from "./BookCard";

interface Props {
  books: Book[];
  onEdit: (book: Book) => void;
  onDelete: (id: number) => void;
}

export default function BookList({ books, onEdit, onDelete }: Props) {
  if (books.length === 0) {
    return <p className="text-gray-500">No books found</p>;
  }

  return (
    <div>
      {books.map((b) => (
        <BookCard key={b.id} book={b} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
