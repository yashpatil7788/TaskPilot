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
        <div className={styles.avatar}>{user.name ? user.name.charAt(0) : 'U'}</div>
        <div className={styles.info}>
          <div className={styles.name}>{user.name}</div>
          <div className={styles.email}>{user.email}</div>
          <div className={styles.role}>{user.role}</div>
        </div>

        <div className={styles.section}>
          <h4>Details</h4>
          <div className={styles.detail}><strong>Employee ID:</strong> {user.employeeId || '-'}</div>
          <div className={styles.detail}><strong>Joined:</strong> {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '-'}</div>
        </div>

        <div className={styles.actions}>
          <button
            className={styles.logout}
            onClick={() => {
              if (onLogout) onLogout();
              if (onClose) onClose();
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
