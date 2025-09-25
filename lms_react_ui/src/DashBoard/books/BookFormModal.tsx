import { useState, useEffect, type FormEvent } from "react";
import "./BookFormModal.css"; 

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

interface BookFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  book: Book | null; 
  onBookSaved: () => void; 
}

export default function BookFormModal({
  isOpen,
  onClose,
  book,
  onBookSaved,
}: BookFormModalProps) {
  const [formData, setFormData] = useState<Book>({
    bookid: 0, 
    bookname: "",
    author: "",
    publisher: "",
    category: "",
    edition: "",
    isbn: "",
    publishedDate: "", 
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);


  useEffect(() => {
    if (book) {
      setFormData({
        ...book,
        // Format date string for input type="date" (YYYY-MM-DD)
        publishedDate: book.publishedDate
          ? new Date(book.publishedDate).toISOString().split("T")[0]
          : "",
      });
    } else {
      // Reset form for adding a new book
      setFormData({
        bookid: 0,
        bookname: "",
        author: "",
        publisher: "",
        category: "",
        edition: "",
        isbn: "",
        publishedDate: "",
      });
    }
  }, [book, isOpen]); // Re-run when book changes or modal opens/closes

  if (!isOpen) return null; // Don't render if not open

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Basic client-side validation
    if (!formData.bookname || !formData.author || !formData.isbn) {
      setError("Book Name, Author, and ISBN are required.");
      setIsLoading(false);
      return;
    }

    // Determine if we're adding or updating
    const isEditing = book !== null;
    const url = isEditing
      ? `https://localhost:7057/api/Books/UpdateBook/${book?.bookid}`
      : "https://localhost:7057/api/Books/AddBook";
    const method = isEditing ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `HTTP error! Status: ${response.status} - ${errorText}`
        );
      }

      alert(`Book ${isEditing ? "updated" : "added"} successfully!`);
      onBookSaved(); // Notify parent to close modal and refresh list
    } catch (e: unknown) {
      let errorMessage = `Failed to ${isEditing ? "update" : "add"} book.`;
      if (e instanceof Error) {
        errorMessage = e.message;
      }
      setError(errorMessage);
      console.error("Form submission failed:", e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{book ? "Edit Book" : "Add New Book"}</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Book Name:</label>
            <input
              type="text"
              name="bookname"
              value={formData.bookname}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Author:</label>
            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Publisher:</label>
            <input
              type="text"
              name="publisher"
              value={formData.publisher}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Category:</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Edition:</label>
            <input
              type="text"
              name="edition"
              value={formData.edition}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>ISBN:</label>
            <input
              type="text"
              name="isbn"
              value={formData.isbn}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Published Date:</label>
            <input
              type="date"
              name="publishedDate"
              value={formData.publishedDate}
              onChange={handleChange}
            />
          </div>
          <div className="modal-actions">
            <button type="submit" disabled={isLoading}>
              {isLoading ? "Saving..." : book ? "Update Book" : "Add Book"}
            </button>
            <button type="button" onClick={onClose} disabled={isLoading}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
