import './TrackingProfessor.css';
import Header from '../../components/Header';
import { useEffect,useState } from 'react';
import SidebarByUser from '../../components/SidebarByUser';
import ProjectTeam from '../../components/ProjectTeam';
export default function Professor() {
    const [trackThisTeam, setTrackThisTeam] = useState(false);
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
            <Header page="Tracking" userrole="Professor" username={user?.nom + " " + user?.prenom}/>
          {!trackThisTeam && ( <div className="projectteamwrap">
           <ProjectTeam setTrackThisTeam={setTrackThisTeam}/>
            <ProjectTeam setTrackThisTeam={setTrackThisTeam}/>
            <ProjectTeam setTrackThisTeam={setTrackThisTeam}/>
            <ProjectTeam setTrackThisTeam={setTrackThisTeam}/>
            <ProjectTeam setTrackThisTeam={setTrackThisTeam}/>
           </div>)}
        </div>
        </div> 
    </div>
    );
}