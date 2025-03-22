import './Admin.css';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
export default function Admin() {
    return(
    <div className="admincontainer">
        <Sidebar/>
       <div className="adminwrapper">
        <div className="adwrapper">
            <Header page="Dashboard" userrole="Admin" username="Imane Meksali"/>
        </div>
        </div> 
    </div>
    );
}