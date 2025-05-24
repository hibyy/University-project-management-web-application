
import './App.css';
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Pagelogin from './pages/Pagelogin';
import Homepage from './pages/Homepage';
import Admin from './pages/Admin/Admin';
import AdminProjects from './pages/Admin/AdminProjects';  
import AdminAccounts from './pages/Admin/AdminAccounts';
import SubEnseignant from './pages/Professor/SubmissionEnseignant';
import Professor from './pages/Professor/Professor';
import ProfessorProjects from './pages/Professor/ProfesorProjects';
import TrackingProfessor from './pages/Professor/TrackingProfessor';
import TeamTracking from './pages/Professor/TeamTracking';
import SubEntreprise from './pages/Company/SubEntreprise';
import Company from './pages/Company/Company';
import CompanyProjects from './pages/Company/CompanyProjects';
import Student from './pages/Student/Student';
import Profile from './pages/Student/Profile';
import StudentTeams from './pages/Student/StudentTeams';
import StudentsProjects from './pages/Student/StudentsProjects';
import StudentTracking from './pages/Student/StudentTracking';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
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
        <Route path="/Professor/Tracking" element={<TrackingProfessor />} />
        <Route path="/Professor/Tracking/:id/:section" element={<TeamTracking />} />
        <Route path="/Professor/Tracking/:id" element={<TeamTracking/>} />
        <Route path="/Company" element={<Company/>}/>
        <Route path="/Company/Submission" element={<SubEntreprise />} />
        <Route path="/Company/Projects" element={<CompanyProjects />} />
        <Route path="/Student" element={<Student/>}/>
        <Route path="/Student/Projects" element={<StudentsProjects/>}/>
        <Route path="/Student/Profile" element={<Profile/>}/>
        <Route path="/Student/Teams/Profile" element={<Profile/>}/>
        <Route path="/Student/Projects/Profile" element={<Profile/>}/>
        <Route path="/Student/Teams" element={<StudentTeams/>}/>
        <Route path="/Student/Tracking" element={<StudentTracking/>}/>
        <Route path="/Student/Tracking/:section" element={<StudentTracking />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />




      
      </Routes>
    </Router>
  );
}

export default App;