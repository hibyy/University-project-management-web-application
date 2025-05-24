import Header from '../../components/Header';
import SidebarByUser from '../../components/SidebarByUser';
import { useEffect,useState } from 'react';
import axios from 'axios';
export default function Student() {
     const [user, setUser] = useState(null);
     
      useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        setUser(storedUser);
      }, []);
      // jib projet w dirah f local storage
      useEffect(() => {
        async function fetchProject() {
          try {
            const res = await axios.get("http://localhost:3000/projectStudent", {
              withCredentials: true,
            });
      
            const project = res.data.data.projet;
            const team = res.data.data.equipe;
      
            if (project) {
              localStorage.setItem("project", JSON.stringify(project));
            } else {
              localStorage.setItem("project", null); // or remove it
            }
      
            if (team) {
              localStorage.setItem("equipe", JSON.stringify(team));
            }
      
          } catch (error) {
            console.error("Failed to fetch project:", error);
          } 
        }
      
        fetchProject();
      }, []);
    return(
    <div className="admincontainer">
        <SidebarByUser role="etudiant"/>
       <div className="adminwrapper">
        <div className="adwrapper">
            <Header page="Dashboard" userrole="Student" username={user?.nom + " " + user?.prenom}/>
        </div>
        </div> 
    </div>
    );
}