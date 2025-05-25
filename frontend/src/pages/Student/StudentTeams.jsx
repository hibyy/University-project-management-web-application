import './Teams.css';
import Header from '../../components/Header';
import SidebarByUser from '../../components/SidebarByUser';
import { useEffect, useState } from 'react';
import Search from '../../components/Search';
import TeamCard from '../../pages/Student/Teams';
import axios from 'axios';
import { TeamsEmptyIcon } from '../../icons/projectIcons';
import NewLeaderModal from '../../components/NewLeaderModal';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  withCredentials: true,
});

export default function StudentTeams() {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState('student');
  const [userTeamId, setUserTeamId] = useState(null);
  const [userTeamStatus, setUserTeamStatus] = useState('Incomplete');
  const [allTeams, setAllTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showLeaderModal, setShowLeaderModal] = useState(false);
  const [teamMembersForModal, setTeamMembersForModal] = useState([]);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        const equipeId = localStorage.getItem("equipeId");
        const isTeamLeader = localStorage.getItem("chefEquipe") === 'true';
        
        if (storedUser) {
          setUser(storedUser);
          
          // Fetch all teams with updated status
          const teamsResponse = await api.get('/teams', {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            params: {
              niveau: storedUser.niveau,
              specialite: storedUser.specialite !== 'none' ? storedUser.specialite : undefined
            }
          });
          
          const baseUrl = "http://localhost:3000";
          
          const formattedTeams = teamsResponse.data.teams.filter(team => team && team.id).map(team => ({
            id: team.id,
            name: team.nom || `Team ${team.id}`,
            status: team.status, // Keep raw status (COMPLET/INCOMPLET)
            skills: team.skillsRequired || [],
            members: [
              ...(team.chefEquipe ? [{
              id: team.chefEquipe.id,
              nom: team.chefEquipe.nom,
              prenom: team.chefEquipe.prenom,
              chefEquipe: true,
              email: team.chefEquipe.email,
              skills: team.chefEquipe.skills,
              profileImageUrl: team.chefEquipe.profileImageUrl,
              name: `${team.chefEquipe.nom} ${team.chefEquipe.prenom}`,
              role: 'Team Leader',
              avatarUrl: team.chefEquipe.profileImageUrl 
                ? baseUrl + team.chefEquipe.profileImageUrl 
                : `https://ui-avatars.com/api/?name=${team.chefEquipe.nom}+${team.chefEquipe.prenom}`
              }] : []),
              ...(team.membres?.map(member => ({
              id: member.id,
              nom: member.nom,
              prenom: member.prenom,
              chefEquipe: false,
              email: member.email,
              skills: member.skills,
              profileImageUrl: member.profileImageUrl,
              name: `${member.nom} ${member.prenom}`,
              role: 'Member',
              avatarUrl: member.profileImageUrl ? baseUrl + member.profileImageUrl : 
                `https://ui-avatars.com/api/?name=${member.nom}+${member.prenom}`
              })) || [])
            ]
            }));
          
            let sortedTeams = formattedTeams;

            if (equipeId) {
              const myTeamId = parseInt(equipeId);
              const myTeam = formattedTeams.find(team => team.id === myTeamId);
              const otherTeams = formattedTeams
                .filter(team => team && team.id !== myTeamId)
                .sort((a, b) => a.id - b.id);
      
              sortedTeams = [myTeam, ...otherTeams];
              
              // Update local storage with current status from backend
              if (myTeam) {
                localStorage.setItem("teamStatus", myTeam.status);
                setUserTeamStatus(myTeam.status === "COMPLET" ? "Complete" : "Incomplete");
              }
            } else {
              sortedTeams = formattedTeams.sort((a, b) => a.id - b.id);
            }
      
            setAllTeams(sortedTeams);
            
            // Set user's team info
            if (equipeId) {
              setUserRole(isTeamLeader ? 'leader' : 'member');
              setUserTeamId(parseInt(equipeId));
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

  
// In your StudentTeams component

const handleTeamCreated = (newTeam) => {
  // Format the new team data with current user as leader
  const formattedTeam = {
    id: newTeam.id,
    name: newTeam.nom || `Team ${newTeam.id}`,
    status: newTeam.status || "INCOMPLET",
    skills: newTeam.competencesRequises || [],
    members: [{
      id: user.id,
      nom: user.nom,
      prenom: user.prenom,
      chefEquipe: true,
      email: user.email,
      skills: user.skills || [],
      profileImageUrl: user.profileImageUrl,
      name: `${user.nom} ${user.prenom}`,
      role: 'Team Leader',
      avatarUrl: user.profileImageUrl 
        ? `http://localhost:3000${user.profileImageUrl}`
        : `https://ui-avatars.com/api/?name=${user.nom}+${user.prenom}`
    }]
  };

  // Update state
  setAllTeams(prevTeams => [formattedTeam, ...prevTeams]);
  setUserTeamId(newTeam.id);
  setUserRole('leader');
  
  // Update localStorage
  localStorage.setItem("equipeId", newTeam.id);
  localStorage.setItem("chefEquipe", "true");
  localStorage.setItem("teamStatus", newTeam.status || "INCOMPLET");
  
  // Update user in state and localStorage
  const updatedUser = {
    ...user,
    equipeId: newTeam.id,
    chefEquipe: true,
    equipe: formattedTeam
  };
  setUser(updatedUser);
  localStorage.setItem("user", JSON.stringify(updatedUser));
};


  const handleTeamStatusUpdate = async (teamId, newStatus) => {
    try {
      const response = await api.put(`/updateEquipe/${teamId}`, {
        status: newStatus,
        skillsRequired: allTeams.find(t => t.id === teamId)?.skills || []
      }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
  
      if (response.data.warning) {
        // Afficher un avertissement mais continuer
        alert(response.data.warning);
      }

      if (response.data.team) {
        setUserTeamStatus(response.data.team.status);
        localStorage.setItem("teamStatus", response.data.team.status);
        
        // Update the team in state
        setAllTeams(allTeams.map(team => 
          team.id === teamId ? {...team, status: response.data.team.status} : team
        ));
      }
    } catch (error) {
      console.error("Error updating team status:", error);
      alert(error.response?.data?.error || "Failed to update team status");
    }
  };

  const handleTeamSkillsUpdate = async (teamId, newSkills) => {
    try {
      console.log("Updating skills for team:", teamId, "with skills:", newSkills);
      
      const response = await api.put(`/updateEquipe/${teamId}`, {
        skillsRequired: newSkills,
        status: userTeamStatus // Keep current status
      }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
  
      if (response.data.team) {
        // Update both skills and status in case they changed
        setAllTeams(allTeams.map(team => 
          team.id === teamId ? {
            ...team,
            skillsRequired: response.data.team.skillsRequired,
            status: response.data.team.status
          } : team
        ));
        
        // Update local storage if it's the user's team
        if (teamId === parseInt(localStorage.getItem("equipeId"))) {
          localStorage.setItem("teamStatus", response.data.team.status);
          setUserTeamStatus(response.data.team.status);
        }
        
        return true; // Indicate success
      }
      return false;
    } catch (error) {
      console.error("Error updating team skills:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });
      
      alert(`Failed to update skills: ${error.response?.data?.error || error.message}`);
      return false;
    }
  };
  const handleJoinRequest = async (teamId) => {
    try {
      const response = await api.post('http://localhost:3000/api/invitations/send', {
        equipeId: teamId,
        // Add any additional required fields
        senderId: user?.id,
        status: "pending"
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
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.error || 
                          "Failed to send join request";
      alert(errorMessage);
    }
  };
  const handleDeleteTeam = async (teamId) => {
    if (!window.confirm("Are you sure you want to delete this team?")) return;
  
    try {
      // Call API to delete first
      const response = await api.delete(`/delete/${teamId}`, {
        headers: { 
          Authorization: `Bearer ${localStorage.getItem('token')}` 
        }
      });
  
      // Verify successful response
      if (!response.data.success) {
        throw new Error(response.data.error || "Deletion failed on server");
      }
  
      // Only update state after successful deletion
      setAllTeams(prev => prev.filter(t => t.id !== teamId));
  
      // Clean up user data if it was their team
      if (userTeamId === teamId) {
        localStorage.removeItem("equipeId");
        localStorage.removeItem("chefEquipe");
        localStorage.removeItem("teamStatus");
        setUserTeamId(null);
        setUserRole('student');
        
        // Refresh user data
        const userRes = await api.get('/user/profile');
        setUser(userRes.data.user);
        localStorage.setItem("user", JSON.stringify(userRes.data.user));
      }
  
      console.log("Team deleted successfully:", response.data.message);
      
    } catch (error) {
      console.error("Delete failed:", {
        message: error.message,
        response: error.response?.data,
        config: error.config
      });
      
      // Only show error if it wasn't a 404 (not found) which might mean already deleted
      if (!error.response || error.response.status !== 404) {
        alert(error.response?.data?.error || error.message || "Failed to delete team");
      }
      
      // Instead of trying to reload all teams, just revert the optimistic update
      // by triggering a refetch of all teams data
      try {
        const teamsResponse = await api.get('/teams', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        
        const baseUrl = "http://localhost:3000";
        const formattedTeams = teamsResponse.data.teams.filter(team => team && team.id).map(team => ({
          id: team.id,
          name: team.nom || `Team ${team.id}`,
          status: team.status,
          skills: team.skillsRequired || [],
          members: [
            ...(team.chefEquipe ? [{
              id: team.chefEquipe.id,
              nom: team.chefEquipe.nom,
              prenom: team.chefEquipe.prenom,
              chefEquipe: true,
              email: team.chefEquipe.email,
              skills: team.chefEquipe.skills,
              profileImageUrl: team.chefEquipe.profileImageUrl,
              name: `${team.chefEquipe.nom} ${team.chefEquipe.prenom}`,
              role: 'Team Leader',
              avatarUrl: team.chefEquipe.profileImageUrl 
                ? baseUrl + team.chefEquipe.profileImageUrl 
                : `https://ui-avatars.com/api/?name=${team.chefEquipe.nom}+${team.chefEquipe.prenom}`
            }] : []),
            ...(team.membres?.map(member => ({
              id: member.id,
              nom: member.nom,
              prenom: member.prenom,
              chefEquipe: false,
              email: member.email,
              skills: member.skills,
              profileImageUrl: member.profileImageUrl,
              name: `${member.nom} ${member.prenom}`,
              role: 'Member',
              avatarUrl: member.profileImageUrl ? baseUrl + member.profileImageUrl : 
                `https://ui-avatars.com/api/?name=${member.nom}+${member.prenom}`
            })) || [])
          ]
        }));
        
        setAllTeams(formattedTeams);
      } catch (fetchError) {
        console.error("Failed to reload teams:", fetchError);
      }
    }
  };

  const handleQuitTeam = async (teamId) => {
    try {
      const confirmLeave = window.confirm("Are you sure you want to leave this team?");
      if (!confirmLeave) return;

      let response;
      let newLeaderId = null;

      if (userRole === 'leader') {
        const team = allTeams.find(t => t.id === teamId);
        const otherMembers = team.members.filter(m => m.id !== user?.id && !m.chefEquipe);

        if (otherMembers.length > 0) {
          setTeamMembersForModal(otherMembers);
          setShowLeaderModal(true);
          return; // Wait for modal confirmation
        } else {
          response = await api.post('/leave', {}, {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
          });
        }
      } else {
        response = await api.post('/leave', {}, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
      }

      if (!response || response.status !== 200) {
        throw new Error(response?.data?.message || "Failed to leave team");
      }

      localStorage.removeItem("equipeId");
      localStorage.removeItem("chefEquipe");
      localStorage.removeItem("teamStatus");
      setUserTeamId(null);
      setUserRole('student');

      setAllTeams(prevTeams => {
        const updatedTeams = prevTeams.map(team => {
          if (team.id === teamId) {
            const updatedMembers = team.members.filter(member => member.id !== user?.id);
            return {
              ...team,
              members: updatedMembers
            };
          }
          return team;
        });
        return updatedTeams.filter(team => team.id !== teamId || team.members.length > 0);
      });

      const userRes = await api.get('/user/profile');
      setUser(userRes.data.user);
      localStorage.setItem("user", JSON.stringify(userRes.data.user));

      alert("You have successfully left the team.");
    } catch (error) {
      console.error("Error leaving team:", error);

      // Handle cases where error.response or error.response.status is undefined
      const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || "An unexpected error occurred.";

      if (error.response?.status && error.response.status !== 200) {
        alert(errorMessage);
      } else if (!error.response) {
        alert("An unexpected error occurred. Please try again later.");
      }
    }
  };

  const handleModalConfirm = async (selectedLeaderId) => {
    setShowLeaderModal(false);
    try {
      const response = await api.post('/leave', { newChefId: selectedLeaderId }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.status !== 200) {
        throw new Error(response.data?.message || "Failed to leave team");
      }

      localStorage.removeItem("equipeId");
      localStorage.removeItem("chefEquipe");
      localStorage.removeItem("teamStatus");
      setUserTeamId(null);
      setUserRole('student');

      setAllTeams(prevTeams => {
        const updatedTeams = prevTeams.map(team => {
          if (team.id === userTeamId) { // Use userTeamId instead of undefined teamId
            const updatedMembers = team.members.filter(member => member.id !== user?.id);
            return {
              ...team,
              members: updatedMembers.map(member => 
                member.id === selectedLeaderId 
                  ? { ...member, chefEquipe: true, role: 'Team Leader' } 
                  : member
              )
            };
          }
          return team;
        });
        return updatedTeams.filter(team => team.id !== userTeamId || team.members.length > 0);
      });

      const userRes = await api.get('/user/profile');
      setUser(userRes.data.user);
      localStorage.setItem("user", JSON.stringify(userRes.data.user));

      alert("You have successfully left the team.");
    } catch (error) {
      console.error("Error leaving team:", error);
      if (error.response?.status && error.response.status !== 200) {
        alert(error.response?.data?.message || "Failed to leave team");
      }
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
          
          <Search page="Teams" onTeamCreated={handleTeamCreated}/>
          {loading? (
                <div className="loadercontainer" >
                  <div className="loader">
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                  </div>
                </div>
              ) : <><div className="teams-grid">
             {allTeams.filter(Boolean).map(team => {
              const isCurrentUserTeam = userTeamId === team.id; // This removes any undefined/null values
              return (
                <TeamCard
                  key={team.id}
                  teamName={isCurrentUserTeam ? ` ${team.name}` : team.name}
                  userRole={userRole}
                  status={team.status}
                  skills={team.skills}
                  members={team.members}
                  currentUserId={user?.id}
                  isCurrentUserTeam={isCurrentUserTeam}
                  teamId={team.id}
                  isUserTeamLeader={userRole === 'leader' && isCurrentUserTeam}
                  onStatusUpdate={isCurrentUserTeam ? handleTeamStatusUpdate : null}
                  onSkillsUpdate={isCurrentUserTeam ? handleTeamSkillsUpdate : null}
                  onJoinRequest={!userTeamId ? handleJoinRequest : null}
                  onDeleteTeam={userRole === 'leader' && isCurrentUserTeam ? handleDeleteTeam : null}
                  onQuitTeam={isCurrentUserTeam ? handleQuitTeam : null}
                  
                />
              );
            })}
            
           
          </div> {!userTeamId && allTeams.filter(Boolean).length === 0 && (
  <div className="no-teams-content">
    <TeamsEmptyIcon />
    </div>
  )}</>}
        </div>
      </div>
      {showLeaderModal && (
      <NewLeaderModal
        teamMembers={teamMembersForModal}
        onClose={() => setShowLeaderModal(false)}
        onConfirm={handleModalConfirm}
      />
    )}
    </div>
  );
}
