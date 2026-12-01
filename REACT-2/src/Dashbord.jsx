import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./dashbord/home";
import About from "./dashbord/about";
import Contact from "./dashbord/contact";

export default function Dashboard(){
    
    return (
        <BrowserRouter>

            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/about" element={<About />} />

                <Route path="/contact" element={<Contact />} />

            </Routes>

        </BrowserRouter>
    )
}
