import './Search.css';
import { SearchIcon, PlusIcon, FilterIcon, NotificationIcon ,BlueX, MiniCheckPhoto, MiniRefusePhoto} from '../icons/projectIcons';
import { useState, useEffect } from "react";
import { createEquipe } from '../pages/Student/CreateEquipe';
function Skill({ skill, setSkills }) {
  const [showSkill, setShowSkill] = useState(true);

  const deleteSkill = (name) => {
    // Filter out the skill with the given name
    setSkills((prevSkills) => prevSkills.filter(skill => skill !== name));
  };


  function handleDeleteSkill() {
    setShowSkill(false);
    deleteSkill(skill);
  }

  return (
    <>
      {showSkill &&
        <span className="skill-badge">{skill}<div onClick={handleDeleteSkill} style={{ cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center' }}><BlueX /></div></span>
      }
    </>
  );
}

export default function Search({ page, setAddcompanypage, setShowFilter, setSearchTitle, searchTitle }) {
  const [inputValue, setInputValue] = useState(searchTitle || "");
  const [showCreate,setShowCreate]=useState(false);
  const [firstText,setFirstTexte]=useState(true);
  const [secondText,setSecondText]=useState(false);
  const [skill,setSkill]=useState("");
  const [skills,setSkills]=useState([]);
  const [user, setUser] = useState(null);
  const token = localStorage.getItem("token");
  const [message, setMessage] = useState(""); 
  const [showSuccessCreate, setShowSuccessCreate] = useState(false);
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);
  const handleCreate = async () => {
    let success = false;
  
    try {
      const result = await createEquipe(skills, user?.id, token);
      setMessage(result.message);
  
      if (result.success) {
        localStorage.setItem('equipe', JSON.stringify(result.team)); // ✅ still good
  
        // ✅ Update user.equipe in localStorage
        const updatedUser = { ...user, equipe: result.team, equipeId: result.team.id, chefEquipe: result.team.chefEquipe };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        setUser(updatedUser); // update state too if needed
  
        setShowSuccessCreate(true);
        success = true;
        console.log('Created team:', result.team);
      }
    } catch (err) {
      setMessage(err.response?.data?.error || 'Failed to create team');
    } finally {
      setTimeout(() => {
        setShowCreate(false);
        setShowSuccessCreate(false);
        setSkills([]);
        setFirstTexte(true);
        setSecondText(false);
        setMessage("");
      }, 3000);
    }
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
    setMessage("");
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
      {page==="Teams" && 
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
        <NotificationIcon className="notif"/>
         <button onClick={ShowCreate}>
           <PlusIcon />
          Create Team
         </button>
       </div>
     </div>}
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
      {secondText? <>{(message!=="")? <><MiniRefusePhoto/> <p style={{ color:'#ff6000' , margin: '10px 0'}}>{message} </p></> :<p>Do you want to add required skills to your team?</p>}</> : 
     <>{showSuccessCreate? 
<>
<MiniCheckPhoto/>
<p className="message" style={{ color:'#ff6000' , margin: '10px 0'}}>{message}</p>
</>       :<>{(message!=="")? <><MiniRefusePhoto/> <p style={{ color:'#ff6000' , margin: '10px 0'}}>{message} </p></> : <div className="editprofile">
      <label >Required Skills:</label>
    <div className="addskill">
    <input type="text" placeholder='Add skill' value={skill} onChange={(e)=>setSkill(e.target.value)} onKeyDown={handleKeyDown2}/>
    <button onClick={handleSubmit}>Add</button></div>  <div className='skills-list'>
        {(skills.length > 0) && skills.map((skill)=>(
        <Skill skill={skill} key={skill} setSkills={setSkills}/>   
        ))}
        </div>
        <div className="blas"></div>
      
      </div>}</>
     }</>
     }
      </>
    }        <div className="yesno">
      {firstText?
           <> <button className="cancel" onClick={hideCreate}>Cancel</button>
            <button className="yes" onClick={handleFirstYes}>Yes</button></>
          :
           <>
           {secondText ? (
  <>
    {!showSuccessCreate && message === "" && (
      <>
        <button className="cancel" onClick={handleCreate}>No</button>
        <button className="yes" onClick={handleSecondYes}>Yes</button>
      </>
    )}
  </>
) : (
  <>
    {!showSuccessCreate && message === "" &&(
      <>
        <button className="cancel" onClick={handleGoB}>Go back</button>
        <button className="yes" onClick={handleCreate}>Create</button>
      </>
    )}
  </>
)}

        
        </>}
        </div>
    </div>
    </div>}
    </>
  );
 
}