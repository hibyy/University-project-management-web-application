import './Teams.css';
import Header from '../../components/Header';
import SidebarByUser from '../../components/SidebarByUser';
import { useEffect,useState } from 'react';
import Search from '../../components/Search';

export default function StudentTeams() {
     const [user, setUser] = useState(null);
             
      useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        setUser(storedUser);
      }, []);
    return(
    <div className="admincontainer">
        <SidebarByUser role="etudiant"/>
       <div className="adminwrapper">
        <div className="adwrapper">
            <Header page="Teams" userrole="Student" username={user?.nom + " " + user?.prenom}/>
            <Search page="Teams"/>
        </div>
        </div> 
    </div>
    );
}