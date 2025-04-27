import React from 'react';
import './ProjectTeam.css';
import { ArrowCercle } from '../icons/projectIcons';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const members = [
  { id: 1, name: 'Nom1 Prenom1', role: 'Frontend', avatarUrl: null },
  { id: 2, name: 'Nom2 Prenom2', role: 'Backend', avatarUrl: null },
  { id: 3, name: 'Nom3 Prenom3', role: 'Frontend', avatarUrl: null },
  { id: 4, name: 'Nom4 Prenom4', role: 'UI/UX', avatarUrl: null },
  { id: 5, name: 'Nom5 Prenom5', role: 'Backend', avatarUrl: null },
  { id: 6, name: 'Nom6 Prenom6', role: 'Backend', avatarUrl: null },
];
const supervisors = [
  { id: 1, name: 'Nom7 Prenom7', role: 'proposer', avatarUrl: null },
  { id: 2, name: 'Nom8 Prenom8', role: null , avatarUrl: null },
];

const roleColors = {
  Frontend: 'green',
  Backend: 'blue',
  'UI/UX': 'pink',
  proposer: 'orange',
};

// Generate a random color based on the user ID
const getRandomColor = (userId) => {
  const colors = [
    '#FF5733', '#33FF57', '#3357FF', '#F333FF', '#FF33A8',
    '#33FFF5', '#FF8C33', '#8C33FF', '#33FF8C', '#FF3385'
  ];
  return colors[userId % colors.length];
};

// Get the initials from the full name
const getInitials = (name) => {
  if (!name) return '?';
  const parts = name.split(' ');
  return parts.map(part => part[0]?.toUpperCase() || '').join('').substring(0, 2);
};

export default function ProjectTeam({team})  {
 
  return (
    <div className="team-card">
    {!team && ( <Link to="/Professor/Tracking/10" style={{textDecoration:'none'}}> <button className="start-tracking-btn">
        Start Tracking Team 10 <ArrowCercle />
      </button></Link>)}

      <div className="projectteaminfo">
        <div className="team-title">Team: 10</div>
        <div className="members-list">
          {members.map((member, index) => (
            <div className="member-item" key={index}>
              <div className="avatar-wrapper">
                {member.avatarUrl ? (
                  <img className="avatar-img" src={member.avatarUrl} alt={member.name} />
                ) : (
                  <div
                    className={`avatar-initialss ${index === 0 ? 'avatar-highlighted' : ''}`}
                    style={{ backgroundColor: '#D9D9D9', color: 'black' }}
                  >
                    {getInitials(member.name)}
                  </div>
                )}
              </div>
              <span className="member-name">{member.name}</span>
              <span className={`role-badge ${roleColors[member.role]}`}>
                {member.role}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="projectteaminfo">
        <div className="team-title">Project Title:</div>
        <p className="prjtitle">Projet PFE</p>
      </div>
    {team && (  <div className="projectteaminfo">
        <div className="team-title">Supervisors:</div>
        <div className="members-list">
          {supervisors.map((supervisor, index) => (
            <div className="member-item" key={index}>
              <div className="avatar-wrapper">
                {supervisor.avatarUrl ? (
                  <img className="avatar-img" src={supervisor.avatarUrl} alt={supervisor.name} />
                ) : (
                  <div
                    className={`avatar-initialss ${index === 0 ? 'avatar-highlighted' : ''}`}
                    style={{ backgroundColor: '#D9D9D9', color: 'black' }}
                  >
                    {getInitials(supervisor.name)}
                  </div>
                )}
              </div>
              <span className="member-name">{supervisor.name}</span>
              <span className={`role-badge ${roleColors[supervisor.role]}`}>
                {supervisor.role}
              </span>
            </div>
          ))}
        </div>
      </div>)}
      
    </div>
  );
};


