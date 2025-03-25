import Header from '../components/Header';
import SidebarByUser from '../components/SidebarByUser';
export default function Company() {
    return(
    <div className="admincontainer">
        <SidebarByUser role="entreprise"/>
       <div className="adminwrapper">
        <div className="adwrapper">
            <Header page="Dashboard" userrole="Company" username="Imane Meksali"/>
        </div>
        </div> 
    </div>
    );
}