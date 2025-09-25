import { useState, type FormEvent } from "react";

import { Link, useNavigate } from "react-router-dom";
import { Card, Header } from "../../../shared/components/common";

export default function ELogin() {
  const [EUsername, setEUsername] = useState("");
  const [EPassword, setEPassword] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const data = {
      eusername: EUsername,
      epassword: EPassword,
    };

    try {
      const response = await fetch("https://localhost:7057/api/Auth/ELogin", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.status === 200) {
        navigate("/DashBoard/EmployeeDashboard");
      } else if (response.status === 401) {
        alert("Unauthorized 'Invalid username or Password'.");
      } else {
        const errorText = await response.text();
        alert(`Login failed: ${response.status} - ${errorText}`);
      }
    } catch (e: unknown) {
      if (e instanceof Error) {
        alert(`An error occurred: ${e.message}`);
      } else {
        alert("An unexpected error occurred during login.");
      }
      console.error("Login failed:", e);
    }

    setEUsername("");
    setEPassword("");
  }

  return (
    <>
      <Header title="Employee Login" />
      <Card title="Login as Employee">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="USERNAME"
            value={EUsername}
            name="username"
            onChange={(e) => setEUsername(e.target.value)}
          />
          <input
            type="text"
            placeholder="Password"
            value={EPassword}
            name="email"
            onChange={(e) => setEPassword(e.target.value)}
          />

          <button type="submit"> Login </button>
        </form>
      </Card>

      <p>
        Doesn't have an account ? <Link to={"/Auth/ERegister"}> Register </Link>
      </p>
    </>
  );
}
