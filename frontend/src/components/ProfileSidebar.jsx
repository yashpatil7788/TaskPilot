import React from 'react';
import styles from './ProfileSidebar.module.css';

export default function ProfileSidebar({ user, open, onClose, onLogout }) {
  if (!user) return null;

  return (
    <div className={`${styles.drawer} ${open ? styles.open : ''}`} role="dialog" aria-hidden={!open}>
      <div className={styles.header}>
        <div className={styles.title}>Profile</div>
        <button className={styles.close} onClick={onClose} aria-label="Close profile">✕</button>
      </div>

      <div className={styles.body}>
        <div className={styles.hero}>
          <div className={styles.avatar}>{user.name ? user.name.charAt(0) : 'U'}</div>
          <div className={styles.info}>
            <div className={styles.name}>{user.name}</div>
            <div className={styles.email}>{user.email}</div>
            <div className={styles.role}>{user.role}</div>
          </div>
        </div>

        <div className={styles.stats}>
          <div className={styles.statCard}>
            <div className={styles.statVal}>{Math.floor(Math.random()*50)+20}</div>
            <div className={styles.statLabel}>Tasks</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statVal}>{Math.floor(Math.random()*10)}</div>
            <div className={styles.statLabel}>Leaves</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statVal}>{Math.floor(Math.random()*12)}</div>
            <div className={styles.statLabel}>Projects</div>
          </div>
        </div>

        <div className={styles.section}>
          <h4>About</h4>
          <p className={styles.bio}>{user.bio || 'Passionate about building useful products. Works remotely.'}</p>
        </div>

        <div className={styles.section}>
          <h4>Quick links</h4>
          <div className={styles.linkList}>
            <a href="/profile" className={styles.linkItem}>Edit profile</a>
            <a href="/settings" className={styles.linkItem}>Account settings</a>
            <a href="/inbox" className={styles.linkItem}>Messages</a>
          </div>
        </div>

        <div className={styles.actions}>
          <button
            className={styles.primary}
            onClick={() => {
              if (onLogout) onLogout();
              if (onClose) onClose();
            }}
          >
            Logout
          </button>

          <button className={styles.secondary} onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
