import React, { useState } from "react";
import "./Teams.css";

const TeamCard = ({ 
  userRole = "student", 
  status = "Incomplete", 
  isCurrentUserTeam = false,
  teamId,
  isUserTeamLeader = false,
  onStatusUpdate,
  onSkillsUpdate,
  onJoinRequest
}) => {
  // Team data
  const teamLeader = {
    id: 1,
    name: "★ HAMMADOUCHE Manar",
    role: "Team Leader",
    avatarUrl: "https://ui-avatars.com/api/?name=HAMMADOUCHE+M&background=4e73df"
  };

  const [members] = useState([
    {
      id: 2,
      name: "HOUARI Sara",
      role: "Backend Developer",
      avatarUrl: "https://ui-avatars.com/api/?name=HOUARI+S&background=1cc88a"
    },
    {
      id: 3,
      name: "Imene",
      role: "UI Designer",
      avatarUrl: "https://ui-avatars.com/api/?name=Imene+M&background=f6c23e"
    }
  ]);

  // Status options
  const statusOptions = [
    { value: "COMPLET", label: "Complete", color: "#E6F0E8", textColor: "#365D3D" },
    { value: "INCOMPLET", label: "Incomplete", color: "#FEE2E2", textColor: "#B91C1C" }
  ];
  const [selectedStatus, setSelectedStatus] = useState(
    statusOptions.find(opt => opt.value === status)?.value || "INCOMPLET"
  );
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  const handleStatusChange = async (newStatus) => {
    setSelectedStatus(newStatus);
    if (onStatusUpdate) {
      await onStatusUpdate(teamId, newStatus);
    }
  };

  

  // Skills options
  const initialSkillsOptions = [
    { value: "React", color: "#A7F3D0", textColor: "#065F46" },
    { value: "Node.js", color: "#BFDBFE", textColor: "#1E40AF" },
    { value: "Figma", color: "#FBCFE8", textColor: "#9D174D" },
    { value: "Prisma", color: "#DDD6FE", textColor: "#5B21B6" },
    { value: "SQL", color: "#FDE68A", textColor: "#92400E" }
  ];
  const [skillsOptions, setSkillsOptions] = useState(initialSkillsOptions);
  const [selectedSkills, setSelectedSkills] = useState(["React", "Node.js"]);
  const [showSkillsDropdown, setShowSkillsDropdown] = useState(false);
  const [newSkillInput, setNewSkillInput] = useState("");

  // Generate random color for new skills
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
    }
  };


  const handleJoinClick = () => {
    if (onJoinRequest) {
      onJoinRequest(teamId);
    }
  };

  

  // Determine if current user is in the team (leader or member)
  const isCurrentUserInTeam = isCurrentUserTeam || ["leader", "member"].includes(userRole);
  const showJoinButton = userRole === "student" && !isCurrentUserTeam;
  const isCompactCard = !showJoinButton;


  return (
    <div className={`team-card-wrapper ${selectedStatus === "Complete" ? "complete" : ""}`}>
      <div className={`team-info-card ${isCompactCard ? "compact" : ""}`}>
        <div className="card-header">
          <h3>
            {isCurrentUserTeam ? `My Team: ${teamId}` : `Team: ${teamId}`}
          </h3>
          
          {/* Show actions only for team leader */}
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
          {userRole === "leader" ? (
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
                  {selectedStatus}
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
                      {option.value}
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
              {selectedStatus}
            </span>
          )}
        </div>

        {/* Skills Section */}
        <div className="property-section">
          <div className="property-label">Skills Required</div>
          {userRole === "leader" ? (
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
              {selectedSkills.map(skill => {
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
              })}
            </div>
          )}
        </div>

        {/* Team Members */}
        <div className="property-section">
          <div className="property-label">Team Members</div>
          <div className="team-avatars">
            <a
              href={`/profile/${teamLeader.id}`}
              className="avatar-link leader"
              title={`${teamLeader.name} (${teamLeader.role})`}
            >
              <span className="avatar avatar-gold">
                <img src={teamLeader.avatarUrl} alt={teamLeader.name} />
              </span>
            </a>

            {members.map((member) => (
              <a
                key={member.id}
                href={`/profile/${member.id}`}
                className="avatar-link"
                title={`${member.name} (${member.role})`}
              >
                <span className="avatar">
                  <img src={member.avatarUrl} alt={member.name} />
                </span>
              </a>
            ))}

            {/* Show current user badge if they're a member */}
            {isCurrentUserInTeam && (
              <div className="avatar-link current-user">
                <span className="avatar" title="You">
                  <div className="user-badge">You</div>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Join Button - only for students not in team */}
      {showJoinButton && (
        <div className="Join-new-team">
          <button className="Join-new-btn"
          onClick={handleJoinClick}>
            <span className="plus-icon">＋</span> Request to Join
          </button>
        </div>
      )}

      {/* Member message - shown for regular members */}
      {userRole === "member" && (
        <div className="member-message">
          You are a member of this team
        </div>
      )}
    </div>
  );
};

export default TeamCard;
