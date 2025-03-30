import { motion } from "framer-motion";

export function OrangeCircleIcon(){
    return(<svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="7.5" cy="7.5" r="7.5" fill="#FF6600"/>
        </svg>
        );
}
export function BlueCircleIcon(){
    return(
       <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="7.5" cy="7.5" r="7.5" fill="#205375"/>
        </svg>
        
        );
}
export function MoreIcon(){
    return(<svg width="5" height="25" viewBox="0 0 5 25" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.25 3.5C1.91848 3.5 1.60054 3.3683 1.36612 3.13388C1.1317 2.89946 1 2.58152 1 2.25C1 1.91848 1.1317 1.60054 1.36612 1.36612C1.60054 1.1317 1.91848 1 2.25 1C2.58152 1 2.89946 1.1317 3.13388 1.36612C3.3683 1.60054 3.5 1.91848 3.5 2.25C3.5 2.58152 3.3683 2.89946 3.13388 3.13388C2.89946 3.3683 2.58152 3.5 2.25 3.5ZM2.25 13.5C1.91848 13.5 1.60054 13.3683 1.36612 13.1339C1.1317 12.8995 1 12.5815 1 12.25C1 11.9185 1.1317 11.6005 1.36612 11.3661C1.60054 11.1317 1.91848 11 2.25 11C2.58152 11 2.89946 11.1317 3.13388 11.3661C3.3683 11.6005 3.5 11.9185 3.5 12.25C3.5 12.5815 3.3683 12.8995 3.13388 13.1339C2.89946 13.3683 2.58152 13.5 2.25 13.5ZM2.25 23.5C1.91848 23.5 1.60054 23.3683 1.36612 23.1339C1.1317 22.8995 1 22.5815 1 22.25C1 21.9185 1.1317 21.6005 1.36612 21.3661C1.60054 21.1317 1.91848 21 2.25 21C2.58152 21 2.89946 21.1317 3.13388 21.3661C3.3683 21.6005 3.5 21.9185 3.5 22.25C3.5 22.5815 3.3683 22.8995 3.13388 23.1339C2.89946 23.3683 2.58152 23.5 2.25 23.5Z" stroke="#112B3C" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        );
}
export function Circle({className}){
    return(
        <a href="#">
        <div className="outercircle">
                <div className="innercircle">
                <i class={className} ></i>
                </div>
            </div></a>  
    )
}
export function XIcon(){
    return(
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5.95184 7.34127L6.30539 6.98771L5.95184 6.63416L0.66244 1.34476C0.572934 1.25074 0.523467 1.12555 0.524595 0.995655C0.525734 0.864557 0.578319 0.739151 0.671023 0.646447C0.763727 0.553743 0.889133 0.501158 1.02023 0.500019C1.15013 0.49889 1.27532 0.548358 1.36933 0.637864L6.65873 5.92727L7.01229 6.28082L7.36584 5.92727L12.6552 0.637861C12.7493 0.548357 12.8744 0.49889 13.0043 0.500019C13.1354 0.501158 13.2608 0.553743 13.3536 0.646447C13.4463 0.73915 13.4988 0.864556 13.5 0.995655C13.5011 1.12555 13.4516 1.25074 13.3621 1.34475L8.07273 6.63416L7.71918 6.98771L8.07273 7.34127L13.3622 12.6307C13.4516 12.7247 13.5011 12.8499 13.5 12.9798C13.4988 13.1109 13.4463 13.2363 13.3536 13.329C13.2608 13.4217 13.1354 13.4743 13.0043 13.4754C12.8745 13.4765 12.7493 13.4271 12.6553 13.3376L7.36584 8.04816L7.01229 7.6946L6.65873 8.04816L1.36573 13.3412L1.36568 13.3411L1.35964 13.3474C1.31352 13.3951 1.25835 13.4332 1.19735 13.4594C1.13634 13.4856 1.07073 13.4994 1.00434 13.5C0.937958 13.5006 0.872118 13.4879 0.810666 13.4628C0.749219 13.4376 0.693393 13.4005 0.646447 13.3536C0.5995 13.3066 0.562373 13.2508 0.537233 13.1893C0.512093 13.1279 0.499442 13.062 0.500019 12.9957C0.500596 12.9293 0.514389 12.8637 0.540593 12.8027C0.566798 12.7417 0.604889 12.6865 0.652644 12.6404L0.652697 12.6404L0.658842 12.6343L5.95184 7.34127Z" fill="#FF6600" stroke="#FF6600"/>
</svg>

    );
}
export function CheckIcon(){
    return(
        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1 10L5 16L15 1" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

    );
}
export function HatIcon(){
    return(
        <svg width="115" height="90" viewBox="0 0 115 90" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M15.4469 34.6312C13.9525 45.2733 13.062 55.9813 12.7792 66.7106C28.4204 72.7885 43.3963 80.2527 57.5 89C71.6054 80.2524 86.5832 72.7882 102.226 66.7106C101.943 55.9813 101.053 45.2733 99.5585 34.6312M99.5585 34.6312C104.313 33.1452 109.132 31.7704 114 30.517C96.2691 18.954 77.342 9.06606 57.5 1C37.6579 9.06776 18.7307 18.9574 1 30.522C5.85334 31.7685 10.669 33.1388 15.4415 34.6312C29.9407 39.1659 44.0088 44.8159 57.5 51.5225C70.9893 44.8158 85.061 39.1658 99.5585 34.6312ZM28.9756 59.1596C30.0564 59.1596 31.0928 58.7602 31.857 58.0493C32.6212 57.3384 33.0505 56.3742 33.0505 55.3689C33.0505 54.3635 32.6212 53.3993 31.857 52.6884C31.0928 51.9775 30.0564 51.5781 28.9756 51.5781C27.8949 51.5781 26.8584 51.9775 26.0942 52.6884C25.33 53.3993 24.9007 54.3635 24.9007 55.3689C24.9007 56.3742 25.33 57.3384 26.0942 58.0493C26.8584 58.7602 27.8949 59.1596 28.9756 59.1596ZM28.9756 59.1596V40.5851C38.1943 35.2545 47.7164 30.392 57.5 26.0187M19.4295 84.3956C22.461 81.5824 24.8651 78.2395 26.5033 74.5592C28.1416 70.8789 28.9818 66.9336 28.9756 62.9503V55.3689" stroke="#FF6000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

    );
}
export function GoBackIcon({handleGoBackCLick}){
    return(
        <svg onClick={handleGoBackCLick} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 15L3 9M3 9L9 3M3 9H15C16.5913 9 18.1174 9.63214 19.2426 10.7574C20.3679 11.8826 21 13.4087 21 15C21 16.5913 20.3679 18.1174 19.2426 19.2426C18.1174 20.3679 16.5913 21 15 21H12" stroke="#225375" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

    );
}
export function ProjectFileIcon(){
    return(
        <svg width="21" height="24" viewBox="0 0 21 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M19.6891 14.5385V11.5769C19.6891 10.5671 19.2461 9.59856 18.4575 8.88448C17.6689 8.1704 16.5993 7.76923 15.4841 7.76923H13.6152C13.2434 7.76923 12.8869 7.63551 12.624 7.39748C12.3612 7.15945 12.2135 6.83662 12.2135 6.5V4.80769C12.2135 3.79783 11.7704 2.82933 10.9818 2.11525C10.1932 1.40117 9.12367 1 8.00842 1H5.67228M8.47565 1H2.40168C1.62795 1 1 1.56862 1 2.26923V21.7308C1 22.4314 1.62795 23 2.40168 23H18.2874C19.0612 23 19.6891 22.4314 19.6891 21.7308V11.1538C19.6891 8.46088 18.5077 5.87821 16.4048 3.97399C14.3018 2.06978 11.4496 1 8.47565 1Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

    );
}
export function CheckPhoto() {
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
export function RefusePhoto() {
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
  export function SearchIcon({ onClick }) {
    return (
      <svg
        onClick={onClick}
        style={{ cursor: 'pointer' }}
        className="icon" // Changed "class" to "className"
        aria-hidden="true"
        viewBox="0 0 24 24"
      >
        <g>
          <path d="M21.53 20.47l-3.66-3.66C19.195 15.24 20 13.214 20 11c0-4.97-4.03-9-9-9s-9 4.03-9 9 4.03 9 9 9c2.215 0 4.24-.804 5.808-2.13l3.66 3.66c.147.146.34.22.53.22s.385-.073.53-.22c.295-.293.295-.767.002-1.06zM3.5 11c0-4.135 3.365-7.5 7.5-7.5s7.5 3.365 7.5 7.5-3.365 7.5-7.5 7.5-7.5-3.365-7.5-7.5z"></path>
        </g>
      </svg>
    );
  }
  
export function PlusIcon(){
    return(
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1 7H13M7 13V1" stroke="#EFEFEF" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

    );
}
export function FilterIcon(){
  return(<svg width="19" height="17" viewBox="0 0 19 17" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.75 3H17.5M7.75 3C7.75 3.39782 7.59196 3.77936 7.31066 4.06066C7.02936 4.34196 6.64782 4.5 6.25 4.5C5.85218 4.5 5.47064 4.34196 5.18934 4.06066C4.90804 3.77936 4.75 3.39782 4.75 3M7.75 3C7.75 2.60218 7.59196 2.22064 7.31066 1.93934C7.02936 1.65804 6.64782 1.5 6.25 1.5C5.85218 1.5 5.47064 1.65804 5.18934 1.93934C4.90804 2.22064 4.75 2.60218 4.75 3M4.75 3H1M7.75 15H17.5M7.75 15C7.75 15.3978 7.59196 15.7794 7.31066 16.0607C7.02936 16.342 6.64782 16.5 6.25 16.5C5.85218 16.5 5.47064 16.342 5.18934 16.0607C4.90804 15.7794 4.75 15.3978 4.75 15M7.75 15C7.75 14.6022 7.59196 14.2206 7.31066 13.9393C7.02936 13.658 6.64782 13.5 6.25 13.5C5.85218 13.5 5.47064 13.658 5.18934 13.9393C4.90804 14.2206 4.75 14.6022 4.75 15M4.75 15H1M13.75 9H17.5M13.75 9C13.75 9.39782 13.592 9.77936 13.3107 10.0607C13.0294 10.342 12.6478 10.5 12.25 10.5C11.8522 10.5 11.4706 10.342 11.1893 10.0607C10.908 9.77936 10.75 9.39782 10.75 9M13.75 9C13.75 8.60218 13.592 8.22064 13.3107 7.93934C13.0294 7.65804 12.6478 7.5 12.25 7.5C11.8522 7.5 11.4706 7.65804 11.1893 7.93934C10.908 8.22064 10.75 8.60218 10.75 9M10.75 9H1" stroke="#FF6000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    );
}
export function Whiteline() {
    return (
      <svg width="200" height="1" viewBox="0 0 228 1" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="-0.00439453" y1="0.509277" x2="228.004" y2="0.509277" stroke="white" />
      </svg>
    );
  }
  
  
  export function DashboardIcon() {
    return (
      <svg width="35" height="30" viewBox="0 0 35 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.5942 25V12.5" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M26.1699 25V5" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9.01807 25V20" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  
  export function AccountsIcon() {
    return (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M19.6877 7.5C19.6877 8.7432 19.1939 9.93549 18.3148 10.8146C17.4357 11.6936 16.2434 12.1875 15.0002 12.1875C13.757 12.1875 12.5647 11.6936 11.6857 10.8146C10.8066 9.93549 10.3127 8.7432 10.3127 7.5C10.3127 6.2568 10.8066 5.06451 11.6857 4.18544C12.5647 3.30636 13.757 2.8125 15.0002 2.8125C16.2434 2.8125 17.4357 3.30636 18.3148 4.18544C19.1939 5.06451 19.6877 6.2568 19.6877 7.5ZM5.62646 25.1475C5.66663 22.6879 6.67189 20.3427 8.42544 18.6176C10.179 16.8924 12.5403 15.9256 15.0002 15.9256C17.4601 15.9256 19.8214 16.8924 21.575 18.6176C23.3285 20.3427 24.3338 22.6879 24.374 25.1475C21.4332 26.496 18.2354 27.1919 15.0002 27.1875C11.6552 27.1875 8.48021 26.4575 5.62646 25.1475Z" stroke="#EFEFEF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  
  export function ProjectsIcon() {
    return (
      <svg width="35" height="30" viewBox="0 0 35 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20.4527 2.5H9.01827C8.26013 2.5 7.53303 2.76339 6.99693 3.23223C6.46084 3.70107 6.15967 4.33696 6.15967 5V25C6.15967 25.663 6.46084 26.2989 6.99693 26.7678C7.53303 27.2366 8.26013 27.5 9.01827 27.5H26.1699C26.9281 27.5 27.6552 27.2366 28.1913 26.7678C28.7273 26.2989 29.0285 25.663 29.0285 25V10L20.4527 2.5Z" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20.4526 2.5V10H29.0285" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23.3114 16.25H11.877" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23.3114 21.25H11.877" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14.7356 11.25H13.3063H11.877" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  
  
  
  export function SubmissionsIcon() {
      return (
          <svg width="35" height="35" viewBox="0 0 35 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16.25 2.5H7.5C6.83696 2.5 6.20107 2.76339 5.73223 3.23223C5.26339 3.70107 5 4.33696 5 5V25C5 25.663 5.26339 26.2989 5.73223 26.7678C6.20107 27.2366 6.83696 27.5 7.5 27.5H22.5C23.163 27.5 23.7989 27.2366 24.2678 26.7678C24.7366 26.2989 25 25.663 25 25V11.25L16.25 2.5Z" stroke="#EFEFEF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M16.25 2.5V11.25H25" stroke="#EFEFEF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          
      );
    }
    export function SettingsIcon() {
      return(
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clip-path="url(#clip0_474_639)">
        <path d="M15 18.7407C17.0711 18.7407 18.75 17.0618 18.75 14.9907C18.75 12.9197 17.0711 11.2407 15 11.2407C12.9289 11.2407 11.25 12.9197 11.25 14.9907C11.25 17.0618 12.9289 18.7407 15 18.7407Z" stroke="#EFEFEF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M24.25 18.7407C24.0836 19.1177 24.034 19.536 24.1075 19.9415C24.181 20.347 24.3743 20.7211 24.6625 21.0157L24.7375 21.0907C24.9699 21.3229 25.1543 21.5986 25.2801 21.9021C25.406 22.2056 25.4707 22.5309 25.4707 22.8595C25.4707 23.188 25.406 23.5133 25.2801 23.8168C25.1543 24.1203 24.9699 24.396 24.7375 24.6282C24.5053 24.8607 24.2296 25.0451 23.9261 25.1709C23.6226 25.2967 23.2973 25.3614 22.9688 25.3614C22.6402 25.3614 22.3149 25.2967 22.0114 25.1709C21.7079 25.0451 21.4322 24.8607 21.2 24.6282L21.125 24.5532C20.8304 24.2651 20.4562 24.0717 20.0507 23.9982C19.6452 23.9247 19.227 23.9743 18.85 24.1407C18.4803 24.2992 18.165 24.5623 17.9429 24.8976C17.7208 25.233 17.6016 25.626 17.6 26.0282V26.2407C17.6 26.9038 17.3366 27.5396 16.8678 28.0085C16.3989 28.4773 15.763 28.7407 15.1 28.7407C14.437 28.7407 13.8011 28.4773 13.3322 28.0085C12.8634 27.5396 12.6 26.9038 12.6 26.2407V26.1282C12.5903 25.7145 12.4564 25.3132 12.2156 24.9766C11.9749 24.64 11.6384 24.3836 11.25 24.2407C10.873 24.0743 10.4548 24.0247 10.0493 24.0982C9.64377 24.1717 9.2696 24.3651 8.975 24.6532L8.9 24.7282C8.66782 24.9607 8.3921 25.1451 8.0886 25.2709C7.78511 25.3967 7.45979 25.4614 7.13125 25.4614C6.80271 25.4614 6.47739 25.3967 6.1739 25.2709C5.8704 25.1451 5.59468 24.9607 5.3625 24.7282C5.13006 24.496 4.94566 24.2203 4.81985 23.9168C4.69404 23.6133 4.62928 23.288 4.62928 22.9595C4.62928 22.6309 4.69404 22.3056 4.81985 22.0021C4.94566 21.6986 5.13006 21.4229 5.3625 21.1907L5.4375 21.1157C5.72567 20.8211 5.91898 20.447 5.99251 20.0415C6.06603 19.636 6.01639 19.2177 5.85 18.8407C5.69155 18.471 5.42844 18.1557 5.09308 17.9336C4.75772 17.7115 4.36473 17.5923 3.9625 17.5907H3.75C3.08696 17.5907 2.45107 17.3273 1.98223 16.8585C1.51339 16.3896 1.25 15.7538 1.25 15.0907C1.25 14.4277 1.51339 13.7918 1.98223 13.323C2.45107 12.8541 3.08696 12.5907 3.75 12.5907H3.8625C4.27624 12.581 4.67751 12.4471 5.01412 12.2064C5.35074 11.9656 5.60714 11.6291 5.75 11.2407C5.91639 10.8637 5.96603 10.4455 5.89251 10.04C5.81898 9.63449 5.62567 9.26032 5.3375 8.96572L5.2625 8.89072C5.03006 8.65854 4.84566 8.38282 4.71985 8.07932C4.59404 7.77583 4.52928 7.45051 4.52928 7.12197C4.52928 6.79343 4.59404 6.46812 4.71985 6.16462C4.84566 5.86113 5.03006 5.58541 5.2625 5.35322C5.49468 5.12078 5.7704 4.93638 6.0739 4.81057C6.37739 4.68476 6.70271 4.62001 7.03125 4.62001C7.35979 4.62001 7.68511 4.68476 7.9886 4.81057C8.2921 4.93638 8.56782 5.12078 8.8 5.35322L8.875 5.42822C9.1696 5.71639 9.54377 5.9097 9.94926 5.98323C10.3548 6.05675 10.773 6.00712 11.15 5.84072H11.25C11.6197 5.68227 11.935 5.41917 12.1571 5.0838C12.3792 4.74844 12.4984 4.35546 12.5 3.95322V3.74072C12.5 3.07768 12.7634 2.4418 13.2322 1.97296C13.7011 1.50411 14.337 1.24072 15 1.24072C15.663 1.24072 16.2989 1.50411 16.7678 1.97296C17.2366 2.4418 17.5 3.07768 17.5 3.74072V3.85322C17.5016 4.25546 17.6208 4.64844 17.8429 4.9838C18.065 5.31917 18.3803 5.58227 18.75 5.74072C19.127 5.90712 19.5452 5.95675 19.9507 5.88323C20.3562 5.8097 20.7304 5.61639 21.025 5.32822L21.1 5.25322C21.3322 5.02078 21.6079 4.83638 21.9114 4.71057C22.2149 4.58476 22.5402 4.52001 22.8688 4.52001C23.1973 4.52001 23.5226 4.58476 23.8261 4.71057C24.1296 4.83638 24.4053 5.02078 24.6375 5.25322C24.8699 5.48541 25.0543 5.76113 25.1801 6.06462C25.306 6.36812 25.3707 6.69343 25.3707 7.02197C25.3707 7.35051 25.306 7.67583 25.1801 7.97932C25.0543 8.28282 24.8699 8.55854 24.6375 8.79072L24.5625 8.86572C24.2743 9.16032 24.081 9.53449 24.0075 9.93999C23.934 10.3455 23.9836 10.7637 24.15 11.1407V11.2407C24.3085 11.6104 24.5716 11.9257 24.9069 12.1478C25.2423 12.3699 25.6353 12.4891 26.0375 12.4907H26.25C26.913 12.4907 27.5489 12.7541 28.0178 13.223C28.4866 13.6918 28.75 14.3277 28.75 14.9907C28.75 15.6538 28.4866 16.2896 28.0178 16.7585C27.5489 17.2273 26.913 17.4907 26.25 17.4907H26.1375C25.7353 17.4923 25.3423 17.6115 25.0069 17.8336C24.6716 18.0557 24.4085 18.371 24.25 18.7407Z" stroke="#EFEFEF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
        <defs>
        <clipPath id="clip0_474_639">
        <rect width="30" height="30" fill="white" transform="translate(0 -0.00927734)"/>
        </clipPath>
        </defs>
        </svg>
        
  
      );
      
  }
  
  export function LogoutIcon() {
    return (
      <svg width="35" height="30" viewBox="0 0 35 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.2947 26.25H7.72097C6.98184 26.25 6.27298 25.9866 5.75034 25.5178C5.2277 25.0489 4.93408 24.413 4.93408 23.75V6.25C4.93408 5.58696 5.2277 4.95107 5.75034 4.48223C6.27298 4.01339 6.98184 3.75 7.72097 3.75H13.2947" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23.0488 21.25L30.016 15L23.0488 8.75" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30.0162 15H13.2949" stroke="#EFEFEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  export function EndStepLine() {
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
  export function StepLine(){
    return(<svg className='stepline'width="320" height="24" viewBox="0 0 320 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="12" fill="#FF6600"/>
        <rect x="24" y="11" width="132" height="2" fill="#112B3C" fill-opacity="0.11"/>
        <rect x="156" y="11" width="132.67" height="2" fill="#112B3C" fill-opacity="0.11"/>
        <rect x="288.67" width="24" height="24" rx="12" fill="#112B3C" fill-opacity="0.11"/>
        <path d="M298.758 9.076L299.416 9.51C299.351 9.68733 299.215 9.86 299.01 10.028C298.805 10.1867 298.534 10.322 298.198 10.434C297.871 10.5367 297.484 10.588 297.036 10.588V8.852C297.4 8.852 297.731 8.796 298.03 8.684C298.329 8.572 298.581 8.41333 298.786 8.208C299.001 7.99333 299.15 7.746 299.234 7.466H300.606V17H298.758V9.076Z" fill="black"/>
        </svg>
        
        );
}
export function Orangeline() {
    return(
        <div className="linewrapper">
        <div className="orangeline"></div>
    </div>
    )
}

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
export function NotFoundPhoto(){
    return(
        <svg xmlns="http://www.w3.org/2000/svg" width="217" height="197" viewBox="0 0 217 197" fill="none">
        
        <rect opacity="0.5" x="20.1227" width="70.4803" height="70.4803" rx="10" fill="#FF6600"/>
        <rect opacity="0.5" x="175.941" y="44.9473" width="40.1465" height="40.1465" rx="10" fill="#FF6600"/>
        <rect opacity="0.5" x="0.912109" y="102.379" width="43.1186" height="43.1186" rx="8" fill="#FF6600"/>
        <rect opacity="0.5" x="157.19" y="146.069" width="50.0385" height="50.0385" rx="8" fill="#FF6600"/>
        <circle cx="115.059" cy="107.172" r="82.045" fill="#FF6600"/>
      
    
        <circle cx="105" cy="95" r="30" stroke="white" stroke-width="6" fill="none"/>
        <line x1="128" y1="118" x2="150" y2="140" stroke="white" stroke-width="6" stroke-linecap="round"/>
      
      
        <line x1="95" y1="85" x2="115" y2="105" stroke="white" stroke-width="6" stroke-linecap="round"/>
        <line x1="115" y1="85" x2="95" y2="105" stroke="white" stroke-width="6" stroke-linecap="round"/>
      </svg>
      


      );
}