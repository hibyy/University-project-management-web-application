import "./Admin.css";
import "./AdminProjects.css";
import Sidebar from "../components/Sidebar";
import userimage from "../images/User.png";
export default function AdminProjects() {
 

    return (
        <div className="admincontainer">
            <Sidebar />
            <div className="adminwrapper">
                <div className="adwrapper" >
                 <div className="adheader">
                 <span className="pagename"><b>Projects</b></span> 
                 <div className="profile">
                   <div className="userinfo">
                     <span className="userrole">Admin</span>   
                     <p className="username"><b>Imane Meksali</b></p> 
                   </div>
                   <img src={userimage} alt="user" />
                </div>
                 </div>

                </div>
            </div> 
        </div>
    );

    