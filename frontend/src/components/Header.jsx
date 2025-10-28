// In frontend/src/components/Header.jsx
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import styles from './Header.module.css'; // Uses the new professional styles

function Header() {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className={styles.header}>
      <div className={styles.topStrip}>
        <div className={`${styles.topStripInner} container`}>
          <div className={styles.deliver}>Deliver to: <strong>Your Office</strong></div>
          <div className={styles.topLinks}>
            <a href="#" className={styles.topLink}>Today's Deals</a>
            <a href="#" className={styles.topLink}>Customer Service</a>
            <a href="#" className={styles.topLink}>Gift Cards</a>
          </div>
        </div>
      </div>
      <nav className={`${styles.nav} container`}>
        {/* Updated logo to use the new span style */}
        <Link to="/dashboard" className={styles.logo}>
          Task<span>Pilot</span>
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
              <span className={styles.welcome}>Hi, {user.name}</span>
              <button onClick={logout} className={styles.logoutButton}>
                Logout
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;