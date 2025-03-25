import './Professor.css';
import Header from '../components/Header';
import SidebarByUser from '../components/SidebarByUser';
export default function Professor() {
    return(
    <div className="admincontainer">
        <SidebarByUser role="enseignant"/>
       <div className="adminwrapper">
        <div className="adwrapper">
            <Header page="Dashboard" userrole="Professor" username="Imane Meksali"/>
        </div>
        </div> 
    </div>
    );
}