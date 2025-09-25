import { useState, useEffect } from "react";
import "../../books/Booklist.css"
import ReissueModal from "./ReissueModal"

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

export default function IssuedBooklist() {
  const [IssueBooklist, setIssueBooklist] = useState<IssueBooklist[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isReissueModalOpen, setIsReissueModalOpen] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState<IssueBooklist | null>(null);

  const fetchIssueBooklist = async () => {
    try {
      const response = await fetch(
        "https://localhost:7057/api/IssuedBook/GetIssuedBooks"
      );

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data: IssueBooklist[] = await response.json();
      setIssueBooklist(data);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("An unexpected error occurred.");
      }
      console.error("Failed to fetch issued books:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssueBooklist();
  }, []);

  const handleDelete = async (issuedId: number) => {
    if (!window.confirm("Are you sure you want to return this book?")) return;

    try {
      const response = await fetch(
        `https://localhost:7057/api/IssuedBook/ReturnBook/${issuedId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      alert("Book returned successfully!");
      fetchIssueBooklist(); 
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(e.message);
      }
      console.error("Failed to return book:", e);
    }
  };

  const handleEdit = (issue: IssueBooklist) => {
    setSelectedIssue(issue);
    setIsReissueModalOpen(true);
  };

  const handleModalClose = () => {
    setIsReissueModalOpen(false);
    setSelectedIssue(null);
    fetchIssueBooklist(); 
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
      <h1>Issued Books</h1>
      {IssueBooklist.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Issued ID</th>
              <th>Book ID</th>
              <th>Book Name</th>
              <th>Username</th>
              <th>Member ID</th>
              <th>Member Type</th>
              <th>Issued Date</th>
              <th>Return Date</th>
              <th>Dues</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {IssueBooklist.map((issue) => (
              <tr key={issue.issuedId}>
                <td>{issue.issuedId}</td>
                <td>{issue.bookId}</td>
                <td>{issue.bookname}</td>
                <td>{issue.username}</td>
                <td>{issue.memberId}</td>
                <td>{issue.member}</td>
                <td>{formatDate(issue.issuedDate)}</td>
                <td>{formatDate(issue.returnDate)}</td>
                <td>{issue.dues}</td>
                <td>
                  <button onClick={() => handleEdit(issue)}>Re-issue</button>
                  <button onClick={() => handleDelete(issue.issuedId)}>
                    Return
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No books found in the library.</p>
      )}

      {selectedIssue && (
        <ReissueModal
          isOpen={isReissueModalOpen}
          onClose={handleModalClose}
          issueData={selectedIssue}
        />
      )}
    </div>
  );
}