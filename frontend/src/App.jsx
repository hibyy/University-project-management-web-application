
import './App.css';
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Pagelogin from './pages/Pagelogin';
import Homepage from './pages/Homepage';
import Admin from './pages/Admin';
import AdminProjects from './pages/AdminProjects';
import AdminAccounts from './pages/AdminAccounts';
import SubEnseignant from './pages/SubmissionEnseignant';
import Professor from './pages/Professor';
import ProfessorProjects from './pages/ProfesorProjects';
import SubEntreprise from './pages/SubEntreprise'
import Company from './pages/Company';
import CompanyProjects from './pages/CompanyProjects';
import Student from './pages/Student';
import Profile from './pages/Profile';
import StudentTeams from './pages/StudentTeams';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Pagelogin />} />
        <Route path="/Admin" element={<Admin />} />
        <Route path="/login" element={<Pagelogin />} />
        <Route path="/Admin/Accounts" element={<AdminAccounts/>} />
        <Route path="/Professor" element={<Professor/>}/>
        <Route path="/Admin/Projects" element={<AdminProjects />} />
        <Route path="/Professor/Submission" element={<SubEnseignant />} />
        <Route path="/Professor/Projects" element={<ProfessorProjects />} />
        <Route path="/Company" element={<Company/>}/>
        <Route path="/Company/Submission" element={<SubEntreprise />} />
        <Route path="/Company/Projects" element={<CompanyProjects />} />
        <Route path="/Student" element={<Student/>}/>
        <Route path="/Student/Profile" element={<Profile/>}/>
        <Route path="/Student/Teams/Profile" element={<Profile/>}/>
        <Route path="/Student/Projects/Profile" element={<Profile/>}/>
        <Route path="/Student/Teams" element={<StudentTeams/>}/>



      
      </Routes>
    </Router>
  );
}

export default App;