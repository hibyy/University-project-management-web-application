import './NotificationsDropdown.css';
import { CheckIcon, XIcon } from '../icons/projectIcons';

export default function NotificationsDropdown({ invitations, onAccept, onDecline, loading, error }) {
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

  const getSenderName = (sender) => {
    return `${sender.prenom} ${sender.nom}`;
  };

  const getTeamSkills = (equipe) => {
    return equipe.skillsRequired?.join(', ') || 'No skills specified';
  };

  return (
    <div className="notifications-dropdown">
      <div className="dropdown-content">
        {loading && <div className="loading-message">Loading notifications...</div>}
        {error && <div className="error-message">{error}</div>}
        
        {!loading && !error && invitations.length === 0 && (
          <div className="empty-message">No new notifications</div>
        )}

        {invitations.map((invitation) => (
          <div key={invitation.id} className="invitation-item">
            <div className="invitation-info">
              <div className="sender-avatar">
                <div 
                  className="avatar-initials" 
                  style={{ 
                    backgroundColor: getRandomColor(invitation.sender.id),
                    color: '#fff'
                  }}
                >
                  {getInitials(getSenderName(invitation.sender))}
                </div>
              </div>
              <span className="sender-name">{getSenderName(invitation.sender)}</span>
              <span className="invitation-message">Sent invitation request to join your team</span>
              <div className="invitation-details">
                <div className="team-skills">Skills: {getTeamSkills(invitation.equipe)}</div>
              </div>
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
      </div>
    </div>
  );
}