import './Homepage.css';
import Navbar from './Navbar';
import home2 from '../images/Home2.png';
import home3 from '../images/Home3.png';
import home4 from '../images/Home4.png';
import homeimage from '../images/Home.png';
import Footer from './Footer';
export function Usernumber({user,number}){
    return(
        <div className="usernumber">
            <label><b>{user}</b></label>
            <span>+{number}</span>
        </div>

    )
}
export function Orangeline() {
    return(
        <div className="linewrapper">
        <div className="orangeline"></div>
    </div>
    )
}
export function HomeVector(){
    return(
        <svg width="100" height="120" viewBox="0 0 124 287" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M34.6223 3.00001C70.5944 56.7836 122.805 170.614 51.1562 209.669C2.2386 236.335 -19.5332 173.947 35.1166 146.848C89.7665 119.748 164.802 192.376 87.805 283.58M87.805 283.58L82.2924 260.083M87.805 283.58L118.913 275.409" stroke="#FF6600" stroke-width="5" stroke-linecap="round"/>
</svg>

    )}
export function Vector(){
    return(
        <svg width="68" height="21" viewBox="0 0 68 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2 14.1202C7.05026 18.776 19.9595 24.5451 31.1939 10.3748C42.4284 -3.79553 58.2547 3.85463 64.7629 9.45149M64.7629 9.45149L59.3958 9.43005M64.7629 9.45149L62.6678 4.52832" stroke="#FF6600" stroke-width="3" stroke-linecap="round"/>
</svg>
    )
}
export function Orangecircle(){
    return(
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="5" cy="5" r="5" fill="#FF6600"/>
</svg>

    )
}
export function Areyou({user,content}){
    return(
        <div className="areyou">
        <div className="areyoucontent">
        <span><b><i>Are you a {user} ?</i></b></span>
            <Vector/>
            <p><i>{content}</i></p>
        </div>
        </div>)}
    
export default function Homepage() {
    return(
       <>
        <Navbar/>
        <div className="homecontent">
        <img src={homeimage} alt="home" />
         <div className="description">
            <h1>Manage All Your <br />Academic Projects</h1>
            <p> Whether you are a student,</p>
            <p> supervisor, or company , our </p>
            <p>solution simplifies the tracking</p>
            <p>and management of final year projects</p>
            <p> and multidisciplinary projects</p>
            <HomeVector/>
            <button>Read More</button>
         </div>
        </div>
        <div className="nemberusers">
            <Usernumber user={"Students"} number={1500}/>
            <Usernumber user={"Professors"} number={36}/>
            <Usernumber user={"Companies"} number={10}/>
        </div>
        <Orangeline/>
        <Areyou user={"Student"} content={"Collaborate and structure your project efficiently"}/>
        <div className="userwrapper">
           <img src={home2} alt="home2" />
           <div className="usercontent">
            <div className="phrase">
                <p><Orangecircle/> Form and validate your project team in just a few clicks</p>
            </div>
            <div className="phrase">
                <p><Orangecircle/>    Submit your preference form and choose the topic that suits you best</p>
            </div>
            <div className="phrase">
                <p><Orangecircle/>   Upload your deliverables and communicate easily with your supervisor</p>
            </div>
           </div>

        </div>
        
        <Areyou user={"professor"} content={"Supervise, evaluate, and participate in thesis juries"}/>
        <div className="userwrapper">
           
           <div className="usercontent">
            <div className="phrase1">
                <p><Orangecircle/> Propose project topics and track their progress in real time</p>
            </div>
            <div className="phrase1">
                <p><Orangecircle/>       Communicate with your students and assess their deliverables</p>
            </div>
            <div className="phrase1">
                <p><Orangecircle/>   Easily submit defense authorizations</p>
            </div>
            <div className="phrase1">
                <p><Orangecircle/>               Be part of the thesis defense jury and evaluate student projects</p>
            </div>
           </div>
           <img src={home3} alt="home3" />
        </div>
        <Areyou user={"Company"} content={"Find tomorrow’s talents by offering your projects"}/>
        <div className="userwrapper">
           <img src={home4} alt="home4" />
           <div className="usercontent">
            <div className="phrase">
                <p><Orangecircle/> Post your Final Year Project (FYP) offers and attract top students</p>
            </div>
            <div className="phrase">
                <p><Orangecircle/>     Track applications and select the profiles that best match your needs</p>
            </div>
            <div className="phrase">
                <p><Orangecircle/>   Schedule interviews directly on the platform with accepted students</p>
            </div>
           </div>

        </div>
        <Footer/>
       </>

    )
}
