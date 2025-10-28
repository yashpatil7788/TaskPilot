// In frontend/src/components/Header.jsx
import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import styles from './Header.module.css'; // Uses the new professional styles
import ProfileSidebar from './ProfileSidebar';
import NotificationsDropdown from './NotificationsDropdown';
import MessagesDropdown from './MessagesDropdown';

function Header() {
  const { user, logout } = useContext(AuthContext);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [messagesOpen, setMessagesOpen] = useState(false);

  // sample data (UI-only)
  const sampleNotifications = [
    { id: 1, title: 'Leave Approved', description: 'Your leave for Oct 22 has been approved.', time: '2h', from: 'HR', unread: true },
    { id: 2, title: 'New Policy', description: 'Updated remote work policy published.', time: '1d', from: 'Admin', unread: false },
  ];

  const sampleMessages = [
    { id: 1, from: 'Alice', snippet: 'Can you review the Q3 numbers?', time: '3h' },
    { id: 2, from: 'Bob', snippet: 'Ready for the meeting?', time: '1d' },
  ];

  return (
    <header className={styles.header}>
      <nav className={`${styles.nav} container`}>
        {/* Logo with orange accent */}
        <Link to="/dashboard" className={styles.logo}>
          Task<span className={styles.logoAccent}>Pilot</span>
        </Link>
        
        {user && (
          <div className={styles.navMenu}>
            <div className={styles.leftLinks}>
              <Link to="/dashboard" className={styles.navLink}>Home</Link>
              {user.role === 'Admin' && (
                <Link to="/admin/invites" className={styles.navLink}>Invite</Link>
              )}
              <Link to="/leave" className={styles.navLink}>Leave</Link>
              <Link to="/attendance" className={styles.navLink}>Attendance</Link>
              <Link to="/payroll" className={styles.navLink}>Payroll</Link>
            </div>

            <div className={styles.searchWrapper}>
              <input
                className={styles.searchInput}
                placeholder="Search TaskPilot — people, posts, teams, tasks..."
                aria-label="search"
              />
            </div>

            <div className={styles.icons}>
              <div className={styles.iconGroup}>
                <button
                  className={styles.iconButton}
                  aria-label="notifications"
                  onClick={() => { setNotificationsOpen(v => !v); setMessagesOpen(false); setProfileOpen(false); }}
                >
                  🔔
                  <span className={styles.badge}>2</span>
                </button>

                <button
                  className={styles.iconButton}
                  aria-label="messages"
                  onClick={() => { setMessagesOpen(v => !v); setNotificationsOpen(false); setProfileOpen(false); }}
                >
                  ✉️
                  <span className={styles.badge}>2</span>
                </button>
              </div>

              <button
                className={styles.profileButton}
                onClick={() => { setProfileOpen(true); setMessagesOpen(false); setNotificationsOpen(false); }}
                aria-haspopup="dialog"
                aria-expanded={profileOpen}
              >
                <span className={styles.profileAvatar}>{user.name ? user.name.charAt(0) : 'U'}</span>
                <span className={styles.profileName}>{user.name}</span>
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* overlay to close sidebar when clicking outside */}
      {(profileOpen || notificationsOpen || messagesOpen) && (
        <div
          className={styles.overlay}
          onClick={() => { setProfileOpen(false); setNotificationsOpen(false); setMessagesOpen(false); }}
        />
      )}

      <NotificationsDropdown
        open={notificationsOpen}
        items={sampleNotifications}
        onClose={() => setNotificationsOpen(false)}
        onMarkAllRead={() => { /* UI-only: you can wire to API */ setNotificationsOpen(false); }}
      />

      <MessagesDropdown open={messagesOpen} items={sampleMessages} onClose={() => setMessagesOpen(false)} />

      <ProfileSidebar user={user} open={profileOpen} onClose={() => setProfileOpen(false)} onLogout={logout} />
    </header>
  );
}

export default Header;