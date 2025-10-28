import React from 'react';
import styles from './NotificationsDropdown.module.css';

export default function NotificationsDropdown({ open, items = [], onClose, onMarkAllRead }) {
  return (
    <div className={`${styles.dropdown} ${open ? styles.open : ''}`} role="menu" aria-hidden={!open}>
      <div className={styles.header}>
        <div className={styles.title}>Notifications</div>
        <button className={styles.markAll} onClick={onMarkAllRead}>Mark all read</button>
      </div>

      <div className={styles.list}>
        {items.length === 0 && <div className={styles.empty}>You're all caught up 🎉</div>}
        {items.map(n => (
          <div key={n.id} className={`${styles.item} ${n.unread ? styles.unread : ''}`}>
            <div className={styles.avatar}>{n.from ? n.from.charAt(0) : 'N'}</div>
            <div className={styles.content}>
              <div className={styles.row}>
                <div className={styles.text}>{n.title}</div>
                <div className={styles.time}>{n.time}</div>
              </div>
              <div className={styles.desc}>{n.description}</div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.footer}>
        <button className={styles.viewAll} onClick={onClose}>View all notifications</button>
      </div>
    </div>
  );
}
