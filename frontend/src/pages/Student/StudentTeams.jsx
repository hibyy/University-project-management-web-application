import './Teams.css';
import Header from '/Users/mac/Gestion_Projets/frontend/src/components/Header';
import SidebarByUser from '/Users/mac/Gestion_Projets/frontend/src/components/SidebarByUser';
import { useEffect, useState } from 'react';
import Search from '/Users/mac/Gestion_Projets/frontend/src/components/Search';
import TeamCard from '/Users/mac/Gestion_Projets/frontend/src/pages/Student/Teams';
import axios from 'axios';

export default function StudentTeams() {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState('student');
  const [userTeamId, setUserTeamId] = useState(null);
  const [userTeamStatus, setUserTeamStatus] = useState('Incomplete');
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        const equipeId = localStorage.getItem("equipeId");
        const isTeamLeader = localStorage.getItem("chefEquipe") === 'true';
        const teamStatus = localStorage.getItem("teamStatus");
        
        if (storedUser) {
          setUser(storedUser);
          
          if (equipeId) {
            setUserRole(isTeamLeader ? 'leader' : 'member');
            setUserTeamId(parseInt(equipeId));
            setUserTeamStatus(teamStatus || 'Incomplete');
          }
          
          // In a real app, you would fetch teams data from API here
          await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call
        }
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  const getStaticTeams = () => {
    const baseTeams = [];
    const currentUserId = user?.id || 1;
    
    // Current user's team if they're in one
    if (userRole !== 'student') {
      baseTeams.push({
        id: userTeamId,
        name: "My Team",
        status: userTeamStatus,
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
            name: "Alex Johnson",
            role: "Backend Developer",
            avatarUrl: "https://ui-avatars.com/api/?name=Alex+J"
          },
          {
            id: 3,
            name: "Sam Wilson",
            role: "UI Designer",
            avatarUrl: "https://ui-avatars.com/api/?name=Sam+W"
          }
        ]
      });
    }
    
    // Other available teams (only shown to students without a team)
    if (userRole === 'student') {
      baseTeams.push(
        {
          id: 101,
          name: "Team Beta",
          status: "Complete",
          skills: ["React", "Figma"],
          members: [
            {
              id: 4,
              name: "Taylor Swift",
              role: "Team Leader",
              avatarUrl: "https://ui-avatars.com/api/?name=Taylor+S"
            },
            {
              id: 5,
              name: "Jamie Lee",
              role: "Frontend Developer",
              avatarUrl: "https://ui-avatars.com/api/?name=Jamie+L"
            }
          ]
        },
        {
          id: 102,
          name: "Team Gamma",
          status: "Incomplete",
          skills: ["Node.js", "SQL", "Prisma"],
          members: [
            {
              id: 6,
              name: "Chris Evans",
              role: "Team Leader",
              avatarUrl: "https://ui-avatars.com/api/?name=Chris+E"
            },
            {
              id: 7,
              name: "Patricia Clark",
              role: "Backend Developer",
              avatarUrl: "https://ui-avatars.com/api/?name=Patricia+C"
            }
          ]
        }
      );
    }
    
    return baseTeams;
  };

  const teams = getStaticTeams();

  if (loading) {
    return <div className="loading-container">Loading teams...</div>;
  }
  const handleTeamStatusUpdate = async (teamId, newStatus) => {
    try {
      const response = await axios.put(`/api/equipes/${teamId}`, {
        status: newStatus,
        // Keep existing skills (we'll handle skills separately)
        skillsRequired: teams.find(t => t.id === teamId)?.skills || []
      }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      // Update local state if successful
      if (response.data.team) {
        setUserTeamStatus(response.data.team.status);
        localStorage.setItem("teamStatus", response.data.team.status);
        
        // Show any warnings from the server
        if (response.data.warning) {
          console.warn(response.data.warning);
          // You might want to show this to the user with a toast notification
        }
      }
    } catch (error) {
      console.error("Error updating team status:", error);
      // Handle error (show notification to user)
    }
  };

  const handleTeamSkillsUpdate = async (teamId, newSkills) => {
    try {
      const response = await axios.put(`/api/equipes/${teamId}`, {
        status: userTeamStatus, // Keep existing status
        skillsRequired: newSkills
      }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.data.team) {
        // Update local state if needed
        // Note: In a real app, you might want to refresh the teams data
      }
    } catch (error) {
      console.error("Error updating team skills:", error);
    }
  };

  const handleJoinRequest = async (teamId) => {
    try {
      const response = await axios.post('/api/invitations/send', {
        equipeId: teamId
      }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.data.message) {
        alert(response.data.message);
        // You might want to use a toast notification instead of alert
      }
    } catch (error) {
      console.error("Error sending join request:", error);
      alert(error.response?.data?.message || "Failed to send join request");
    }
  };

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
              isCurrentUserTeam={userTeamId === team.id}
              teamId={team.id}
              isUserTeamLeader={userRole === 'leader' && userTeamId === team.id}
              onStatusUpdate={handleTeamStatusUpdate}
              onSkillsUpdate={handleTeamSkillsUpdate}
              onJoinRequest={handleJoinRequest}
            />
            ))}
            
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
