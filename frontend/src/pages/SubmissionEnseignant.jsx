import React from 'react';
import SidebarByUser from '../components/SidebarByUser.jsx';
import MultiStepForm from '../components/MultiStepForm.jsx';
import './Admin.css'; 

const SubEnseignant = () => {
  return (
    <div className="admincontainer">
      <SidebarByUser role="enseignant" />
      <div className="adminwrapper">
        <div className="adwrapper">
          <span className='pagename'><b>Submission</b></span>

          <MultiStepForm />
        </div>
      </div>
    </div>
  );
};

export default SubEnseignant;
