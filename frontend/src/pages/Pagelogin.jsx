import './Pagelogin.css'
import Logo from '../components/Logo';
import React from "react";

export default function Pagelogin(){
    return(
        <>
        <div className="sidelogo"><Logo/></div>
        <div className="wrapper">
          
        <div className="loginwrapper">
            <form className="loginfrom">
                <Logo/>
           <p className="welcomeback">Welcome back ! log in your account</p>
           <div className="inputformat">
           <i className='bx bxs-envelope'></i>
            
            <input type="email" placeholder=" " required />
            <label><b>Email</b></label>

           </div>
           <div className="inputformat">
           <i className='bx bxs-lock-alt'></i>
            
            <input className="passinput" type="password" placeholder=" " required />
            <label><b>Password</b></label>
            
           </div>
           <div className="remember-forgot">
           <div>
           <input type="checkbox"  />
           <span>Remember me?</span>
           </div>
            <a href="#">Forgot Password</a>
           </div>
           <button className="loginbtn">Log in</button>
            </form>
        </div>
        <div className="bottomright">
        <a href="#">Help and support</a>
        </div>
        <div className="bottomleft">
        <i class='bx bxs-phone'></i>
          <span>+213 48 749 452</span>
        </div>
        </div> 
        </>
    );
}