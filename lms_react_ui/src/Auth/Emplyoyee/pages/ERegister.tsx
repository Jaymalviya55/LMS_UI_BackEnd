import { useState, type FormEvent } from "react";
import { Card, Header } from "../../../shared/components/common";
import { Link, useNavigate } from "react-router";

export default function ERegister() {
  const [EUsername, setEUsername] = useState("");
  const [EEmail, setEEmail] = useState("");
  const [EPhone, setEPhone] = useState("");
  const [EPassword, setEPassword] = useState("");
  const Navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const data = {
      eusername: EUsername,
      eemail: EEmail,
      ephone: EPhone,
      epassword: EPassword,
    };

    const response = await fetch("https://localhost:7057/api/Auth/ERegister", {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.status === 200) {
      alert("Registration successfully completed.");
      Navigate("/Auth/Elogin");
    } else if (response.status === 400) {
      alert("Validation failed.");
    }

    setEUsername("");
    setEEmail("");
    setEPhone("");
    setEPassword("");
  }

  return (
    <>
      <Header title="Emplyoyee Registration" />
      <Card title="Register">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={EUsername}
            name="Username"
            onChange={(e) => setEUsername(e.target.value)}
          />

          <input
            type="text"
            placeholder="Email"
            value={EEmail}
            name="Email"
            onChange={(e) => setEEmail(e.target.value)}
          />

          <input
            type="number"
            placeholder="Phone"
            value={EPhone}
            name="Phone"
            onChange={(e) => setEPhone(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={EPassword}
            name="pwd"
            onChange={(e) => setEPassword(e.target.value)}
          />

          <button type="submit"> Register </button>
        </form>
      </Card>
      <p>
        Already have an account? <Link to={"/Auth/ELogin"}> Login </Link>
      </p>
    </>
  );
}
