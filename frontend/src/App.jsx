
import './App.css';
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Pagelogin from './pages/Pagelogin';
import Homepage from './pages/Homepage';
import Admin from './pages/Admin';
import AdminProjects from './pages/AdminProjects';
import AdminAccounts from './pages/AdminAccounts';
import SubEnseignant from './pages/SubmissionEnseignant';
import SubEntreprise from './pages/SubEntreprise'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Pagelogin />} />
        <Route path="/Admin" element={<Admin />} />
        <Route path="/login" element={<Pagelogin />} />
        <Route path="/Admin/Accounts" element={<AdminAccounts/>} />

        <Route path="/Admin/Projects" element={<AdminProjects />} />
        <Route path="/sub-enseignant" element={<SubEnseignant />} />
        <Route path="/sub-entreprise" element={<SubEntreprise />} />
      </Routes>
    </Router>
  );
}

export default App;
