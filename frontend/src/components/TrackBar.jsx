import React, { useState } from 'react';
import './TrackBar.css';

const tabs = ["Schedules", "Tasks", "Feedbacks", "Documents"];

export default function TrackBar({setPage}){
  const [activeTab, setActiveTab] = useState("Schedules");

  return (
    <div className="topnav-container">
      {tabs.map((tab) => (
        <div
          key={tab}
          className={`topnav-tab ${activeTab === tab ? 'active' : ''}`}
          onClick={() => {setActiveTab(tab); setPage(tab);}}
        >
          {tab}
        </div>
      ))}
    </div>
  );
};

