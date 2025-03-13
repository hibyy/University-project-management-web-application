import './Admin.css';
import Sidebar from '../components/Sidebar';
export default function Admin() {
    return(
    <div className="admincontainer">
        <Sidebar/>
       <div className="adminwrapper">
        <div className="adwrapper">
           <span><b>Dashboard</b></span> 
        </div>
        </div> 
    </div>
    );
}