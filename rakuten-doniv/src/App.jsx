import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";

import Contact from "./page/Contact";
import Solutions from "./page/Solutions";
import About from "./page/About";
import Career from "./page/Career";
import Home from "./page/Home";
import Privacy from "./page/Privacy";
import Footer from "./Components/Footer"
const App = () => {
  return (
    <Router>
      <Navbar />

      <div className="container-fluid w-100 p-2 ">
        <Routes>
          <Route path="/" element={<Home />} />
          
          <Route path="/about" element={<About />} />
         
          <Route path="/solution" element={<Solutions />} />
          <Route path="/career" element={<Career/>} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy/>}/>
        </Routes>

      
      </div>
      <Footer />
    </Router>
  );
};

export default App;
