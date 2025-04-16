import './Profile.css';
import { useEffect,useState,useRef } from 'react';
import { RoleIcon,ChangePFP,ArrowCircleIcon,BlueX,CompleteStatus,OrangeReturnIcon} from '../../icons/projectIcons';
import User from '../../images/User.png'
import SidebarByUser from '../../components/SidebarByUser';
function Skill({skill,edit}){
  return(
    <span className="skill-badge">{skill}{edit && <BlueX/>}</span>

  );
}
export default function Profile({role}) {
  const [user, setUser] = useState(null);
  const [year,setYear]=useState(null);
  const [skill,setSkill]=useState("");
  const [skills,setSkills]=useState([]);
  const [picture,setPicture]=useState(User);
  const [showEditProfile,setShowEditProfile]=useState(false);
  function handleEditClick(){
    setShowEditProfile(true);
  }
  function handleReturnClick() {
    setShowEditProfile(false);
  }
  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      handleSubmit();
    }
  };
  const handleSubmit = () => {
    if(skill!==""){
    setSkills([...skills, skill]);
     }    setSkill("");
  };
  function resetSkills(){
    setSkills([]);
    setPicture(User);
  }

  function getYear(niveau) {
    switch(niveau) {
      case 1: return "1st";
      case 2: return "2nd";
      case 3: return "3rd";
      case 4: return "4th";
      case 5: return "5th";
      default: return "";
    }
  }
  const fileInputRef = useRef(null);

  const handleChangeClick = () => {
    fileInputRef.current.click(); // simulate click on file input
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPicture(imageUrl);
    }
  };
  
  
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
      setYear(getYear(storedUser.niveau));
    }
  }, []);
  
    return(
    <div className="admincontainer">
        <SidebarByUser role="etudiant"/>
       <div className="adminwrapper">
        <div className="profilewrapper">
        <div className="profile-banner" />
        <img
      className="profile-photo"
      src={picture}
      alt="User"
    />
{showEditProfile && 
    <div className="changepfp" onClick={handleChangeClick}><ChangePFP/></div>
}    <input
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        ref={fileInputRef}
        onChange={handleFileChange}
      />
<div className="profile-section">
  <div className="profile-left">
    
    <h2 className="profile-name"><b>{user?.nom} {user?.prenom}</b></h2>
    <p className="profile-status">{year} Year Student</p>
    {(user?.niveau === 4 || user?.niveau === 5) &&
  <p className="profile-feild">specilaity:{user?.specialite?.toUpperCase()}</p>
}

    
    {!showEditProfile && <><div className="skills-label">Skills ✩</div>
    <div className="skills-list" id='list1'>
      <Skill skill="C++"/>
      <Skill skill="HTML"/>
      <Skill skill="CSS"/>
      <Skill skill="UI/UX Design"/>
    </div></>}
  </div>
    {!showEditProfile ?
  <div className="profile-right">

    <button className="edit-btn" onClick={handleEditClick}>Edit Profile</button>
<div className="current-role">
      <p>Current Role<RoleIcon/></p>
      <span>Team Leader</span>
    </div>
  </div> : <div className="profile-right" >
  <OrangeReturnIcon className="return" onClick={handleReturnClick}/>
  </div>
    }
    
  

</div>
{!showEditProfile  && <div className="info-cards">
  <div className="info-card">
    <div className="card-title">
      My Team : 11 <CompleteStatus/>
    </div>
    <p>Manage your team and track the project status</p>
    <span className="arrow"><ArrowCircleIcon/></span>
  </div>
  <div className="info-card">
    <div className="card-title">My Project Title : Projet PFE</div>
    <p>Here is the topic assigned to your team</p>
    <span className="arrow" ><ArrowCircleIcon/></span>
  </div>
</div> }
{showEditProfile && <div className="editform">
  <div className="editprofile">
  <label >Skills:</label>
<div className="addskill">
<input type="text" placeholder='Add skill' value={skill} onChange={(e)=>setSkill(e.target.value)} onKeyDown={handleKeyDown}/>
<button onClick={handleSubmit}>Add</button></div>  <div className='skills-list'>
    <Skill skill="CSS" edit="true"/>
    <Skill skill="HTML"edit="true"/>
    <Skill skill="C++"edit="true"/>
    {(skills.length > 0) && skills.map((skill)=>(
    <Skill skill={skill} edit="true"/>   
    ))}
    </div>
    <div className="bn">
      <button className='cancel' onClick={resetSkills}>Cancel</button>
      <button className='save'>Save</button>

    </div>
  </div>
  </div>}


        </div>
        </div> 
    </div>
    );
}