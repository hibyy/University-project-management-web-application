import './TeamTracking.css';
import Header from '../../components/Header';
import { useEffect,useState } from 'react';
import SidebarByUser from '../../components/SidebarByUser';
import ProjectTeam from '../../components/ProjectTeam';
export default function Professor() {
     const [user, setUser] = useState(null);
         
          useEffect(() => {
            const storedUser = JSON.parse(localStorage.getItem("user"));
            setUser(storedUser);
          }, []);
    return(
    <div className="admincontainer">
        <SidebarByUser role="enseignant"/>
       <div className="adminwrapper">
        <div className="adwrapper">
            <Header page="Tracking Team 10" userrole="Professor" username={user?.nom + " " + user?.prenom}/>
          
        </div>
        </div> 
    </div>
    );
}