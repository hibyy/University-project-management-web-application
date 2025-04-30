import './TeamTracking.css';
import Header from '../../components/Header';
import { useEffect,useState } from 'react';
import { AddFeedbackIcon, GoBackCircle } from '../../icons/projectIcons';
import { useNavigate } from 'react-router-dom';
import { AddSchedule, AddTaskIcon } from '../../icons/projectIcons';
import SidebarByUser from '../../components/SidebarByUser';
import ProjectTeam from '../../components/ProjectTeam';
import ScheduleCard from '../../components/ScheduleCard';
import TrackBar from '../../components/TrackBar';
import TaskList from '../../components/TaskList';
import { useLocation } from 'react-router-dom';
export default function Professor() {
    const [side, setSide] = useState("Schedules");
     const [user, setUser] = useState(null);
       const navigate=useNavigate();
       function handleTrackSectionClick(newSection) {
        setSide(newSection);
       if(newSection === "Schedules") { navigate(`/Professor/Tracking/10`);}else{ navigate(`/Professor/Tracking/10/${newSection}`);}
      }
      
  function goback() {
    navigate("/Professor/Tracking");}    
    const location = useLocation();

    useEffect(() => {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      setUser(storedUser);
  
      // Extract the section from the pathname
      const pathParts = location.pathname.split("/").filter(Boolean);
      const lastSegment = pathParts[pathParts.length - 1];
  
      const validSections = ["Schedules", "Tasks", "Feedbacks", "Documents"];
      if (validSections.includes(lastSegment)) {
        setSide(capitalizeFirstLetter(lastSegment));
      } else {
        setSide("Schedules"); // default
      }
    }, [location.pathname]);
  
    function capitalizeFirstLetter(string) {
      return string.charAt(0).toUpperCase() + string.slice(1);
    }
    
          const page=(<><GoBackCircle onClick={goback}/> Tracking Team 10</>);
    return(
    <div className="admincontainer">
        <SidebarByUser role="enseignant"/>
       <div className="adminwrapper">
        <div className="adwrapper">
            <Header page={page} userrole="Professor" username={user?.nom + " " + user?.prenom}/>
            <div className="trackteamcontent">
            <div className="trackingside">
                <TrackBar setPage={handleTrackSectionClick} page={side}/>
                <div className="trackhead">
                    <p>
                      {side==="Schedules" && "Meeting Timeline"}
                      {side==="Tasks" && "Meeting Timeline"}
                      {side==="Feedbakcs" && "Meeting Timeline"}
                      {side==="Documents" && "Shared Files"}
                      
                    </p>
                     {side==="Schedules" && 
                    <button className='add-button'><AddSchedule/> Add Schedule</button>
                }
                
                 { side==="Feedbacks" && 
                    <button className='add-button'><AddFeedbackIcon/> Add Feedback</button>
                 }
                 {side === "Tasks" && 
                  <button className='add-button'>
                    <AddTaskIcon/> Add New Task  {}
                  </button>
                }

                </div>
                
                {side==="Schedules" && (
                    <div className='schedules-list'>
      <ScheduleCard
        type="Online"
        title="Sprint Planning"
        date="29/04/2025"
        time="01:00pm"
        duration="1h30min"
        locationOrLink="meet.com"
        status="Upcoming"
      />
      <ScheduleCard
        type="Presential"
        title="Sprint Planning"
        date="29/04/2025"
        time="01:00pm"
        duration="1h30min"
        locationOrLink="Salle A2"
        status="Completed"
      />
       <ScheduleCard
        type="Presential"
        title="Sprint Planning"
        date="29/04/2025"
        time="01:00pm"
        duration="1h30min"
        locationOrLink="Salle A2"
        status="Ongoing"
      />
      <ScheduleCard
        type="Online"
        title="Sprint Planning"
        date="29/04/2025"
        time="01:00pm"
        duration="1h30min"
        locationOrLink="meet.com"
        status="Upcoming"
      />      <ScheduleCard
      type="Presential"
      title="Sprint Planning"
      date="29/04/2025"
      time="01:00pm"
      duration="1h30min"
      locationOrLink="Salle A2"
      status="Ongoing"
    />
    <ScheduleCard
      type="Online"
      title="Sprint Planning"
      date="29/04/2025"
      time="01:00pm"
      duration="1h30min"
      locationOrLink="meet.com"
      status="Upcoming"
    />
    </div>

  )
  
}
{side === "Tasks" && <TaskList />} {}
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