import React from 'react';
import './ScheduleCard.css'; // Import the CSS
import { OnlineIcon, PresentialIcon } from '../icons/projectIcons';

const ScheduleCard = ({ type, title, date, time, duration, locationOrLink, status }) => {
    const icon= type === 'Online' ? (<OnlineIcon/>) : (<PresentialIcon/>);
  return (
    <div className={`schedule-card ${type.toLowerCase()}`}>
      <div className={`meeting-type ${type.toLowerCase()}`}>
        {icon} {type === 'Online' ? ' Online Meeting' : ' Presential Meeting'}
      </div>
      <div className="details">
        <div><span>Title:</span> {title}</div>
        <div><span>Date:</span> {date}</div>
        <div><span>Time:</span> {time}</div>
        <div><span>Duration:</span> {duration}</div>
        <div>
          <span>{type === 'Online' ? 'Link:' : 'Location:'}</span> {locationOrLink}
        </div>
      </div>
      <div className={`status ${status.toLowerCase()}`}>
        ● {status}
      </div>
    </div>
  );
};

export default ScheduleCard;
