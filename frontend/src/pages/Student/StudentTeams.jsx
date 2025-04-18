import './Teams.css';
import Header from '/Users/mac/Gestion_Projets/frontend/src/components/Header';
import SidebarByUser from '/Users/mac/Gestion_Projets/frontend/src/components/SidebarByUser';
import { useEffect, useState } from 'react';
import Search from '/Users/mac/Gestion_Projets/frontend/src/components/Search';
import TeamCard from '/Users/mac/Gestion_Projets/frontend/src/pages/Student/Teams';

export default function StudentTeams() {
  const [user, setUser] = useState(null);
  const [testMode, setTestMode] = useState(false); // Add this state for testing
  const [testRole, setTestRole] = useState('student'); // Add this state for testing
  
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    // For testing purposes, let's mock a user if none exists
    setUser(storedUser || { 
      nom: "Test", 
      prenom: "User",
      role: "student" // Default role
    });
  }, []);

  // Modified teams array to include all roles for testing
  const teams = Array(8).fill().map((_, i) => ({
    id: i + 1,
    isTeamLeader: i === 0, // First card is leader
    isMember: i === 1, // Second card is member
    status: i % 2 === 0 ? 'Complete' : 'Incomplete'
  }));

  // Function to determine user role for each card
  const getUserRole = (team) => {
    if (testMode) return testRole; // Use test role in test mode
    if (team.isTeamLeader) return 'leader';
    if (team.isMember) return 'member';
    return 'student';
  };

  return (
    <div className="admincontainer">
      <SidebarByUser role="etudiant"/>
      <div className="adminwrapper">
        <div className="adwrapper">
          <Header page="Teams" userrole="Student" username={user?.nom + " " + user?.prenom}/>
          
          {/* Add test controls - remove in production */}
          <div style={{ padding: '10px', background: '#f5f5f5', marginBottom: '20px' }}>
            <h4>Testing Controls</h4>
            <label>
              <input 
                type="checkbox" 
                checked={testMode} 
                onChange={(e) => setTestMode(e.target.checked)} 
              />
              Enable Test Mode
            </label>
            
            {testMode && (
              <div style={{ marginTop: '10px' }}>
                <label>Test Role: </label>
                <select 
                  value={testRole} 
                  onChange={(e) => setTestRole(e.target.value)}
                  style={{ padding: '5px' }}
                >
                  <option value="leader">Team Leader</option>
                  <option value="member">Member</option>
                  <option value="student">Student</option>
                </select>
              </div>
            )}
          </div>
          
          <Search page="Teams"/>
          <div className="teams-grid">
            {teams.map(team => (
              <TeamCard 
                key={team.id} 
                userRole={getUserRole(team)} // Changed to userRole
                status={team.status}
              />
            ))}
          </div>
        </div>
      </div> 
    </div>
  );
}