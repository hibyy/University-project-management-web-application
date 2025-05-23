import "./App.css";
import React from "react";
import Chat from "./components/Chat/Chat";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Imports des deux versions (garder les deux syntaxes pour éviter toute perte)
import Pagelogin from "./pages/Pagelogin";
import Homepage from "./pages/Homepage";
import Admin from "./pages/Admin/Admin";
import AdminProjects from "./pages/Admin/AdminProjects";
import AdminAccounts from "./pages/Admin/AdminAccounts";
import SubEnseignant from "./pages/Professor/SubmissionEnseignant";
import Professor from "./pages/Professor/Professor";
import ProfessorProjects from "./pages/Professor/ProfesorProjects";
import TrackingProfessor from "./pages/Professor/TrackingProfessor";
import TeamTracking from "./pages/Professor/TeamTracking";
import SubEntreprise from "./pages/Company/SubEntreprise";
import Company from "./pages/Company/Company";
import CompanyProjects from "./pages/Company/CompanyProjects";
import Student from "./pages/Student/Student";
import Profile from "./pages/Student/Profile";
import StudentTeams from "./pages/Student/StudentTeams";
import StudentsProjects from "./pages/Student/StudentsProjects";

// Ajout des imports supplémentaires de la branche 7b4dce0
import StudentTracking from "./pages/Student/StudentTracking";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Pagelogin />} />
        <Route path="/Admin" element={<Admin />} />
        <Route path="/Admin/Accounts" element={<AdminAccounts />} />
        <Route path="/Professor" element={<Professor />} />
        <Route path="/Admin/Projects" element={<AdminProjects />} />
        <Route path="/Professor/Submission" element={<SubEnseignant />} />
        <Route path="/Professor/Projects" element={<ProfessorProjects />} />
        <Route path="/Professor/Tracking" element={<TrackingProfessor />} />
        <Route
          path="/Professor/Tracking/:id/:section"
          element={<TeamTracking />}
        />
        <Route path="/Professor/Tracking/:id" element={<TeamTracking />} />
        <Route path="/Company" element={<Company />} />
        <Route path="/Company/Submission" element={<SubEntreprise />} />
        <Route path="/Company/Projects" element={<CompanyProjects />} />
        <Route path="/Student" element={<Student />} />
        <Route path="/Student/Projects" element={<StudentsProjects />} />
        <Route path="/Student/Profile" element={<Profile />} />
        <Route path="/Student/Teams/Profile" element={<Profile />} />
        <Route path="/Student/Projects/Profile" element={<Profile />} />
        <Route path="/Student/Teams" element={<StudentTeams />} />
        <Route path="/chat" element={<Chat />} />
        {/* Ajout des routes supplémentaires de la branche 7b4dce0 */}
        <Route path="/Student/Tracking" element={<StudentTracking />} />
        <Route
          path="/Student/Tracking/:section"
          element={<StudentTracking />}
        />
      </Routes>
    </Router>
  );
}

export default App;
