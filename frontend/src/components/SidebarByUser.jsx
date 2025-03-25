import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo'; 
import './Sidebar.css'; 

function Whiteline() {
  return (
    <svg width="200" height="1" viewBox="0 0 228 1" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="-0.00439453" y1="0.509277" x2="228.004" y2="0.509277" stroke="white" />
    </svg>
  );
}


function DashboardIcon() {
  return (
    <svg width="35" height="30" viewBox="0 0 35 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.5942 25V12.5" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26.1699 25V5" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.01807 25V20" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AccountsIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M19.6877 7.5C19.6877 8.7432 19.1939 9.93549 18.3148 10.8146C17.4357 11.6936 16.2434 12.1875 15.0002 12.1875C13.757 12.1875 12.5647 11.6936 11.6857 10.8146C10.8066 9.93549 10.3127 8.7432 10.3127 7.5C10.3127 6.2568 10.8066 5.06451 11.6857 4.18544C12.5647 3.30636 13.757 2.8125 15.0002 2.8125C16.2434 2.8125 17.4357 3.30636 18.3148 4.18544C19.1939 5.06451 19.6877 6.2568 19.6877 7.5ZM5.62646 25.1475C5.66663 22.6879 6.67189 20.3427 8.42544 18.6176C10.179 16.8924 12.5403 15.9256 15.0002 15.9256C17.4601 15.9256 19.8214 16.8924 21.575 18.6176C23.3285 20.3427 24.3338 22.6879 24.374 25.1475C21.4332 26.496 18.2354 27.1919 15.0002 27.1875C11.6552 27.1875 8.48021 26.4575 5.62646 25.1475Z" stroke="#EFEFEF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ProjectsIcon() {
  return (
    <svg width="35" height="30" viewBox="0 0 35 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20.4527 2.5H9.01827C8.26013 2.5 7.53303 2.76339 6.99693 3.23223C6.46084 3.70107 6.15967 4.33696 6.15967 5V25C6.15967 25.663 6.46084 26.2989 6.99693 26.7678C7.53303 27.2366 8.26013 27.5 9.01827 27.5H26.1699C26.9281 27.5 27.6552 27.2366 28.1913 26.7678C28.7273 26.2989 29.0285 25.663 29.0285 25V10L20.4527 2.5Z" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20.4526 2.5V10H29.0285" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M23.3114 16.25H11.877" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M23.3114 21.25H11.877" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14.7356 11.25H13.3063H11.877" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}



function SubmissionsIcon() {
    return (
        <svg width="35" height="35" viewBox="0 0 35 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16.25 2.5H7.5C6.83696 2.5 6.20107 2.76339 5.73223 3.23223C5.26339 3.70107 5 4.33696 5 5V25C5 25.663 5.26339 26.2989 5.73223 26.7678C6.20107 27.2366 6.83696 27.5 7.5 27.5H22.5C23.163 27.5 23.7989 27.2366 24.2678 26.7678C24.7366 26.2989 25 25.663 25 25V11.25L16.25 2.5Z" stroke="#EFEFEF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M16.25 2.5V11.25H25" stroke="#EFEFEF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        
    );
  }
function SettingsIcon() {
    return(
        <svg width="35" height="30" viewBox="0 0 35 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20.4527 2.5H9.01827C8.26013 2.5 7.53303 2.76339 6.99693 3.23223C6.46084 3.70107 6.15967 4.33696 6.15967 5V25C6.15967 25.663 6.46084 26.2989 6.99693 26.7678C7.53303 27.2366 8.26013 27.5 9.01827 27.5H26.1699C26.9281 27.5 27.6552 27.2366 28.1913 26.7678C28.7273 26.2989 29.0285 25.663 29.0285 25V10L20.4527 2.5Z" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20.4526 2.5V10H29.0285" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23.3114 16.25H11.877" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23.3114 21.25H11.877" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14.7356 11.25H13.3063H11.877" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

    );
    
}

function LogoutIcon() {
  return (
    <svg width="35" height="30" viewBox="0 0 35 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M13.2947 26.25H7.72097C6.98184 26.25 6.27298 25.9866 5.75034 25.5178C5.2277 25.0489 4.93408 24.413 4.93408 23.75V6.25C4.93408 5.58696 5.2277 4.95107 5.75034 4.48223C6.27298 4.01339 6.98184 3.75 7.72097 3.75H13.2947" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M23.0488 21.25L30.016 15L23.0488 8.75" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M30.0162 15H13.2949" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// SidebarByUser Component
function SidebarByUser({ role }) {

  let sidebarItems = [];

  switch (role) {
    case 'admin':
      sidebarItems = [
        { path: "/Admin", icon: <DashboardIcon />, label: "Dashboard" },
        { path: "/Admin/Accounts", icon: <AccountsIcon />, label: "Accounts" },
        { path: "/Admin/Projects", icon: <ProjectsIcon />, label: "Projects" },
      ];
      break;
    case 'enseignant':
      sidebarItems = [
        { path: "/Professor", icon: <DashboardIcon />, label: "Dashboard" },
        { path: "/Professor/Submission", icon: <SubmissionsIcon />, label: "Submission" },
        { path: "/Professor/Projects", icon: <ProjectsIcon />, label: "Projects" },
      ];
      break;
    case 'etudiant':
      sidebarItems = [
        { path: "/Etudiant", icon: <DashboardIcon />, label: "Dashboard" },
        { path: "/Etudiant/Projects", icon: <ProjectsIcon />, label: "Projects" },
      ];
      break;
    case 'entreprise':
      sidebarItems = [
        { path: "/Company", icon: <DashboardIcon />, label: "Dashboard" },
        { path: "/Company/Submission", icon: <SubmissionsIcon />, label: "Submission" },
        { path: "/Company/Projects", icon: <ProjectsIcon />, label: "Projects" },
      ];
      break;
    default:
      sidebarItems = [];
  }

  // Common sidebar items (Settings and Logout)
  const commonSidebarItems = [
    { path: "/Settings", icon: <SettingsIcon />, label: "Settings" },
    { path: "/login", icon: <LogoutIcon />, label: "Log out" },
  ];

  return (
    <div className="sidebar">
      {}
      <Logo theme={'light'} />

      {}
      <div className="center">
        <ul className="sidebarlistup">
          {sidebarItems.map((item, index) => (
            <Link to={item.path} key={index}>
              <li>
                {item.icon}
                {item.label}
              </li>
            </Link>
          ))}
        </ul>
      </div>

      {}
      <div className="linediv">
        <Whiteline />
      </div>

      {}
      <ul className="sidebarlistup">
        {commonSidebarItems.map((item, index) => (
          <Link to={item.path} key={index}>
            <li>
              {item.icon}
              {item.label}
            </li>
          </Link>
        ))}
      </ul>
    </div>
  );
}

export default SidebarByUser;