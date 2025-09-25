import { useEffect, useState } from "react";
import "../../books/Booklist.css";
import IssueBookModal from "./IssueBookModal";

interface Book {
  bookid: number;
  bookname: string;
  author: string;
  publisher: string;
  category: string;
  edition: string;
  isbn: string;
  publishedDate: string;
}

export default function Userbooklist() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const fetchBooks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("https://localhost:7057/api/Books/GetBooks");
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data: Book[] = await response.json();
      setBooks(data);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("An unexpected error while fetching books.");
      }
      console.error("Failed to fetch books: ", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleIssueClick = (book: Book) => {
    setSelectedBook(book);
    setIsIssueModalOpen(true);
  };

  const handleModalClose = () => {
    setIsIssueModalOpen(false);
    setSelectedBook(null);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  if (loading) {
    return <div>Loading books...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="book-list-container">
      <h1>Library Books</h1>
      <h3>You can get 6 books for 21 Days. (2 Re-Issue)</h3>

      {books.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Book ID</th>
              <th>Book Name</th>
              <th>Author</th>
              <th>Publisher</th>
              <th>Category</th>
              <th>Edition</th>
              <th>ISBN</th>
              <th>Published Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.bookid}>
                <td>{book.bookid}</td>
                <td>{book.bookname}</td>
                <td>{book.author}</td>
                <td>{book.publisher}</td>
                <td>{book.category}</td>
                <td>{book.edition}</td>
                <td>{book.isbn}</td>
                <td>{formatDate(book.publishedDate)}</td>
                <td>
                  <button onClick={() => handleIssueClick(book)}>Issue</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No books found in the library.</p>
      )}

      {isIssueModalOpen && selectedBook && (
        <IssueBookModal
          isOpen={isIssueModalOpen}
          onClose={handleModalClose}
          book={selectedBook}
        />
      )}
    </div>
  );
}
