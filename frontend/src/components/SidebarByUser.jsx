import React from 'react';
import { Link,useNavigate } from 'react-router-dom';
import axios from 'axios';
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
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g clip-path="url(#clip0_474_639)">
      <path d="M15 18.7407C17.0711 18.7407 18.75 17.0618 18.75 14.9907C18.75 12.9197 17.0711 11.2407 15 11.2407C12.9289 11.2407 11.25 12.9197 11.25 14.9907C11.25 17.0618 12.9289 18.7407 15 18.7407Z" stroke="#EFEFEF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M24.25 18.7407C24.0836 19.1177 24.034 19.536 24.1075 19.9415C24.181 20.347 24.3743 20.7211 24.6625 21.0157L24.7375 21.0907C24.9699 21.3229 25.1543 21.5986 25.2801 21.9021C25.406 22.2056 25.4707 22.5309 25.4707 22.8595C25.4707 23.188 25.406 23.5133 25.2801 23.8168C25.1543 24.1203 24.9699 24.396 24.7375 24.6282C24.5053 24.8607 24.2296 25.0451 23.9261 25.1709C23.6226 25.2967 23.2973 25.3614 22.9688 25.3614C22.6402 25.3614 22.3149 25.2967 22.0114 25.1709C21.7079 25.0451 21.4322 24.8607 21.2 24.6282L21.125 24.5532C20.8304 24.2651 20.4562 24.0717 20.0507 23.9982C19.6452 23.9247 19.227 23.9743 18.85 24.1407C18.4803 24.2992 18.165 24.5623 17.9429 24.8976C17.7208 25.233 17.6016 25.626 17.6 26.0282V26.2407C17.6 26.9038 17.3366 27.5396 16.8678 28.0085C16.3989 28.4773 15.763 28.7407 15.1 28.7407C14.437 28.7407 13.8011 28.4773 13.3322 28.0085C12.8634 27.5396 12.6 26.9038 12.6 26.2407V26.1282C12.5903 25.7145 12.4564 25.3132 12.2156 24.9766C11.9749 24.64 11.6384 24.3836 11.25 24.2407C10.873 24.0743 10.4548 24.0247 10.0493 24.0982C9.64377 24.1717 9.2696 24.3651 8.975 24.6532L8.9 24.7282C8.66782 24.9607 8.3921 25.1451 8.0886 25.2709C7.78511 25.3967 7.45979 25.4614 7.13125 25.4614C6.80271 25.4614 6.47739 25.3967 6.1739 25.2709C5.8704 25.1451 5.59468 24.9607 5.3625 24.7282C5.13006 24.496 4.94566 24.2203 4.81985 23.9168C4.69404 23.6133 4.62928 23.288 4.62928 22.9595C4.62928 22.6309 4.69404 22.3056 4.81985 22.0021C4.94566 21.6986 5.13006 21.4229 5.3625 21.1907L5.4375 21.1157C5.72567 20.8211 5.91898 20.447 5.99251 20.0415C6.06603 19.636 6.01639 19.2177 5.85 18.8407C5.69155 18.471 5.42844 18.1557 5.09308 17.9336C4.75772 17.7115 4.36473 17.5923 3.9625 17.5907H3.75C3.08696 17.5907 2.45107 17.3273 1.98223 16.8585C1.51339 16.3896 1.25 15.7538 1.25 15.0907C1.25 14.4277 1.51339 13.7918 1.98223 13.323C2.45107 12.8541 3.08696 12.5907 3.75 12.5907H3.8625C4.27624 12.581 4.67751 12.4471 5.01412 12.2064C5.35074 11.9656 5.60714 11.6291 5.75 11.2407C5.91639 10.8637 5.96603 10.4455 5.89251 10.04C5.81898 9.63449 5.62567 9.26032 5.3375 8.96572L5.2625 8.89072C5.03006 8.65854 4.84566 8.38282 4.71985 8.07932C4.59404 7.77583 4.52928 7.45051 4.52928 7.12197C4.52928 6.79343 4.59404 6.46812 4.71985 6.16462C4.84566 5.86113 5.03006 5.58541 5.2625 5.35322C5.49468 5.12078 5.7704 4.93638 6.0739 4.81057C6.37739 4.68476 6.70271 4.62001 7.03125 4.62001C7.35979 4.62001 7.68511 4.68476 7.9886 4.81057C8.2921 4.93638 8.56782 5.12078 8.8 5.35322L8.875 5.42822C9.1696 5.71639 9.54377 5.9097 9.94926 5.98323C10.3548 6.05675 10.773 6.00712 11.15 5.84072H11.25C11.6197 5.68227 11.935 5.41917 12.1571 5.0838C12.3792 4.74844 12.4984 4.35546 12.5 3.95322V3.74072C12.5 3.07768 12.7634 2.4418 13.2322 1.97296C13.7011 1.50411 14.337 1.24072 15 1.24072C15.663 1.24072 16.2989 1.50411 16.7678 1.97296C17.2366 2.4418 17.5 3.07768 17.5 3.74072V3.85322C17.5016 4.25546 17.6208 4.64844 17.8429 4.9838C18.065 5.31917 18.3803 5.58227 18.75 5.74072C19.127 5.90712 19.5452 5.95675 19.9507 5.88323C20.3562 5.8097 20.7304 5.61639 21.025 5.32822L21.1 5.25322C21.3322 5.02078 21.6079 4.83638 21.9114 4.71057C22.2149 4.58476 22.5402 4.52001 22.8688 4.52001C23.1973 4.52001 23.5226 4.58476 23.8261 4.71057C24.1296 4.83638 24.4053 5.02078 24.6375 5.25322C24.8699 5.48541 25.0543 5.76113 25.1801 6.06462C25.306 6.36812 25.3707 6.69343 25.3707 7.02197C25.3707 7.35051 25.306 7.67583 25.1801 7.97932C25.0543 8.28282 24.8699 8.55854 24.6375 8.79072L24.5625 8.86572C24.2743 9.16032 24.081 9.53449 24.0075 9.93999C23.934 10.3455 23.9836 10.7637 24.15 11.1407V11.2407C24.3085 11.6104 24.5716 11.9257 24.9069 12.1478C25.2423 12.3699 25.6353 12.4891 26.0375 12.4907H26.25C26.913 12.4907 27.5489 12.7541 28.0178 13.223C28.4866 13.6918 28.75 14.3277 28.75 14.9907C28.75 15.6538 28.4866 16.2896 28.0178 16.7585C27.5489 17.2273 26.913 17.4907 26.25 17.4907H26.1375C25.7353 17.4923 25.3423 17.6115 25.0069 17.8336C24.6716 18.0557 24.4085 18.371 24.25 18.7407Z" stroke="#EFEFEF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <defs>
      <clipPath id="clip0_474_639">
      <rect width="30" height="30" fill="white" transform="translate(0 -0.00927734)"/>
      </clipPath>
      </defs>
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
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const response = await axios.post('http://localhost:3000/logout', {}, { withCredentials: true });

      if (response.status === 200) {
        navigate('/login'); // Redirect to login page after successful logout
      } else {
        console.error('Logout failed:', response);
      }
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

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
      <Link to="/Settings">
      <li>
      <SettingsIcon/>
      Settings</li>
        </Link>
        <a ><li 
          onClick={handleLogout} 
        >
          <LogoutIcon /> Log out
        </li></a>
      </ul>
    </div>
  );
}

export default SidebarByUser;