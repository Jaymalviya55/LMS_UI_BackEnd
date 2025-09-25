import { Route, Routes } from "react-router";
import ViewBook from "./books/Viewbook";
import Userbooklist from "./UserDashBoard.tsx/pages/Userbooklist";
import IssuedBooklist from "./Issuedbooks.tsx/pages/IssuedBooklist";
import EmployeeDashboard from "./EmployeeDashBoard/pages/EmployeeDashboard";

export default function DashBoard(){
    return(
        <Routes>
            <Route path="ViewBook" element={<ViewBook/>}/>
            <Route path="Userbooklist" element={<Userbooklist/>}/>
            <Route path="IssuedBooklist" element={<IssuedBooklist/>}/>
            <Route path="EmployeeDashboard" element={<EmployeeDashboard/>} />
        </Routes>
        
    )
}