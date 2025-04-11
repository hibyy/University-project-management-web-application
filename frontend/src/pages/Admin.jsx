import './Admin.css';
import Sidebar from '../components/Sidebar';

import Header from '../components/Header';
import SidebarByUser from '../components/SidebarByUser';
import { useEffect,useState } from 'react';

export default function Admin() {
     const [user, setUser] = useState(null);
             
      useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        setUser(storedUser);
      }, []);
    return(
    <div className="admincontainer">
        <SidebarByUser role="admin"/>
       <div className="adminwrapper">
        <div className="adwrapper">
            <Header page="Dashboard" userrole="Admin" username={user?.nom + " " + user?.prenom}/>
        </div>
        </div> 
    </div>
    );
}