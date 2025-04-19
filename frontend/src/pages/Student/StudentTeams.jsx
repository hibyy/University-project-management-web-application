import './Teams.css';
import Header from '/Users/mac/Gestion_Projets/frontend/src/components/Header';
import SidebarByUser from '/Users/mac/Gestion_Projets/frontend/src/components/SidebarByUser';
import { useEffect, useState } from 'react';
import Search from '/Users/mac/Gestion_Projets/frontend/src/components/Search';
import TeamCard from '/Users/mac/Gestion_Projets/frontend/src/pages/Student/Teams';

export default function StudentTeams() {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState('student'); // 'leader', 'member', or 'student'
  
  useEffect(() => {
    // Get user data from localStorage
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const equipeId = localStorage.getItem("equipeId");
    const isTeamLeader = localStorage.getItem("chefEquipe") === 'true';
    
    if (storedUser) {
      setUser(storedUser);
      
      // Determine user role
      if (equipeId) {
        setUserRole(isTeamLeader ? 'leader' : 'member');
      } else {
        setUserRole('student');
      }
    }
  }, []);

  // Static team data based on user role
  const getStaticTeams = () => {
    const baseTeams = [];
    const currentUserId = user?.id || 1;
    
    // Current user's team if they're in one
    if (userRole !== 'student') {
      baseTeams.push({
        id: 1,
        name: "My Team",
        status: "Incomplete",
        skills: ["React", "Node.js", "UI Design"],
        members: [
          {
            id: currentUserId,
            name: `${user?.nom || 'You'} ${user?.prenom || ''}`,
            role: userRole === 'leader' ? 'Team Leader' : 'Member',
            avatarUrl: user?.profileImageUrl || `https://ui-avatars.com/api/?name=${user?.nom}+${user?.prenom}`
          },
          {
            id: 2,
            name: "Team Member 1",
            role: "Developer",
            avatarUrl: "https://ui-avatars.com/api/?name=Member+1"
          },
          {
            id: 3,
            name: "Team Member 2",
            role: "Designer",
            avatarUrl: "https://ui-avatars.com/api/?name=Member+2"
          }
        ]
      });
    }
    
    // Other available teams (only shown to students without a team)
    if (userRole === 'student') {
      for (let i = 1; i <= 3; i++) {
        baseTeams.push({
          id: i + 1,
          name: `Team ${i + 1}`,
          status: i % 2 === 0 ? "Complete" : "Incomplete",
          skills: ["React", "Node.js", "Figma"].slice(0, i + 1),
          members: [
            {
              id: i * 10 + 1,
              name: `Team Leader ${i + 1}`,
              role: "Team Leader",
              avatarUrl: `https://ui-avatars.com/api/?name=Leader+${i + 1}`
            },
            {
              id: i * 10 + 2,
              name: `Member ${i + 1}`,
              role: "Developer",
              avatarUrl: `https://ui-avatars.com/api/?name=Member+${i + 1}`
            }
          ]
        });
      }
    }
    
    return baseTeams;
  };

  const teams = getStaticTeams();

  return (
    <div className="admincontainer">
      <SidebarByUser role="etudiant" />
      <div className="adminwrapper">
        <div className="adwrapper">
          <Header 
            page="Teams" 
            userrole="Student" 
            username={user ? `${user.nom} ${user.prenom}` : ''}
          />
          
          <Search page="Teams" />
          
          
          <div className="teams-grid">
            {teams.map(team => (
              <TeamCard
                key={team.id}
                userRole={userRole}
                status={team.status}
                skills={team.skills}
                members={team.members}
                isCurrentUserTeam={team.id === 1} // First team is always current user's if they're in one
              />
            ))}
            
            {/* Empty state for students without teams */}
            {userRole === 'student' && teams.length === 0 && (
              <div className="no-teams-message">
                <p>No teams available to join at this time.</p>
                <button className="create-team-btn">
                  ＋ Create Team
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}