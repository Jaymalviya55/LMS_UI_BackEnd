import { useState, useEffect } from "react";
import "./BookList.css";
import BookFormModal from "./BookFormModal";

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

export default function BookList() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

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
        setError("An unexpected error occurred while fetching books.");
      }
      console.error("Failed to fetch books:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleAddClick = () => {
    setEditingBook(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (book: Book) => {
    setEditingBook(book);
    setIsModalOpen(true);
  };

  const handleDeleteClick = async (bookId: number) => {
    if (!window.confirm("Are you sure you want to delete this book?")) {
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `https://localhost:7057/api/Books/DeleteBook/${bookId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `HTTP error! Status: ${response.status} - ${errorText}`
        );
      }

      alert("Book deleted successfully!");
      fetchBooks();
    } catch (e: unknown) {
      let errorMessage = "Failed to delete book.";
      if (e instanceof Error) {
        errorMessage = e.message;
      }
      setError(errorMessage);
      alert(errorMessage);
      console.error("Delete failed:", e);
    } finally {
      setLoading(false);
    }
  };

  const handleBookSaved = () => {
    setIsModalOpen(false);
    fetchBooks();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);

    return isNaN(date.getTime()) ? "Invalid Date" : date.toLocaleDateString();
  };

  return (
    <div className="book-list-container">
      <h1>Manage books</h1>
      <button onClick={handleAddClick} className="add-button">
        Add New Book
      </button>{" "}
      {loading && <div>Loading books...</div>}
      {error && <div className="error-message">Error: {error}</div>}
      {!loading && !error && books.length > 0 ? (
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
              <th>Actions</th>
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
                  <button
                    onClick={() => handleEditClick(book)}
                    className="edit-button"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteClick(book.bookid)}
                    className="delete-button"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        !loading && !error && <p>No books found in the library.</p>
      )}
    
      {isModalOpen && (
        <BookFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          book={editingBook} 
          onBookSaved={handleBookSaved} 
        />
      )}
    </div>
  );
}
