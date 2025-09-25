import { useState, type FormEvent, useEffect } from "react";
import "../../books/BookFormModal.css"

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

interface IssueBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  book: Book;
}

export default function IssueBookModal({
  isOpen,
  onClose,
  book,
}: IssueBookModalProps) {
  const [memberId, setMemberId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Use useEffect to get the memberId from localStorage when the modal opens
  useEffect(() => {
    const storedMemberId = localStorage.getItem("memberId");
    if (storedMemberId) {
      setMemberId(parseInt(storedMemberId));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Use the memberId from state, which was retrieved from localStorage
    if (memberId === null) {
      setError("Member ID not found. Please log in again.");
      setIsLoading(false);
      return;
    }
    
    // ... (rest of the handleSubmit function remains the same)
    // The issuedBookData object will now use the memberId state
    const issuedBookData = {
      bookId: book.bookid,
      bookname: book.bookname,
      memberId: memberId, // Use the state variable
      member: "",
      username: "",
      issuedDate: new Date().toISOString(),
      returnDate: new Date().toISOString(),
      overdue: 0,
    };

    try {
      const response = await fetch(
        "https://localhost:7057/api/IssuedBook/IssueBook",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(issuedBookData),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! Status: ${response.status} - ${errorText}`);
      }

      alert("Book issued successfully!");
      onClose();
    } catch (e: unknown) {
        let errorMessage = "Failed to issue book. Check the console for details.";
      if (e instanceof Error) { // Type guard: check if 'e' is an Error object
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
        <h2>Issue Book</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Book Name:</label>
            <input type="text" value={book.bookname} readOnly disabled />
          </div>
          <div className="form-group">
            <label>Member ID:</label>
            <input
              type="text"
              value={memberId ? memberId.toString() : ""} // Display the ID
              readOnly // Make the input field read-only
              disabled // Disable the input
            />
          </div>
          <div className="modal-actions">
            <button type="submit" disabled={isLoading}>
              {isLoading ? "Issuing..." : "Confirm Issue"}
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
