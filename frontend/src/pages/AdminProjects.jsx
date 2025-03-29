import "./Admin.css";
import "./AdminProjects.css";
import { useState } from "react";
import Header from "../components/Header";
import Search from "../components/Search";
import ProjectItem from "../components/ProjectItem";
import ProjectListHeader from "../components/ProjectListHeader";
import SidebarByUser from "../components/SidebarByUser";
import { useEffect } from "react";
import { getSujets } from "./getSujets";

export default function AdminProjects() {
  const [sujets, setSujets] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getSujets();
        setSujets(data);
        console.log(data);
      } catch (error) {
        console.error("Failed to fetch sujets:", error);
      }
    }
    fetchData();
  }, []);
    const role="admin";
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
                <SidebarByUser role="admin" />
                <div className="adminwrapper">
                    <div className="adwrapper">
                    <div className="allcontains" >
                    <Header page="Projects" userrole="Admin" username="Imane Meksali"/>       
                    <Search page="Projects" setShowFilter={setShowFilter}/>
                    
                    {!isZoomed &&  <ProjectListHeader/>}   
                    {(sujets.length===0) && <div className="loadercontainer"> <div class="loader">
  <div></div>
  <div></div>
  <div></div>
  <div></div>
</div></div>}
                    {sujets.map((sujet) => (
                     
  <ProjectItem
    key={sujet.id}
    sujetId={sujet.id} // Unique key for React rendering optimization
    role={role}
    title={sujet.titre}
    entreprise={sujet.Entreprise}
    enseignant={sujet.Enseignant}
    document={sujet.document}
    encadrants={sujet.equipeEncadrants}
    niveau={sujet.niveau}
    feild={sujet.specialite}
    isZoomed={isZoomed}
    description={sujet.description}
    setIsZoomed={setIsZoomed}
    isValidated={sujet.status} // Use the `status` field from the sujet model
  />
))}
<div className="space">
  
</div>

                      
                    </div>
                </div> 
                    </div>
            </div>
           
            
            {showFilter && <div className="doyouwant" onClick={hideFilter}>
            <div className="filterbox" onClick={(e) => { e.stopPropagation();}}>
                <label>Proposed by:</label>
                <input type="text" placeholder="Enter email" />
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