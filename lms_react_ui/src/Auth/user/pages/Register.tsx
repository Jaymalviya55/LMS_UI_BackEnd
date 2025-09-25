import { useState, type FormEvent } from "react";
import { Card, Header } from "../../../shared/components/common";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [Username, setUsername] = useState("");
  const [Email, setEmail] = useState("");
  const [Phone, setPhone] = useState("");
  const [Password, setPassword] = useState("");
  const [Member, setMember] = useState("");
  const Navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const data = {
      username: Username,
      email: Email,
      phone: Phone,
      password: Password,
      member: Member,
    };
    const response = await fetch("https://localhost:7057/api/Auth/Register", {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.status === 200) {
      alert("Registration successfully completed.");
      Navigate("/Auth/Login");
    } else if (response.status === 400) {
      alert("Validation failed.");
    }

    setUsername("");
    setEmail("");
    setPhone("");
    setPassword("");
    setMember("");
  }
  return (
    <>
      <Header title="New User" />
      <Card title="Register">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={Username}
            name="Username"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="text"
            placeholder="Email"
            value={Email}
            name="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="number"
            placeholder="Phone"
            value={Phone}
            name="Phone"
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={Password}
            name="pwd"
            onChange={(e) => setPassword(e.target.value)}
          />
          {/* <input
            type="text"
            placeholder="Member-type"
            value={Member}
            name="Member-type"
            onChange={(e) => setMember(e.target.value)}
          /> */}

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

          <button type="submit"> Register </button>
        </form>
      </Card>
      <p>
        {" "}
        Already have an account? <Link to={"/Auth/Login"}> Login </Link>{" "}
      </p>
    </>
  );
}
