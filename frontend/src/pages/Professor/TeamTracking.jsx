import './TeamTracking.css';
import Header from '../../components/Header';
import { useEffect,useState } from 'react';
import { GoBackCircle } from '../../icons/projectIcons';
import { useNavigate } from 'react-router-dom';
import SidebarByUser from '../../components/SidebarByUser';
import ProjectTeam from '../../components/ProjectTeam';
import TrackBar from '../../components/TrackBar';
export default function Professor() {
    const [side, setSide] = useState("Schedules");
     const [user, setUser] = useState(null);
       const navigate=useNavigate();
  function goback() {
    navigate(-1);}    
          useEffect(() => {
            const storedUser = JSON.parse(localStorage.getItem("user"));
            setUser(storedUser);
          }, []);
          const page=(<><GoBackCircle onClick={goback}/> Tracking Team 10</>);
    return(
    <div className="admincontainer">
        <SidebarByUser role="enseignant"/>
       <div className="adminwrapper">
        <div className="adwrapper">
            <Header page={page} userrole="Professor" username={user?.nom + " " + user?.prenom}/>
            <div className="trackteamcontent">
            <div className="trackingside">
                <TrackBar setPage={setSide}/>
                <div className="trackhead">
                    <p>{side}</p>
                </div>
            </div>
            <div className="projectteamside">
                <p>Project Informations</p>
                <ProjectTeam team={true} />
            </div>
            </div>
          
        </div>
        </div> 
    </div>
    );
}