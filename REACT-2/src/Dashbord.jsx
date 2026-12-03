import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./dashbord/home";
import About from "./dashbord/about";
import Contact from "./dashbord/contact";

export default function Dashboard(){
    
    return (
        <BrowserRouter>

            <Link to="/">Home</Link>
            <Link to="/About">About</Link>
            <Link to="/Contact">Contact</Link>
        

            <Routes>
           

                <Route path="/" element={<Home />}/>
                <Route path="/About" element={<About />}/>
                <Route path="/Contact" element={<Contact />}/>
               
            </Routes>
        
        </BrowserRouter>
    )
}
