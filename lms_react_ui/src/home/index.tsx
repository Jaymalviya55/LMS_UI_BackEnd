import { Route, Routes, useNavigate} from "react-router";
import Defaultpage from "./pages/DefaultPage";

export default function Home(){
    
const navigate = useNavigate();

    return(
        <> 
        <Routes>
            <Route path="" element={<Defaultpage/>}/>
            </Routes> 

            
              
                
                {/* <button className ="navbtn1" onClick={() => navigate ("Auth/login")}>Member</button> */}
                <button className="navbtn2" onClick={() => navigate ("Auth/Elogin")}>Get Started!</button>
        </>
            
    )
}