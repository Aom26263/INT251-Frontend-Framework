import { useState } from "react";
const initialBooks: Book[] = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin", isRead: true },
  {
    id: 2,
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt",
    isRead: false,
  },
];

interface Book {
  id: number;
  title: string;
  author: string;
  isRead: boolean;
}

function App() {
  const [book, setBook] = useState<Book[]>(initialBooks);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim || !author.trim) return;
    const newBook: Book = {
      id: Date.now(),
      title: title,
      author: author,
      isRead: false,
    };
    setBook((prevBook) => [...prevBook, newBook]);
    setTitle("");
    setAuthor("");
  };
  return (
    <div>
      <form onSubmit={handleAddBook}>
        <label>title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
        <label>author</label>
        <input value={author} onChange={(e) => setAuthor(e.target.value)} />
        <button type="submit">Add Book</button>
      </form>
      <ul>
        {book.map((book) => (
          <li key={book.id}>
            {book.title} โดย {book.author}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
