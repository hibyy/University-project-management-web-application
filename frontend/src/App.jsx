
import './App.css';
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
//import Homepage from './components/Homepage';
import Pagelogin from './components/Pagelogin';
import Homepage from './components/Homepage';
//import Footer from './components/Footer';
//import Navbar from './components/Navbar';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Pagelogin />} />
      </Routes>
    </Router>
  );
}

export default App;
