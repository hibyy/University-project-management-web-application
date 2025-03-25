import './AdminAccounts.css';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { useState } from 'react';
import Search from '../components/Search';
import AccountsListHeader from '../components/AccountsListHeader';
import Account from '../components/Account';
import { motion } from "framer-motion";
import axios from "axios";
import SidebarByUser from '../components/SidebarByUser';

function CheckPhoto() {
  return (
    <motion.svg
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      width="217"
      height="197"
      viewBox="0 0 217 197"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <motion.rect
        opacity="0.5"
        x="20.1226"
        width="70.4803"
        height="70.4803"
        rx="10"
        fill="#FF6600"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      />
      <motion.rect
        opacity="0.5"
        x="175.941"
        y="44.9473"
        width="40.1465"
        height="40.1465"
        rx="10"
        fill="#FF6600"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      />
      <motion.rect
        opacity="0.5"
        x="0.912109"
        y="102.379"
        width="43.1186"
        height="43.1186"
        rx="8"
        fill="#FF6600"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      />
      <motion.rect
        opacity="0.5"
        x="157.19"
        y="146.069"
        width="50.0385"
        height="50.0385"
        rx="8"
        fill="#FF6600"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      />
      <motion.circle
        cx="115.059"
        cy="107.172"
        r="82.045"
        fill="#FF6600"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      />
      <g filter="url(#filter0_d_52_994)">
        <motion.path
          d="M83.9956 111.609L101.745 129.359L146.12 84.9844"
          fill="#FF6600"
        />
        <motion.path
          d="M83.9956 111.609L101.745 129.359L146.12 84.9844"
          stroke="white"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: "easeInOut", delay: 0.8 }}
        />
      </g>
      <defs>
        <filter
          id="filter0_d_52_994"
          x="49.9956"
          y="54.9844"
          width="130.124"
          height="112.374"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="15" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.290196 0 0 0 0 0.227451 0 0 0 0 1 0 0 0 0.3 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_52_994"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_52_994"
            result="shape"
          />
        </filter>
      </defs>
    </motion.svg>
  );
}
function EndStepLine() {
    return (
      <svg
      className='endstepline'
        width="495"
        height="24"
        viewBox="0 0 305 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left Circle */}
        <motion.rect
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          width="24"
          height="24"
          rx="12"
          fill="#FF6600"
        />
  
     
  
        {/* Connecting Line */}
        <motion.rect
          initial={{ width: 0 }}
          animate={{ width: 265.34 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          x="24"
          y="10"
          height="4"
          fill="#FF6600"
        />
  
        {/* Right Circle */}
        <motion.rect
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5, ease: "easeOut" }}
          x="289.34"
          width="24"
          height="24"
          rx="12"
          fill="#FF6600"
        />
  
        {/* Right Checkmark */}
        <motion.path
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.3 }}
          d="M301.003 20.6667C305.606 20.6667 309.337 16.9357 309.337 12.3333C309.337 7.73096 305.606 4 301.003 4C296.401 4 292.67 7.73096 292.67 12.3333C292.67 16.9357 296.401 20.6667 301.003 20.6667ZM305.551 10.2143L300.17 15.5952L296.664 12.0892L297.843 10.9107L300.17 13.2382L304.372 9.03574L305.551 10.2143Z"
          fill="white"
        />
      </svg>
    );
  }
function StepLine(){
    return(<svg className='stepline'width="320" height="24" viewBox="0 0 320 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="12" fill="#FF6600"/>
        <rect x="24" y="11" width="132" height="2" fill="#112B3C" fill-opacity="0.11"/>
        <rect x="156" y="11" width="132.67" height="2" fill="#112B3C" fill-opacity="0.11"/>
        <rect x="288.67" width="24" height="24" rx="12" fill="#112B3C" fill-opacity="0.11"/>
        <path d="M298.758 9.076L299.416 9.51C299.351 9.68733 299.215 9.86 299.01 10.028C298.805 10.1867 298.534 10.322 298.198 10.434C297.871 10.5367 297.484 10.588 297.036 10.588V8.852C297.4 8.852 297.731 8.796 298.03 8.684C298.329 8.572 298.581 8.41333 298.786 8.208C299.001 7.99333 299.15 7.746 299.234 7.466H300.606V17H298.758V9.076Z" fill="black"/>
        </svg>
        
        );
}
export default function Admin() {
    const [addcompanypage,setAddcompanypage]=useState(false);
    const [showFirst,setShowFirst]=useState(true);
    const [showFilter,setShowFilter]=useState(false);
    
    function hideFilter() {
        setShowFilter(false);
    }
    const [companyName, setCompanyName] = useState("");
    const [companyEmail, setCompanyEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleAddClick = async () => {
        setLoading(true);
        setError(""); // Clear any previous errors

        try {
            const response = await axios.post("http://localhost:3000/create-entreprise", {
                nom: companyName, // Match API expected keys
                email: companyEmail,
            });

            if (response.status === 200) {
                console.log("Success:", response.data);
                setShowFirst(false);
                setTimeout(() => {
                    setShowFirst(true);
                }, 3000);
            }
        } catch (error) {
            console.error("Error:", error);
            setError(error.response?.data?.error || "An error occurred. Please try again.");
        } finally {
            setLoading(false);
        }
    };
    function handlegoback(){
        setAddcompanypage(false);
        setError("");
    }
    let content;
    if (addcompanypage){
      content=(
        <>
        <Header page="Add Company Account" userrole="Admin" username="Imane Meksali"/>
        <div className="addfromcontainer">
            {showFirst ? (
                <div className="form">
                    <StepLine />
                    <div className="companyinfo">
                        <span>Company info:</span>
                        <p>Enter Company account information</p>
                        <label>Company Name</label>
                        <input
                            type="text"
                            placeholder="Company Name"
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                        />
                        <label>Company Email</label>
                        <input
                            type="email"
                            placeholder="Company Email"
                            value={companyEmail}
                            onChange={(e) => setCompanyEmail(e.target.value)}
                        />
                    </div>
                    {error && <div className="error">{error}</div>}
                    <div className="btns">
                        <button className="goback" onClick={handlegoback} disabled={loading}>Go Back</button>
                        <button className="add" onClick={handleAddClick} disabled={loading}>
                            {loading ? "Adding..." : "Add"}
                        </button>
                    </div>
                </div>
            ) : (
                <div className="addedsuccesfuly">
                    <EndStepLine />
                    <CheckPhoto />
                    <h1>Account Added Successfully</h1>
                </div>
            )}
        </div>
    
        </>
      );  
    } else { 
        content=(<>
        <Header page="Accounts" userrole="Admin" username="Imane Meksali"/>
            <Search page="Accounts" setAddcompanypage={setAddcompanypage} setShowFilter={setShowFilter} />
            <AccountsListHeader/>
            <Account role="Student" isActive={true}/>
            <Account role="Admin" isActive={false}/>
            <Account role="Professor" isActive={true}/>
            <Account role="Student" isActive={true}/>
            <Account role="Company" isActive={false}/>
            </>
);
    }
    return(
   <>
    <div className="admincontainer">
        <SidebarByUser role="admin"/>
       <div className="adminwrapper">
        <div className="adwrapper">
           {content} 
        </div>
        </div> 
    </div>
    {showFilter && <div className="doyouwant" onClick={hideFilter}>
    <div className="filterbox" onClick={(e) => { e.stopPropagation();}}>
    <label>Role:</label>
        <select name="Feild" id="Feild">
            <option value="All">All</option>
            <option value="Admin">Admin</option>
            <option value="Professor">Professor</option>
            <option value="Student">Student</option>
            <option value="Company">Company</option>
        </select>
       <label>Active:</label>
        <select name="Year" id="Year">
            <option value="All">All</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
        </select>
        <label>Last Activity:</label>
        <input type="text" placeholder="dd/mm/yyyy" />
        <label>Date Added:</label>
        <input type="text" placeholder="dd/mm/yyyy"/>
        <div className="yesno">
            <button className="cancel" onClick={hideFilter}>Cancel</button>
            <button className="yes"> Filter </button>
        </div>
    </div>
    </div>}
    </>
    );
}