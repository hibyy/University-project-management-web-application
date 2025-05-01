import React from 'react';
import './ScheduleCard.css'; // Import the CSS
import { OnlineIcon, PresentialIcon } from '../icons/projectIcons';

const ScheduleCard = ({ type, title, date, time, duration, locationOrLink, status }) => {
    const icon= type === 'ONLINE' ? (<OnlineIcon/>) : (<PresentialIcon/>);
  return (
    <div className={`schedule-card ${type.toLowerCase()}`}>
      <div className={`meeting-type ${type.toLowerCase()}`}>
        {icon} {type === 'ONLINE' ? ' Online Meeting' : ' Presential Meeting'}
      </div>
      <div className="details">
        <div><span>Title:</span> {title}</div>
        <div><span>Date:</span> {date.substring(0, 10)}</div>
        <div><span>Time:</span> {time}</div>
        <div><span>Duration:</span> {duration}</div>
        <div>
          <span>{type === 'ONLINE' ? 'Link:' : 'Location:'}</span> {locationOrLink}
        </div>
      </div>
      <div className={`status ${status.toLowerCase()}`}>
        ● {status}
      </div>
    </div>
  );
};

export default ScheduleCard;
