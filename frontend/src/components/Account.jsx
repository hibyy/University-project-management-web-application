import './Account.css'
import userimage from '../images/User.png';
function OrangeCircleIcon(){
    return(<svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="7.5" cy="7.5" r="7.5" fill="#FF6600"/>
        </svg>
        );
}
function BlueCircleIcon(){
    return(
       <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="7.5" cy="7.5" r="7.5" fill="#205375"/>
        </svg>
        
        );
}
function MoreIcon(){
    return(<svg width="5" height="25" viewBox="0 0 5 25" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.25 3.5C1.91848 3.5 1.60054 3.3683 1.36612 3.13388C1.1317 2.89946 1 2.58152 1 2.25C1 1.91848 1.1317 1.60054 1.36612 1.36612C1.60054 1.1317 1.91848 1 2.25 1C2.58152 1 2.89946 1.1317 3.13388 1.36612C3.3683 1.60054 3.5 1.91848 3.5 2.25C3.5 2.58152 3.3683 2.89946 3.13388 3.13388C2.89946 3.3683 2.58152 3.5 2.25 3.5ZM2.25 13.5C1.91848 13.5 1.60054 13.3683 1.36612 13.1339C1.1317 12.8995 1 12.5815 1 12.25C1 11.9185 1.1317 11.6005 1.36612 11.3661C1.60054 11.1317 1.91848 11 2.25 11C2.58152 11 2.89946 11.1317 3.13388 11.3661C3.3683 11.6005 3.5 11.9185 3.5 12.25C3.5 12.5815 3.3683 12.8995 3.13388 13.1339C2.89946 13.3683 2.58152 13.5 2.25 13.5ZM2.25 23.5C1.91848 23.5 1.60054 23.3683 1.36612 23.1339C1.1317 22.8995 1 22.5815 1 22.25C1 21.9185 1.1317 21.6005 1.36612 21.3661C1.60054 21.1317 1.91848 21 2.25 21C2.58152 21 2.89946 21.1317 3.13388 21.3661C3.3683 21.6005 3.5 21.9185 3.5 22.25C3.5 22.5815 3.3683 22.8995 3.13388 23.1339C2.89946 23.3683 2.58152 23.5 2.25 23.5Z" stroke="#112B3C" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        );
}
export default function Account({role,isActive}){
    return(
        <div className="accountcontainer">
             <div className="account">
                <div className="accprofile">
                 <img src={userimage} alt="userimage" />
                 <div className="info">
                    <span><b>Imane Meksali</b></span>
                    <p>i.meksali@esi-sba.dz</p>
                 </div>
                </div>
                <div className="role">
                   <button>{role}</button>
                </div>
                <div className="status">
                  {isActive? <> <OrangeCircleIcon/>
                    <span>Active</span></> : <>
                    <BlueCircleIcon/>
                    <span>InActive</span></>}
                </div>
                <div className="date">
                 <span>Mar 15 , 2025</span>
                </div>
                <div className="date">
                <span>Mar 1 , 2025</span>

                </div>
                <div className="more">
                  <MoreIcon/>
                </div>
             </div>
        </div>
    );
}