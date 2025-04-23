import './NotificationsDropdown.css';
import { CheckIcon, XIcon } from '../icons/projectIcons';

export default function NotificationsDropdown({ invitations, onAccept, onDecline }) {
  // Helper functions for avatar display
  const getRandomColor = (userId) => {
    const colors = [
      '#FF5733', '#33FF57', '#3357FF', '#F333FF', '#FF33A8',
      '#33FFF5', '#FF8C33', '#8C33FF', '#33FF8C', '#FF3385'
    ];
    return colors[userId.toString().split('').reduce((a,b) => a + parseInt(b), 0) % colors.length];
  };

  const getInitials = (name) => {
    if (!name) return '?';
    const parts = name.split(' ');
    return parts.map(part => part[0]?.toUpperCase() || '').join('').substring(0, 2);
  };

  return (
    <div className="notifications-dropdown">
      <div className="dropdown-content">
        {invitations.map((invitation, index) => (
          <div key={index} className="invitation-item">
            <div className="invitation-info">
              {/* Add the avatar before the sender name */}
              <div className="sender-avatar">
                {invitation.profilURL ? (
                  <img src={invitation.profilURL} alt={invitation.sender} />
                ) : (
                  <div 
                    className="avatar-initials" 
                    style={{ 
                      backgroundColor: getRandomColor(invitation.id || index),
                      color: '#fff'
                    }}
                  >
                    {getInitials(invitation.sender)}
                  </div>
                )}
              </div>
              <span className="sender-name">{invitation.sender}</span>
              <span className="invitation-message">sent you an invitation</span>
              <div className="invitation-role">{invitation.role}</div>
            </div>
            <div className="action-buttons">
              <button className="accept-btn" onClick={() => onAccept(invitation.id)}>
                <CheckIcon className="icon" />
              </button>
              <button className="decline-btn" onClick={() => onDecline(invitation.id)}>
                <XIcon className="icon" />
              </button>
            </div>
          </div>
        ))}
        <div className="see-more">See more</div>
      </div>
    </div>
  );
}