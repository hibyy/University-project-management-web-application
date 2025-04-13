import userimage from "../images/User.png";
import './Header.css';
import { Link } from "react-router-dom";
export default function Header({page,username,userrole}){
    return(
        <div className="adheader">
                 <span className="pagename"><b>{page}</b></span> 
                 <div className="profile">
                   <Link to="./Profile">
                   <img src={userimage} alt="user" />
                   </Link>
                  <Link to="./Profile" style={{textDecoration: "none"}}> <div className="userinfo">
                     <span className="userrole">{userrole}</span>   
                     <p className="username"><b>{username}</b></p> 
                   </div></Link>
                </div>
                 </div>

    );
}