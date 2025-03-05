import logo from '../images/Logo.png';
import './Logo.css'
export default function Logo(){
    return(
        
        <div className="logo">
           <img src={logo} alt="logo"/>
            <span>e-Project</span>
            <div className="cercle"></div>

        </div>
        
    )
}