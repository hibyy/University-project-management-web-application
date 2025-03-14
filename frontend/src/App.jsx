
import './App.css';
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Pagelogin from './pages/Pagelogin';
import Homepage from './pages/Homepage';
import Admin from './pages/Admin';
import AdminProjects from './pages/AdminProjects';
//import Footer from './components/Footer';
//import Navbar from './components/Navbar';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Pagelogin />} />
        <Route path="/Admin" element={<Admin />} />
        <Route path="/login" element={<Pagelogin />} />
        <Route path="/Admin/Projects" element={<AdminProjects />} />


      </Routes>
    </Router>
  );
}

export default App;
