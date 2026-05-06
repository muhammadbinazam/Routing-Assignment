import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./mycomponents/Home";
import About from "./mycomponents/About";
import Contact from "./mycomponents/Contact"; 
import Navbar from "./mycomponents/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;