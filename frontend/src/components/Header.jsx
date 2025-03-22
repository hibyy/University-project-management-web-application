import userimage from "../images/User.png";
import './Header.css';
export default function Header({page,username,userrole}){
    return(
        <div className="adheader">
                 <span className="pagename"><b>{page}</b></span> 
                 <div className="profile">
                  
                   <img src={userimage} alt="user" />
                   <div className="userinfo">
                     <span className="userrole">{userrole}</span>   
                     <p className="username"><b>{username}</b></p> 
                   </div>
                </div>
                 </div>

    );
}