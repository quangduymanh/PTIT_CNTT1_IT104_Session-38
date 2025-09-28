import { useEffect, useState } from "react";
import AddBook from "./components/AddBook";
import EditBook from "./components/EditBook";
import SearchBook from "./components/SearchBook";
import BookList from "./components/BookList";
import { Book } from "./types";

export default function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [search, setSearch] = useState("");

  const fetchBooks = async () => {
    const res = await fetch("http://localhost:8080/books");
    const data = await res.json();
    setBooks(data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const addBook = async (book: Book) => {
    await fetch("http://localhost:8080/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(book),
    });
    fetchBooks();
  };

  const updateBook = async (book: Book) => {
    await fetch(`http://localhost:8080/books/${book.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(book),
    });
    setEditingBook(null);
    fetchBooks();
  };

  const deleteBook = async (id: number) => {
    if (confirm("Bạn có chắc chắn muốn xóa sách không?")) {
      await fetch(`http://localhost:8080/books/${id}`, { method: "DELETE" });
      fetchBooks();
    }
  };

  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">📚 Book Library Manager</h1>
      <AddBook onAdd={addBook} books={books} />
      <SearchBook search={search} onSearch={setSearch} />
      <BookList books={filteredBooks} onEdit={setEditingBook} onDelete={deleteBook} />

      {editingBook && (
        <EditBook
          book={editingBook}
          onUpdate={updateBook}
          onClose={() => setEditingBook(null)}
          books={books}
        />
      )}
    </div>
  );
}
