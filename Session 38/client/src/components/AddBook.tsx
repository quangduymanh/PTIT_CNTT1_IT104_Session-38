import { useState } from "react";
import { Book } from "../types";

interface Props {
  onAdd: (book: Book) => void;
  books: Book[];
}

export default function AddBook({ onAdd, books }: Props) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState<number | "">("");
  const [category, setCategory] = useState("");

  const handleSubmit = () => {
    if (!title.trim()) {
      alert("Tên sách không được để trống");
      return;
    }
    if (books.some(b => b.title.toLowerCase() === title.toLowerCase())) {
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

    const newBook: Book = {
      id: Date.now(),
      title,
      author,
      year: Number(year),
      category,
    };
    onAdd(newBook);

    setTitle("");
    setAuthor("");
    setYear("");
    setCategory("");
  };

  return (
    <div className="p-4 bg-gray-100 rounded-xl shadow mb-4">
      <h2 className="text-lg font-bold mb-2">Add Book</h2>
      <div className="grid grid-cols-4 gap-2">
        <input className="border p-2 rounded" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input className="border p-2 rounded" placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} />
        <input className="border p-2 rounded" placeholder="Year" type="number" value={year} onChange={(e) => setYear(Number(e.target.value))} />
        <input className="border p-2 rounded" placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} />
      </div>
      <button onClick={handleSubmit} className="mt-3 bg-blue-500 text-white px-4 py-2 rounded">Add</button>
    </div>
  );
}
