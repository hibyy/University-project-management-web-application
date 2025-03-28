import { useState } from 'react';
import './ProjectItem.css';
import { motion } from "framer-motion";
import axios from "axios";

function XIcon(){
    return(
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5.95184 7.34127L6.30539 6.98771L5.95184 6.63416L0.66244 1.34476C0.572934 1.25074 0.523467 1.12555 0.524595 0.995655C0.525734 0.864557 0.578319 0.739151 0.671023 0.646447C0.763727 0.553743 0.889133 0.501158 1.02023 0.500019C1.15013 0.49889 1.27532 0.548358 1.36933 0.637864L6.65873 5.92727L7.01229 6.28082L7.36584 5.92727L12.6552 0.637861C12.7493 0.548357 12.8744 0.49889 13.0043 0.500019C13.1354 0.501158 13.2608 0.553743 13.3536 0.646447C13.4463 0.73915 13.4988 0.864556 13.5 0.995655C13.5011 1.12555 13.4516 1.25074 13.3621 1.34475L8.07273 6.63416L7.71918 6.98771L8.07273 7.34127L13.3622 12.6307C13.4516 12.7247 13.5011 12.8499 13.5 12.9798C13.4988 13.1109 13.4463 13.2363 13.3536 13.329C13.2608 13.4217 13.1354 13.4743 13.0043 13.4754C12.8745 13.4765 12.7493 13.4271 12.6553 13.3376L7.36584 8.04816L7.01229 7.6946L6.65873 8.04816L1.36573 13.3412L1.36568 13.3411L1.35964 13.3474C1.31352 13.3951 1.25835 13.4332 1.19735 13.4594C1.13634 13.4856 1.07073 13.4994 1.00434 13.5C0.937958 13.5006 0.872118 13.4879 0.810666 13.4628C0.749219 13.4376 0.693393 13.4005 0.646447 13.3536C0.5995 13.3066 0.562373 13.2508 0.537233 13.1893C0.512093 13.1279 0.499442 13.062 0.500019 12.9957C0.500596 12.9293 0.514389 12.8637 0.540593 12.8027C0.566798 12.7417 0.604889 12.6865 0.652644 12.6404L0.652697 12.6404L0.658842 12.6343L5.95184 7.34127Z" fill="#FF6600" stroke="#FF6600"/>
</svg>

    );
}
function CheckIcon(){
    return(
        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1 10L5 16L15 1" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

    );
}
function HatIcon(){
    return(
        <svg width="115" height="90" viewBox="0 0 115 90" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M15.4469 34.6312C13.9525 45.2733 13.062 55.9813 12.7792 66.7106C28.4204 72.7885 43.3963 80.2527 57.5 89C71.6054 80.2524 86.5832 72.7882 102.226 66.7106C101.943 55.9813 101.053 45.2733 99.5585 34.6312M99.5585 34.6312C104.313 33.1452 109.132 31.7704 114 30.517C96.2691 18.954 77.342 9.06606 57.5 1C37.6579 9.06776 18.7307 18.9574 1 30.522C5.85334 31.7685 10.669 33.1388 15.4415 34.6312C29.9407 39.1659 44.0088 44.8159 57.5 51.5225C70.9893 44.8158 85.061 39.1658 99.5585 34.6312ZM28.9756 59.1596C30.0564 59.1596 31.0928 58.7602 31.857 58.0493C32.6212 57.3384 33.0505 56.3742 33.0505 55.3689C33.0505 54.3635 32.6212 53.3993 31.857 52.6884C31.0928 51.9775 30.0564 51.5781 28.9756 51.5781C27.8949 51.5781 26.8584 51.9775 26.0942 52.6884C25.33 53.3993 24.9007 54.3635 24.9007 55.3689C24.9007 56.3742 25.33 57.3384 26.0942 58.0493C26.8584 58.7602 27.8949 59.1596 28.9756 59.1596ZM28.9756 59.1596V40.5851C38.1943 35.2545 47.7164 30.392 57.5 26.0187M19.4295 84.3956C22.461 81.5824 24.8651 78.2395 26.5033 74.5592C28.1416 70.8789 28.9818 66.9336 28.9756 62.9503V55.3689" stroke="#FF6000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

    );
}
function GoBackIcon({handleGoBackCLick}){
    return(
        <svg onClick={handleGoBackCLick} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 15L3 9M3 9L9 3M3 9H15C16.5913 9 18.1174 9.63214 19.2426 10.7574C20.3679 11.8826 21 13.4087 21 15C21 16.5913 20.3679 18.1174 19.2426 19.2426C18.1174 20.3679 16.5913 21 15 21H12" stroke="#225375" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

    );
}
function ProjectFileIcon(){
    return(
        <svg width="21" height="24" viewBox="0 0 21 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M19.6891 14.5385V11.5769C19.6891 10.5671 19.2461 9.59856 18.4575 8.88448C17.6689 8.1704 16.5993 7.76923 15.4841 7.76923H13.6152C13.2434 7.76923 12.8869 7.63551 12.624 7.39748C12.3612 7.15945 12.2135 6.83662 12.2135 6.5V4.80769C12.2135 3.79783 11.7704 2.82933 10.9818 2.11525C10.1932 1.40117 9.12367 1 8.00842 1H5.67228M8.47565 1H2.40168C1.62795 1 1 1.56862 1 2.26923V21.7308C1 22.4314 1.62795 23 2.40168 23H18.2874C19.0612 23 19.6891 22.4314 19.6891 21.7308V11.1538C19.6891 8.46088 18.5077 5.87821 16.4048 3.97399C14.3018 2.06978 11.4496 1 8.47565 1Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

    );
}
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
  function RefusePhoto() {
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
        {/* Animated Background Rectangles */}
        <motion.rect
          opacity="0.5"
          x="20.1227"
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
  
        {/* Animated Main Circle */}
        <motion.circle
          cx="114.045"
          cy="112.045"
          r="82.045"
          fill="#FF6600"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        />
  
        {/* Animated "X" Cross Mark */}
        <motion.path
          d="M90 90 L140 140 M140 90 L90 140"
          stroke="white"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: "easeInOut", delay: 0.8 }}
        />
      </motion.svg>
    );
  }
  
 
export default function ProjectItem({sujetId ,title,description,encadrants,document,niveau,feild,role,isZoomed,setIsZoomed,isValidated}){
    
    const [ProjectItemClass,setProjectItemClass]=useState("projectlistitemcontainer");
    const [validated,setValidated]=useState(false);
    const [refused,setRefused]=useState(false);
    const [showDoYouWant,setShowDoYouWant]=useState(false);
    const [showRefuse,setShowRefuse]=useState(false);
    const [showSucces,setShowSuccess]=useState(false);
    const [showValidateSuccess,setShowValidateSuccess]=useState(false);
    const [showRefuseSuccess,setShowRefuseSuccess]=useState(false);
    const [showDeleteSuccess,setShowDeleteSuccess]=useState(false);
    const [deleted,setDeleted]=useState(false);
    const hidecondition=!(isZoomed && ProjectItemClass ==="projectlistitemcontainer") && !deleted;
    const [showDelete,setShowDelete]=useState(false);
    const [showModify,setShowModify]=useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const hideDoYouWant = () => {
      setShowDoYouWant(false);
      setShowRefuse(false);
    };
  
    const [reason, setReason] = useState(""); // ✅ State to store reason

    // ❌ Handle Refuse Project
    const handleRefuse = async () => {
      if (!reason.trim()) {
        setError("Please provide a reason for refusal.");
        return;
      }
    
      try {
        setLoading(true);
        setError(null);
    
        const response = await axios.patch(
          `http://localhost:3000/${sujetId}/reject`, // ✅ Correct endpoint
          { reason }, // ✅ Send reason in request body
          { withCredentials: true }
        );
    
        console.log("Refuse Response:", response.data);
    
        setRefused(true);
        setShowRefuse(false);
        setShowRefuseSuccess(true);
        setShowSuccess(true);
    
        setTimeout(() => {
          setShowRefuseSuccess(false);
          setShowSuccess(false);
        }, 3000);
      } catch (err) {
        setError("Failed to refuse project");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
  

  // ✅ Handle Validate Project
  const handleValidate = async () => {
    try {
      setLoading(true);
      setError(null);
  
      const response = await axios.patch( // ✅ Change PUT → PATCH
        `http://localhost:3000/${sujetId}/validate`, // ✅ Correct URL structure
        { approved: true },
        { withCredentials: true }
      );
  
      console.log("Validate Response:", response.data);
  
      setValidated(true);
      setShowDoYouWant(false);
      setShowValidateSuccess(true);
      setShowSuccess(true);
  
      
    } catch (err) {
      setError("Failed to validate project");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  

      let annee;
     switch(niveau){
      case 1:
        annee="1st";
        break;
        case 2:
        annee="2nd";
        break;
        case 3:
        annee="3rd";
        break;
        case 4:
        annee="4th";
        break;
        case 5:
        annee="5th";
        break;
        default:
          annee="3rd";
     }
    
     function handleDelete(){
         if (!isZoomed){setDeleted(true);} else {
            setTimeout(() => {
                setIsZoomed(false);
                 }, 3000); // Change time here if needed
         }
           setShowDelete(false);
           setShowSuccess(true);
           setShowDeleteSuccess(true);
           setTimeout(() => {
            setDeleted(true);
             }, 3000); // Change time here if needed
     }
   
    let buttonscontent;
    function showValidatePopUp(){
        setShowDoYouWant(true);
    }
    function showRefusePopUp(){
        setShowRefuse(true);
    }
    function showDeletePopUp(){
        setShowDelete(true);
    }
    function hideDelete(){
        setShowDelete(false);
    }
    function showmodifyPopUp(){
        setShowModify(true);
    }
    function hideModify(){
        setShowModify(false);
    }
    if (role==='professor' || role==='company'){
        buttonscontent=(
            <>
                <div id='btn1' className="button">
                    <button className="modify" onClick={(e) => { e.stopPropagation(); showmodifyPopUp(); }}>Modify</button>
                </div>
                <div className="button">
                    <button className="delete" onClick={(e) => { e.stopPropagation(); showDeletePopUp(); }}>Delete</button>
                </div>
            </>  
        );
    } else if (role==='admin') {
        if (isValidated==="accepted" || validated) {
            buttonscontent=( <div className="validated">
                <button><CheckIcon/>Validated</button>
            </div>);
        } else if (isValidated==="rejected" || refused){
           buttonscontent=( <div className="refused">
            <button><XIcon/>Refused</button>
        </div>);
        } else {
            buttonscontent = (
                <>
                    <div id='btn1' className="button">
                        <button className="modify" onClick={(e) => { e.stopPropagation(); showRefusePopUp(); }}>Refuse</button>
                    </div>
                    <div className="button">
                        <button className="delete" onClick={(e) => { e.stopPropagation(); showValidatePopUp(); }}>Validate</button>
                    </div>
                </>
            );
        }
    }  
    function handleProjectItemCLick(){
       if (!isZoomed){ 
            setProjectItemClass("bigprojectlistitemcontainer");
        setIsZoomed(!isZoomed);
        }
    }
    function handleGoBackCLick(){
        if (isZoomed){ 
             setProjectItemClass("projectlistitemcontainer");
            setIsZoomed(!isZoomed);
         }
     }
    
    
    function triggerFileInput() {
        // Trigger the hidden file input when the paperclip icon is clicked
        document.getElementById('file-upload').click();
    }
    const [year, setYear] = useState('All');

    const handleYearChange = (event) => {
      setYear(event.target.value);
    };
    return( 
        hidecondition && (
            <>
          {/* Refuse Project Modal */}
          {showRefuse && (
  <div className="doyouwant">
    <div className="doyouwantwrapper">
      <p>Do you want to refuse this project?</p>
      <textarea
        name="reason"
        id="reason"
        placeholder="If yes, please provide a reason..."
        value={reason} // ✅ Bind to state
        onChange={(e) => setReason(e.target.value)} // ✅ Update state on input
      ></textarea>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div className="yesno">
        <button className="cancel" onClick={() => setShowRefuse(false)} disabled={loading}>
          Cancel
        </button>
        <button className="yes" onClick={handleRefuse} disabled={loading}>
          {loading ? "Processing..." : "Yes"}
        </button>
      </div>
    </div>
  </div>
)}


      {/* Validate Project Modal */}
      {showDoYouWant && (
        <div className="doyouwant">
          <div className="doyouwantwrapper">
            <p>Do you want to validate this project?</p>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <div className="yesno">
              <button className="cancel" onClick={() => setShowDoYouWant(false)} disabled={loading}>
                Cancel
              </button>
              <button className="yes" onClick={handleValidate} disabled={loading}>
                {loading ? "Processing..." : "Yes"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success & Error Messages */}
     
      
            {showDelete && <div className="doyouwant">
            <div className="doyouwantwrapper">
                <p>Do you want to delete this project?</p>
                <div className="yesno">
                    <button className="cancel" onClick={hideDelete}>Cancel</button>
                    <button className="yes" onClick={handleDelete}>Yes</button>
                </div>
            </div>
            </div>}
            {showModify &&  <div className="doyouwant">
           
               <div className="filterbox">
               <label >Title:</label>
                <input type="text" />
                <label >Desription:</label>
                <textarea name="description" id="description"></textarea>
                <label>Year:</label>
      <select name="Year" id="Year" value={year} onChange={handleYearChange}>
        <option value="All">All</option>
        <option value="2nd">2nd</option>
        <option value="3rd">3rd</option>
        <option value="4th">4th</option>
        <option value="5th">5th</option>
      </select>

      {year === '4th' || year === '5th' ? (
        <>
          <label>Field:</label>
          <select name="Field" id="Field">
            <option value="All">All</option>
            <option value="SIW">SIW</option>
            <option value="ISI">ISI</option>
            <option value="AI">AI</option>
          </select>
        </>
      ) : null}
                <label >Project file:</label>
                <div class="file-upload-container">
    <label for="file-upload">
        <span>Project File</span>
        <i class="fas fa-file-alt"></i>
    </label>
    <input type="file" id="file-upload"/>
    <i class="fas fa-paperclip icon" onclick={triggerFileInput}></i>
</div>
                <div className="yesno">
                    <button className="cancel" onClick={hideModify}>Cancel</button>
                    <button className="yes">Modify</button>
                </div>
               
            </div>
            </div>
            }
            <div className={ProjectItemClass} onClick={handleProjectItemCLick}>
                <div className="projectlistitem">
                   {(showSucces && ProjectItemClass==="bigprojectlistitemcontainer") ? 
                   <>
                  {showValidateSuccess &&  <div className="validatesuccess">
                   <CheckPhoto/>
                   <h1>This Ptoject Has Been Validated</h1>
                   </div>}
                   {showRefuseSuccess &&  <div className="validatesuccess">
                   <RefusePhoto/>
                   <h1>This Ptoject Has Been Refused</h1>
                   </div>}
                   {showDeleteSuccess && <div className="validatesuccess">
                   <RefusePhoto/>
                   <h1>This Ptoject Has Been Deleted</h1>
                   </div>
                   }
                   </>
                   : 
                   <>
              <div className="title">
                 {isZoomed? <h2>{title}</h2>: <h2>{title.length > 30 ? title.slice(0, 30) + "..." : title}</h2>}
                  <GoBackIcon handleGoBackCLick={handleGoBackCLick} />
              </div>
              <div className="projectdescription">
                  <span>Description:</span>
                  {isZoomed ? <p>{description}</p>:<p>{description.length > 136 ? description.slice(0, 136) + "..." : description}</p>}
              </div>
              <div className="projectsupervisors">
                  <span>Supervior(s):</span>
                  <ul>
                      {encadrants.map((encadrant)=>
                      (
                        <li key={encadrant.id}>
                          {encadrant.nom } {encadrant.prenom}
                        </li>
                      ))}
                  </ul>
              </div>
              {(niveau===4 || niveau===5) && <div className="feild">
                <span>feild</span>
                <ul>
                  <li>{feild}</li>
                </ul>
              </div>}
              <div className="projectfile">
                  <button onClick={() => window.open(document, "_blank")}><ProjectFileIcon /><b>Project File</b></button>
              </div>
             
              <div className="buttonss">
                 {buttonscontent}
              </div>
              <div className="bywho">
                  <p><b>By:Mr.Bensaber</b></p>
              </div>
              <div className="year">
                  <p>{annee}<br/>Year</p>
                  <HatIcon/>
              </div>
              </>
                   }
                </div>
            </div>
            </>
        )
    );
}