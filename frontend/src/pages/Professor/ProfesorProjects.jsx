import { useEffect,useState } from 'react';
import Header from "../../components/Header";
import Search from "../../components/Search";
import ProjectItem from "../../components/ProjectItem";
import ProjectListHeader from "../../components/ProjectListHeader";
import SidebarByUser from "../../components/SidebarByUser";


export default function ProfessorProjects() {
  const [user, setUser] = useState(null);
         
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);
    const role="professor";
    const [isZoomed,setIsZoomed]=useState(false);
    const [showFilter,setShowFilter]=useState(false);
    
    function hideFilter() {
        setShowFilter(false);
    }
    const [year, setYear] = useState('All');

    const handleYearChange = (event) => {
      setYear(event.target.value);
    };
    return (
        <>
            <div className="admincontainer">
            <SidebarByUser role="enseignant"/>
                <div className="adminwrapper">
                    <div className="adwrapper" >
                    <Header page="Projects" userrole="Professor" username={user?.nom + " " + user?.prenom}/>       
                    <Search page="Projects" setShowFilter={setShowFilter}/>
                    {!isZoomed &&  <ProjectListHeader/>}   
                     
                    
                    </div>
                </div> 
            </div>
           
            
            {showFilter && <div className="doyouwant" onClick={hideFilter}>
            <div className="filterbox" onClick={(e) => { e.stopPropagation();}}>
                <label>Supervised by:</label>
                <input type="text" placeholder="Enter email"/>
                <label>Validate:</label>
                <select name="Validate" id="Validate">
                    <option value="All">All</option>
                    <option value="Validated">Validated</option>
                    <option value="Refused">Refused</option>
                    <option value="Await">Await</option>


                </select>
                <label>Year:</label>
      <select name="Year" id="Year" value={year} onChange={handleYearChange}>
        <option value="All">All</option>
        <option value="2nd">2nd</option>
        <option value="3rd">3rd</option>
        <option value="4th">4th</option>
        <option value="5th">5th</option>
      </select>

      {year === '4th' || year === '5th' ? (
        <>
          <label>Field:</label>
          <select name="Field" id="Field">
            <option value="All">All</option>
            <option value="SIW">SIW</option>
            <option value="ISI">ISI</option>
            <option value="AI">AI</option>
          </select>
        </>
      ) : null}
                <div className="yesno">
                    <button className="cancel" onClick={hideFilter}>Cancel</button>
                    <button className="yes"> Filter </button>
                </div>
            </div>
            </div>}
            </>
    );
}