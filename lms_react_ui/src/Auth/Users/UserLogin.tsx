import { useState, type FormEvent } from "react";
import { Card, Header } from "../../shared/components/common";
import { useNavigate } from "react-router";

export default function Userlogin() {
  const [Name, setName] = useState("");
  const [Password, setPassword] = useState("");
  const [Email, setEmail] = useState("");
  const Navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const data = {
      name: Name,
      password: Password,
      email: Email,
    };

    try {
      const response = await fetch(
        "https://localhost:7057/api/Auth/LoginUser",
        {
          method: "POST",
          body: JSON.stringify(data),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 200) {
        const userData = await response.json();
        localStorage.setItem("id", userData.usertype.toString());
        alert(`Login successfully as: ${userData.usertype}`);
        Navigate("")
      } else if (response.status === 401) {
        alert("Unauthorized 'Invalid username or Password'.");
      }
    } catch (error) {
      console.error("Login failed:", error);
      alert("An error occurred during login.");
    }

    setName("");
    setPassword("");
    setEmail("");
  }

  return (
    <>
      <Header title=" User-Login" />
      <Card title="User-Login">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            name="username"
            value={Name}
            onChange={(e) => setName(e.target.value)}
          ></input>

          <input
            type="Email"
            placeholder="Email"
            name="email"
            value={Email}
            onChange={(e) => setEmail(e.target.value)}
          ></input>

          <input
            type="password"
            placeholder="Password"
            name="password"
            value={Password}
            onChange={(e) => setPassword(e.target.value)}
          ></input>

          <button type="submit">Login</button>
        </form>
      </Card>
    </>
  );
}
