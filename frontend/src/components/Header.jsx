// In frontend/src/components/Header.jsx
import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import styles from './Header.module.css'; // Uses the new professional styles
import ProfileSidebar from './ProfileSidebar';

function Header() {
  const { user, logout } = useContext(AuthContext);
  const [profileOpen, setProfileOpen] = useState(false);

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
              <button className={styles.iconButton} aria-label="notifications">🔔</button>
              <button className={styles.iconButton} aria-label="messages">✉️</button>

              <button
                className={styles.profileButton}
                onClick={() => setProfileOpen(true)}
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
      {profileOpen && <div className={styles.overlay} onClick={() => setProfileOpen(false)} />}

      <ProfileSidebar user={user} open={profileOpen} onClose={() => setProfileOpen(false)} onLogout={logout} />
    </header>
  );
}

export default Header;