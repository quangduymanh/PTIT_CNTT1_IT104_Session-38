import { useState } from "react";
import { Book } from "../types";

interface Props {
  book: Book;
  onUpdate: (book: Book) => void;
  onClose: () => void;
  books: Book[];
}

export default function EditBook({ book, onUpdate, onClose, books }: Props) {
  const [title, setTitle] = useState(book.title);
  const [author, setAuthor] = useState(book.author);
  const [year, setYear] = useState<number>(book.year);
  const [category, setCategory] = useState(book.category);

  const handleUpdate = () => {
    if (!title.trim()) {
      alert("Tên sách không được để trống");
      return;
    }
    if (books.some(b => b.title.toLowerCase() === title.toLowerCase() && b.id !== book.id)) {
      alert("Tên sách đã tồn tại");
      return;
    }
    if (!author.trim()) {
      alert("Tác giả không được để trống");
      return;
    }
    if (!year || year <= 0) {
      alert("Năm xuất bản không hợp lệ");
      return;
    }
    if (!category.trim()) {
      alert("Thể loại không được để trống");
      return;
    }

    onUpdate({ ...book, title, author, year, category });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
        <h2 className="text-lg font-bold mb-4">Edit Book</h2>
        <input className="border p-2 rounded w-full mb-2" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input className="border p-2 rounded w-full mb-2" placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} />
        <input className="border p-2 rounded w-full mb-2" placeholder="Year" type="number" value={year} onChange={(e) => setYear(Number(e.target.value))} />
        <input className="border p-2 rounded w-full mb-2" placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} />
        <div className="flex justify-end gap-2 mt-3">
          <button onClick={onClose} className="px-4 py-2 bg-gray-400 text-white rounded">Cancel</button>
          <button onClick={handleUpdate} className="px-4 py-2 bg-blue-500 text-white rounded">Save</button>
        </div>
      </div>
    </div>
  );
}
