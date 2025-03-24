import React from 'react';
import SidebarByUser from '../components/SidebarByUser.jsx';
import MultiStepForm from '../components/MultiStepForm.jsx';
import './Admin.css'; 
import Header from '../components/Header.jsx';

const SubEnseignant = () => {
  return (
    <div className="admincontainer">
      <SidebarByUser role="enseignant" />
      <div className="adminwrapper">
        <div className="adwrapper">
                            <Header page="Projects" userrole="Admin" username="Imane Meksali"/>       
        
          <MultiStepForm />
        </div>
      </div>
    </div>
  );
};

export default SubEnseignant;
