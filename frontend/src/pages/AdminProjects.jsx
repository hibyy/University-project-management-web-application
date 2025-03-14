import { useRef, useState } from "react";
import "./Admin.css";
import "./AdminProjects.css";
import Sidebar from "../components/Sidebar";

export default function AdminProjects() {
 

    return (
        <div className="admincontainer">
            <Sidebar />
            <div className="adminwrapper">
                <div 
                    className="adwrapper"
                   
                >
                    <span><b>Projects</b></span> 
                    
                   

                </div>
            </div> 
        </div>
    );
}
