import { useState, type FormEvent } from "react";
import { Header, Card } from "../../../shared/components/common";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [Username, setUsername] = useState("");
  const [Password, setPassword] = useState("");
  const [Member, setMember] = useState(" ");
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const data = {
      username: Username,
      password: Password,
      member: Member,
    };

    try {
      const response = await fetch("https://localhost:7057/api/Auth/Login", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.status === 200) {
        const userData = await response.json();
        localStorage.setItem("memberId", userData.memberId.toString());

        navigate("/DashBoard/Userbooklist");
      } else if (response.status === 401) {
        alert("Unauthorized 'Invalid username or Password'.");
      }
    } catch (error) {
      console.error("Login failed:", error);
      alert("An error occurred during login.");
    }

    setUsername("");
    setPassword("");
    setMember(" ");
  }

  return (
    <>
      <Header title="Login In LMS" />
      <Card title="Login User">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="USERNAME"
            value={Username}
            name="username"
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="text"
            placeholder="Password"
            value={Password}
            name="email"
            onChange={(e) => setPassword(e.target.value)}
          />

          <label htmlFor="user_type">Account Type:</label>
          <select
            id="user_type"
            name="user_type"
            value={Member}
            onChange={(e) => setMember(e.target.value)}
          >
            <option value="Standard">Standard</option>
            <option value="Premium">Premium</option>
          </select>

          <button type="submit"> Login </button>
        </form>
      </Card>

      <p>
        Doesn't have an account ? <Link to={"/Auth/Register"}> Register</Link>
      </p>
    </>
  );
}
