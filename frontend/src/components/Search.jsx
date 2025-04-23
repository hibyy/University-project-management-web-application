import './Search.css';
import { SearchIcon, PlusIcon, FilterIcon, NotificationIcon ,BlueX} from '../icons/projectIcons';
import NotificationsDropdown from './NotificationsDropdown';
import { useState, useEffect } from "react";
function Skill({skill,edit}){
  return(
    <span className="skill-badge">{skill}{edit && <BlueX/>}</span>

  );
}

export default function Search({ page, setAddcompanypage, setShowFilter, setSearchTitle, searchTitle }) {
  const [inputValue, setInputValue] = useState(searchTitle || "");
  const [showCreate,setShowCreate]=useState(false);
  const [firstText,setFirstTexte]=useState(true);
  const [secondText,setSecondText]=useState(false);
  const [skill,setSkill]=useState("");
  const [skills,setSkills]=useState([]);
  const [showNotifications, setShowNotifications] = useState(false); // Add this state
  const [invitations, setInvitations] = useState([ // Sample invitations data
    { id: 1, sender: "Manar", },
    { id: 2, sender: "SERINE",}
  ]);

  // Toggle notifications dropdown
  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
  };

  // Handle accept invitation
  const handleAccept = (id) => {
    setInvitations(invitations.filter(inv => inv.id !== id));
  };

  // Handle decline invitation
  const handleDecline = (id) => {
    setInvitations(invitations.filter(inv => inv.id !== id));
  };
  const handleKeyDown2 = (event) => {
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
    }
  function handleSecondYes(){
    setSecondText(false);
  }
  useEffect(() => {
    setInputValue(searchTitle);
  }, [searchTitle]);
  function hideCreate(){
    setShowCreate(false);
  }
  function handleFirstYes(){
    setFirstTexte(false);
    setSecondText(true);
  }
  function handleGoB(){
    setSecondText(true);
    setSkills([]);
  }
  function handleAddCompanyClick() {
    setAddcompanypage && setAddcompanypage(true);
  }
  function ShowCreate(){
    setShowCreate(true);
  }
  function handleFilterClick() {
    setShowFilter && setShowFilter(true);
  }

  function handleSearchChange(event) {
    setInputValue(event.target.value);
  }

  function handleSearchSubmit() {
    setSearchTitle(inputValue.trim());
  }

  function handleKeyDown(event) {
    if (event.key === "Enter") {
      handleSearchSubmit();
    }
  }

  return (
    <>
      {(page !== "Accounts" && page!=="Teams") &&
        <div className="searchsection">
          <div className="search">
            <SearchIcon onClick={handleSearchSubmit} />
            <input
              placeholder="Search a project"
              type="text"
              className="input"
              value={inputValue}
              onChange={handleSearchChange}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className="filter">
            <button onClick={handleFilterClick}>
              Filter
              <FilterIcon />
            </button>
          </div>
        </div>
      }
{page === "Teams" && 
    <div className="searchsection">
      <div className="searchacc">
        <SearchIcon onClick={handleSearchSubmit} />
        <input
          placeholder="Search a project"
          type="text"
          className="input"
          value={inputValue}
          onChange={handleSearchChange}
          onKeyDown={handleKeyDown}
        />
      </div>
      <div className="filteracc">
        <button onClick={handleFilterClick}>
          Filter
          <FilterIcon />
        </button>
      </div>
      <div className="createteam">
        <div className="notification-icon-container" onClick={toggleNotifications}>
          <NotificationIcon className="notif" />
          {invitations.length > 0 && <div className="notification-badge"></div>}
        </div>
        <button onClick={ShowCreate}>
          <PlusIcon />
          Create Team
        </button>
      </div>
      {showNotifications && (
        <NotificationsDropdown 
          invitations={invitations} 
          onAccept={handleAccept} 
          onDecline={handleDecline} 
        />
      )}
    </div>
  }
      {page==="Accounts" &&  <div className="searchsection">
          <div className="searchacc">
            <SearchIcon onClick={handleSearchSubmit} />
            <input
              placeholder="Search a project"
              type="text"
              className="input"
              value={inputValue}
              onChange={handleSearchChange}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className="filteracc">
            <button onClick={handleFilterClick}>
              Filter
              <FilterIcon />
            </button>
          </div>
          <div className="addcompanyacc">
            <button onClick={handleAddCompanyClick}>
              <PlusIcon />
              Add Company Account
            </button>
          </div>
        </div>}
        {showCreate && <div className="doyouwant">
    <div className="doyouwantwrapper">
        {firstText? 
        <p>Do you want to create a team?</p>
      : <>
      {secondText? <p>Do you want to add required skills to your team?</p> : <div className="editprofile">
  <label >Required Skills:</label>
<div className="addskill">
<input type="text" placeholder='Add skill' value={skill} onChange={(e)=>setSkill(e.target.value)} onKeyDown={handleKeyDown2}/>
<button onClick={handleSubmit}>Add</button></div>  <div className='skills-list'>
    {(skills.length > 0) && skills.map((skill)=>(
    <Skill skill={skill} edit="true"/>   
    ))}
    </div>
    <div className="blas"></div>
  </div> }
      </>
    }        <div className="yesno">
      {firstText?
           <> <button className="cancel" onClick={hideCreate}>Cancel</button>
            <button className="yes" onClick={handleFirstYes}>Yes</button></>
          :
           <>
           {secondText?  <>
            <button className="cancel" >No</button>
            <button className="yes" onClick={handleSecondYes}>Yes</button></> :
            <>
            <button className="cancel" onClick={handleGoB}>Go back</button>
            <button className="yes">Create</button>

            </>}
        
        </>}
        </div>
    </div>
    </div>}
    </>
  );
 
}