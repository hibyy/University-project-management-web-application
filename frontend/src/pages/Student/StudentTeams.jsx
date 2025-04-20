import './Teams.css';
import Header from '/Users/mac/Gestion_Projets/frontend/src/components/Header';
import SidebarByUser from '/Users/mac/Gestion_Projets/frontend/src/components/SidebarByUser';
import { useEffect, useState } from 'react';
import Search from '/Users/mac/Gestion_Projets/frontend/src/components/Search';
import TeamCard from '/Users/mac/Gestion_Projets/frontend/src/pages/Student/Teams';
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  withCredentials: true,
});

export default function StudentTeams() {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState('student');
  const [userTeamId, setUserTeamId] = useState(null);
  const [userTeamStatus, setUserTeamStatus] = useState('Incomplete');
  const [teams, setTeams] = useState([]);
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
            
            // Fetch the actual team data
            const teamResponse = await api.get(`/equipes/${equipeId}`, {
              headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
              }
            });
            
            
            const teamData = teamResponse.data;
            
            // Format the team data for the TeamCard component
            // Dans votre fetchData, remplacez cette partie :
const formattedTeam = {
  id: teamData.id,
  name: teamData.nom || `Team ${teamData.id}`,
  status: teamData.status || 'Incomplete',
  skills: teamData.skillsRequired || [],
  members: teamData.membres?.map(member => ({
    id: member.id,
    nom: member.nom,  // Gardez le nom séparé
    prenom: member.prenom,
    chefEquipe: member.chefEquipe,  // Conservez le champ original
    email: member.email,
    skills: member.skills,
    profileImageUrl: member.profileImageUrl,
    name: `${member.nom} ${member.prenom}`,
    role: member.chefEquipe ? 'Team Leader' : 'Member',
    avatarUrl: member.profileImageUrl || 
      `https://ui-avatars.com/api/?name=${member.nom}+${member.prenom}`
  })) || []
};
            
            setTeams([formattedTeam]);
          } else {
            // If user doesn't have a team, fetch available teams
            const availableTeamsResponse = await api.get('/equipes/available', {
              headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
              }
            });
            
            const availableTeams = availableTeamsResponse.data.map(team => ({
              id: team.id,
              name: team.nom || `Team ${team.id}`,
              status: team.status || 'Incomplete',
              skills: team.skillsRequired || [],
              members: team.membres?.map(member => ({
                id: member.id,
                name: `${member.nom} ${member.prenom}`,
                role: member.id === team.chefId ? 'Team Leader' : 'Member',
                avatarUrl: member.profileImageUrl || 
                  `https://ui-avatars.com/api/?name=${member.nom}+${member.prenom}`
              })) || []
            }));
            
            setTeams(availableTeams);
          }
        }
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  const handleTeamStatusUpdate = async (teamId, newStatus) => {
    try {
      const response = await api.put(`/equipes/${teamId}`, {
        status: newStatus,
        skillsRequired: teams.find(t => t.id === teamId)?.skills || []
      }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.data.team) {
        setUserTeamStatus(response.data.team.status);
        localStorage.setItem("teamStatus", response.data.team.status);
        
        // Update the team in state
        setTeams(teams.map(team => 
          team.id === teamId ? {...team, status: response.data.team.status} : team
        ));
      }
    } catch (error) {
      console.error("Error updating team status:", error);
    }
  };

  const handleTeamSkillsUpdate = async (teamId, newSkills) => {
    try {
      const response = await api.put(`/equipes/${teamId}`, {
        status: userTeamStatus,
        skillsRequired: newSkills
      }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.data.team) {
        // Update the team in state
        setTeams(teams.map(team => 
          team.id === teamId ? {...team, skillsRequired: response.data.team.skillsRequired} : team
        ));
      }
    } catch (error) {
      console.error("Error updating team skills:", error);
    }
  };

  const handleJoinRequest = async (teamId) => {
    try {
      const response = await api.post('/invitations/send', {
        equipeId: teamId
      }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.data.message) {
        alert(response.data.message);
      }
    } catch (error) {
      console.error("Error sending join request:", error);
      alert(error.response?.data?.message || "Failed to send join request");
    }
  };

  if (loading) {
    return <div className="loading-container">Loading teams...</div>;
  }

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
                teamName={team.name}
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