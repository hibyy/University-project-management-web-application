import React, { useState } from "react";
import "./Teams.css";

const TeamCard = ({ 
  teamName = "Team",
  userRole = "student", 
  status = "Incomplete", 
  skills = [],
  members = [], // This should come from backend with proper structure
  currentUserId,
  isCurrentUserTeam = false,
  teamId,
  isUserTeamLeader = false,
  onStatusUpdate,
  onSkillsUpdate,
  onJoinRequest
}) => {
  // Status options
  const statusOptions = [
    { value: "COMPLET", label: "Complete", color: "#E6F0E8", textColor: "#365D3D" },
    { value: "INCOMPLET", label: "Incomplete", color: "#FEE2E2", textColor: "#B91C1C" }
  ];
  const [selectedStatus, setSelectedStatus] = useState(
    statusOptions.find(opt => opt.value === status)?.value || "INCOMPLET"
  );
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  // Skills options
  const initialSkillsOptions = [
    { value: "React", color: "#A7F3D0", textColor: "#065F46" },
    { value: "Node.js", color: "#BFDBFE", textColor: "#1E40AF" },
    { value: "Figma", color: "#FBCFE8", textColor: "#9D174D" },
    { value: "Prisma", color: "#DDD6FE", textColor: "#5B21B6" },
    { value: "SQL", color: "#FDE68A", textColor: "#92400E" }
  ];
  const [skillsOptions, setSkillsOptions] = useState(initialSkillsOptions);
  const [selectedSkills, setSelectedSkills] = useState(skills);
  const [showSkillsDropdown, setShowSkillsDropdown] = useState(false);
  const [newSkillInput, setNewSkillInput] = useState("");

  // Process team members data
  const processMembers = () => {
    // Make sure we have members data
    if (!members || members.length === 0) return [];
  
    // 1. Find the team leader (using chefEquipe flag)
    const leader = members.find(member => member.chefEquipe === true);
  
    // 2. Find the current user
    const currentUser = members.find(member => member.id === currentUserId);
  
    // 3. Get other members (excluding leader and current user if they exist)
    const otherMembers = members.filter(member => {
      return (!leader || member.id !== leader.id) && 
             (!currentUser || member.id !== currentUser.id);
    });
  
    // Build the display array
    const displayArray = [];
  
    // Add leader first (if exists)
    if (leader) {
      displayArray.push({
        ...leader,
        displayName: leader.id === currentUserId ? "Me" : leader.name,
        isLeader: true,
        isCurrentUser: leader.id === currentUserId
      });
    }
  
    // Add current user (if not already added as leader)
    if (currentUser && (!leader || currentUser.id !== leader.id)) {
      displayArray.push({
        ...currentUser,
        displayName: "Me",
        isLeader: false,
        isCurrentUser: true
      });
    }
  
    // Add other members
    otherMembers.forEach(member => {
      displayArray.push({
        ...member,
        displayName: member.name,
        isLeader: false,
        isCurrentUser: false
      });
    });
  
    return displayArray;
  };
  const processedMembers = processMembers();

  // Helper functions
  const getRandomColor = (userId) => {
    const colors = [
      '#FF5733', '#33FF57', '#3357FF', '#F333FF', '#FF33A8',
      '#33FFF5', '#FF8C33', '#8C33FF', '#33FF8C', '#FF3385'
    ];
    return colors[userId.toString().split('').reduce((a,b) => a + parseInt(b), 0) % colors.length];
  };

  const getInitials = (name) => {
    if (!name) return '?';
    const parts = name.split(' ');
    return parts.map(part => part[0]?.toUpperCase() || '').join('').substring(0, 2);
  };

  const generateRandomColor = () => {
    const colors = [
      { bg: "#FECACA", text: "#B91C1C" },
      { bg: "#FED7AA", text: "#9A3412" },
      { bg: "#FEF08A", text: "#854D0E" },
      { bg: "#BBF7D0", text: "#166534" },
      { bg: "#BFDBFE", text: "#1E40AF" }
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  // Handlers
  const handleStatusChange = async (newStatus) => {
    setSelectedStatus(newStatus);
    if (onStatusUpdate) {
      await onStatusUpdate(teamId, newStatus);
    }
  };

  const toggleSkill = (skill) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const removeSkill = (skill, e) => {
    e.stopPropagation();
    setSelectedSkills(selectedSkills.filter(s => s !== skill));
  };

  const addNewSkill = () => {
    if (newSkillInput.trim() && !skillsOptions.some(s => s.value === newSkillInput)) {
      const { bg: color, text: textColor } = generateRandomColor();
      const newSkill = {
        value: newSkillInput,
        color,
        textColor
      };
      setSkillsOptions([...skillsOptions, newSkill]);
      setSelectedSkills([...selectedSkills, newSkillInput]);
      setNewSkillInput("");
      
      if (onSkillsUpdate) {
        onSkillsUpdate(teamId, [...selectedSkills, newSkillInput]);
      }
    }
  };

  const handleJoinClick = () => {
    if (onJoinRequest) {
      onJoinRequest(teamId);
    }
  };

  // Determine if we should show the join button
  const showJoinButton = userRole === "student" && !isCurrentUserTeam;
  const isCompactCard = !showJoinButton;

  return (
    <div className={`team-card-wrapper ${selectedStatus === "COMPLET" ? "complete" : ""}`}>
      <div className={`team-info-card ${isCompactCard ? "compact" : ""}`}>
        <div className="card-header">
          <h3>
            {isCurrentUserTeam ? `My Team: ${teamName}` : `Team: ${teamName}`}
          </h3>
          
          {isUserTeamLeader && (
            <div className="card-actions">
              <button className="icon-btn editer-btn" title="Edit" />
              <button className="icon-btn dots-btn" title="More options" />
            </div>
          )}
        </div>

        {/* Status Section */}
        <div className="property-section">
          <div className="property-label">Status</div>
          {isUserTeamLeader ? (
            <div className="dropdown-container">
              <div 
                className="status-display clickable-field"
                onClick={() => setShowStatusDropdown(!showStatusDropdown)}
              >
                <span 
                  className="status-option selected"
                  style={{
                    backgroundColor: statusOptions.find(o => o.value === selectedStatus)?.color || "#F3F4F6",
                    color: statusOptions.find(o => o.value === selectedStatus)?.textColor || "#4B5563",
                  }}
                >
                  {statusOptions.find(o => o.value === selectedStatus)?.label}
                </span>
              </div>
              
              {showStatusDropdown && (
                <div className="dropdown-menu">
                  {statusOptions.map(option => (
                    <div
                      key={option.value}
                      className="dropdown-item"
                      style={{
                        backgroundColor: option.color,
                        color: option.textColor,
                      }}
                      onClick={() => {
                        handleStatusChange(option.value);
                        setShowStatusDropdown(false);
                      }}
                    >
                      {option.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <span 
              className="status-option"
              style={{
                backgroundColor: statusOptions.find(o => o.value === selectedStatus)?.color || "#F3F4F6",
                color: statusOptions.find(o => o.value === selectedStatus)?.textColor || "#4B5563",
              }}
            >
              {statusOptions.find(o => o.value === selectedStatus)?.label}
            </span>
          )}
        </div>

        {/* Skills Section */}
        <div className="property-section">
          <div className="property-label">Skills Required</div>
          {isUserTeamLeader ? (
            <div className="dropdown-container">
              <div 
                className="skills-display clickable-field"
                onClick={() => setShowSkillsDropdown(!showSkillsDropdown)}
              >
                {selectedSkills.length > 0 ? (
                  <div className="selected-skills">
                    {selectedSkills.map(skill => {
                      const skillData = skillsOptions.find(s => s.value === skill);
                      return (
                        <div
                          key={skill}
                          className="skill-option selected"
                          style={{
                            backgroundColor: skillData?.color || "#F3F4F6",
                            color: skillData?.textColor || "#4B5563",
                          }}
                        >
                          {skill}
                          <span 
                            className="remove-skill"
                            onClick={(e) => removeSkill(skill, e)}
                          >
                            ×
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="placeholder">Select skills...</div>
                )}
              </div>
              
              {showSkillsDropdown && (
                <div className="dropdown-menu skills-dropdown">
                  <div className="skill-search">
                    <input
                      type="text"
                      value={newSkillInput}
                      onChange={(e) => setNewSkillInput(e.target.value)}
                      placeholder="Add new skill..."
                      onKeyDown={(e) => e.key === 'Enter' && addNewSkill()}
                    />
                    <button onClick={addNewSkill}>+</button>
                  </div>
                  <div className="skills-list">
                    {skillsOptions.map(skill => (
                      <div
                        key={skill.value}
                        className={`dropdown-item ${selectedSkills.includes(skill.value) ? "selected" : ""}`}
                        style={{
                          backgroundColor: skill.color,
                          color: skill.textColor,
                        }}
                        onClick={() => toggleSkill(skill.value)}
                      >
                        {skill.value}
                        {selectedSkills.includes(skill.value) && <span> ✓</span>}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="selected-skills">
              {selectedSkills.length > 0 ? (
                selectedSkills.map(skill => {
                  const skillData = skillsOptions.find(s => s.value === skill);
                  return (
                    <div
                      key={skill}
                      className="skill-option"
                      style={{
                        backgroundColor: skillData?.color || "#F3F4F6",
                        color: skillData?.textColor || "#4B5563",
                      }}
                    >
                      {skill}
                    </div>
                  );
                })
              ) : (
                <div className="no-skills">No skills specified</div>
              )}
            </div>
          )}
        </div>

        {/* Team Members Section */}
        <div className="property-section">
          <div className="property-label">Team Members</div>
          <div className="team-avatars">
            {processedMembers.length > 0 ? (
              processedMembers.map((member) => (
                <a
                  key={member.id}
                  href={`/profile/${member.id}`}
                  className={`avatar-link ${member.isLeader ? 'leader' : ''} ${member.isCurrentUser ? 'current-user' : ''}`}
                  title={`${member.name}${member.isCurrentUser ? '' : ` (${member.role})`}`}
                >
                  <span className={`avatar ${member.isLeader ? 'avatar-gold' : ''}`}>
                    {member.avatarUrl ? (
                      <img src={member.avatarUrl} alt={member.name} />
                    ) : (
                      <div 
                        className="avatar-initials" 
                        style={{ 
                          backgroundColor: member.isCurrentUser ? '#ff6600' : getRandomColor(member.id),
                          color: '#fff'
                        }}
                      >
                        {getInitials(member.name)}
                      </div>
                    )}
                    {member.isLeader && <span className="leader-star">★</span>}
                    {member.isCurrentUser && <span className="user-badge">Me</span>}
                  </span>
                </a>
              ))
            ) : (
              <div className="placeholder">No members yet</div>
            )}
          </div>
        </div>
      </div>

      {/* Join Button - only for students not in team */}
      {showJoinButton && (
        <div className="Join-new-team">
          <button className="Join-new-btn" onClick={handleJoinClick}>
            <span className="plus-icon">＋</span> Request to Join
          </button>
        </div>
      )}

      {/* Member message */}
      {userRole === "member" && !isUserTeamLeader && (
        <div className="member-message">
          You are a member of this team
        </div>
      )}
    </div>
  );
};

export default TeamCard;