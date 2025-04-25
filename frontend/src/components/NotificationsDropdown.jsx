import './NotificationsDropdown.css';
import { CheckIcon, XIcon } from '../icons/projectIcons';

export default function NotificationsDropdown({ invitations, onAccept, onDecline, loading, error, isTeamLeader }) {
  // Helper functions copied from TeamCard
  const getRandomColor = (userId) => {
    const colors = [
      '#DCDCDC', '	#DCDCDC', '	#DCDCDC', '	#DCDCDC', '	#DCDCDC',
      '	#DCDCDC', '	#DCDCDC', '	#DCDCDC', '	#DCDCDC', '	#DCDCDC'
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

  /*const getTeamSkills = (equipe) => {
    return equipe.skillsRequired?.join(', ') || 'No skills specified';
  }; */

  const getSenderSkills = (sender) => {
    return sender.skills?.join(', ') || 'No skills specified';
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
              <div className="sender-avatar-container">
                <a
                  href={`/profile/${invitation.sender.id}`}
                  className="avatar-link"
                  title={getSenderName(invitation.sender)}
                >
                  <span className="avatar">
                    {invitation.sender.avatarUrl ? (
                      <img 
                        src={invitation.sender.avatarUrl} 
                        alt={getSenderName(invitation.sender)} 
                        className="avatar-image"
                      />
                    ) : (
                      <div 
                        className="avatar-initials" 
                        style={{ 
                          backgroundColor: getRandomColor(invitation.sender.id),
                          color: '#fff'
                        }}
                      >
                        {getInitials(getSenderName(invitation.sender))}
                      </div>
                    )}
                  </span>
                </a>
              </div>
              <div className="sender-details">
                <span className="sender-name">{getSenderName(invitation.sender)}</span>
                <span className="invitation-message">Sent invitation request to join your team</span>
                <div className="invitation-details">
                  <div className="sender-skills">Skills: {getSenderSkills(invitation.sender)}</div>
                 
                </div>
              </div>
            </div>
              {isTeamLeader && ( // Only show buttons if user is team leader
              <div className="action-buttons">
                <button className="accept-btn" onClick={() => onAccept(invitation.id)}>
                  <CheckIcon className="min-icon" />
                </button>
                <button className="decline-btn" onClick={() => onDecline(invitation.id)}>
                  <XIcon className="min-icon" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}