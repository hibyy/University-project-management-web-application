import "./Admin.css";
import "./AdminProjects.css";
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Search from "../components/Search";
import ProjectItem from "../components/ProjectItem";
import ProjectListHeader from "../components/ProjectListHeader";

export default function AdminProjects() {
    const [isZoomed,setIsZoomed]=useState(false);
    const [showFilter,setShowFilter]=useState(false);
    
    function hideFilter() {
        setShowFilter(false);
    }
    return (
        <>
            <div className="admincontainer">
                <Sidebar />
                <div className="adminwrapper">
                    <div className="adwrapper" >
                    <Header page="Projects" userrole="Admin" username="Imane Meksali"/>       
                    <Search page="Projects" setShowFilter={setShowFilter}/>
                    {!isZoomed &&  <ProjectListHeader/>}   
                     
                    <ProjectItem isZoomed={isZoomed} setIsZoomed={setIsZoomed} isValidated={"validated"}/>
                    <ProjectItem isZoomed={isZoomed} setIsZoomed={setIsZoomed} isValidated={"refused"}/>
                    <ProjectItem isZoomed={isZoomed} setIsZoomed={setIsZoomed} />
                    <ProjectItem isZoomed={isZoomed} setIsZoomed={setIsZoomed} />
                    <ProjectItem isZoomed={isZoomed} setIsZoomed={setIsZoomed} />
                      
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
                <select name="Year" id="Year">
                    <option value="All">All</option>
                    <option value="2nd">2nd</option>
                    <option value="3rd">3rd</option>
                    <option value="4th">4th</option>
                    <option value="5th">5th</option>
                </select>
                <label>Feild:</label>
                <select name="Feild" id="Feild">
                    <option value="All">All</option>
                    <option value="SIW">SIW</option>
                    <option value="ISI">ISI</option>
                    <option value="AI">AI</option>
                </select>
                <div className="yesno">
                    <button className="cancel" onClick={hideFilter}>Cancel</button>
                    <button className="yes"> Filter </button>
                </div>
            </div>
            </div>}
            </>
    );
}