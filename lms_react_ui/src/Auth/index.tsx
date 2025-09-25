import { Route, Routes } from "react-router";
import Login from "./user/pages/Login";
import Register from "./user/pages/Register";
import ERegister from "./Emplyoyee/pages/ERegister";
import ELogin from "./Emplyoyee/pages/ELogin";
import Userlogin from "./Users/UserLogin";

export default function Auth() {
  return (
    <Routes>
      <Route path="Login" element={<Login />} />
      <Route path="Register" element={<Register />} />
      <Route path="ERegister" element={<ERegister />} />
      <Route path="ELogin" element={<ELogin />} />
      <Route path="Userlogin" element={<Userlogin />} />
    </Routes>
  );
}
