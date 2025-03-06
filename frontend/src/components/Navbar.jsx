import './Navbar.css';
import Logo from './Logo';
//import homeimage from '../images/Home.png';
export default function Navbar(){
    return(
      <>
       <div className="navbar">
          <div className="homelogo">
          <Logo/>

          </div>
          <ul className='navelements'>
            <li><a href="#">Home</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>

          </ul>
          <div className="linecontainer">
          <div className="line"></div>
           
          </div>
          <div className="loginspace">
            <button className='homeloginbtn'>Log in</button>
          </div>

        </div>
     

      </>
       
    )
}