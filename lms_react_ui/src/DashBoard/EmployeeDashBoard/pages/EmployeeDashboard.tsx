import "./EmployeeD.css";
import { useNavigate } from "react-router-dom";

export default function EmployeeDashboard() {
  const navigate = useNavigate();
  return (
    <>
      <h1 className="head"> Admin DashBoard! </h1>
      <div className="D-btn">
        <button type="button" onClick={() => navigate("/Auth/Login")}>
          Member
        </button>
        <button type="button" onClick={() => navigate("/DashBoard/ViewBook")}>
          Books
        </button>
        <button
          type="button"
          onClick={() => navigate("/DashBoard/IssuedBooklist")}
        >
          {" "}
          Issued Books
        </button>
      </div>
    </>
  );
}
0