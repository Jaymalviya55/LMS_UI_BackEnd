import "./App.css";
import { Link, Route } from "react-router";
import Auth from "./Auth";
import { Routes } from "react-router";
import Home from "./home";
import DashBoard from "./DashBoard";

export default function App() {
  return (
    <div>
      <nav>
        <Link to={""}>Home</Link>
        {/* <Link to={"Auth/Login"}> Login</Link> */}
        {/* <Link to={"Auth/Register"}> Register</Link>
        <Link to={"Auth/ERegister"}> Emplyoee Register </Link> */}
        {/* <Link to={"Auth/ELogin"}>Emplyoyee Login </Link> */}
        {/* <Link to={"DashBoard/ViewBook"}> DashBoard</Link> */}
        {/* <Link to={"DashBoard/IssuedBooklist"}> Issued Book</Link> */}
        <Link to={"Auth/Userlogin"}>New</Link>
      </nav>

      <Routes>
        <Route element={<Home />} index />
        <Route path="/auth/*" element={<Auth />} />
        <Route path="/home/*" element={<Home />} />
        <Route path="/dashboard/*" element={<DashBoard />} />
      </Routes>
    </div>
  );
}
