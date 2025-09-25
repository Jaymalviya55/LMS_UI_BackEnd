import { useState, type FormEvent } from "react";
import "../../books/BookFormModal.css"

interface IssueBooklist {
  issuedId: number;
  bookId: number;
  memberId: number;
  member: string;
  bookname: string;
  issuedDate: string;
  returnDate: string;
  dues: number;
  username: string;
}

interface ReissueModalProps {
  isOpen: boolean;
  onClose: () => void;
  issueData: IssueBooklist;
}

export default function ReissueModal({
  isOpen,
  onClose,
  issueData,
}: ReissueModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    
    const updatedIssuedBook = {
      ...issueData,
      issuedDate: new Date().toISOString(), 
    };

    try {
      const url = `https://localhost:7057/api/IssuedBook/UpdateIssuedBook/${issueData.issuedId}`;
      const response = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedIssuedBook),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! Status: ${response.status} - ${errorText}`);
      }

      alert("Book re-issued successfully!");
      onClose();
    } catch (e: unknown) {
      let errorMessage = "Failed to re-issue book.";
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
        <h2>Re-issue Book</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <p>
            You are about to re-issue **{issueData.bookname}** to{" "}
            **{issueData.username}**.
          </p>
          <p>The issued date will be updated to today's date.</p>
          <div className="modal-actions">
            <button type="submit" disabled={isLoading}>
              {isLoading ? "Re-issuing..." : "Confirm Re-issue"}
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