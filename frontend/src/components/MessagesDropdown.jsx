import React from 'react';
import styles from './MessagesDropdown.module.css';

export default function MessagesDropdown({ open, items = [], onClose }) {
  return (
    <div className={`${styles.dropdown} ${open ? styles.open : ''}`} role="menu" aria-hidden={!open}>
      <div className={styles.header}>
        <div className={styles.title}>Messages</div>
        <div className={styles.subtitle}>{items.length} recent</div>
      </div>

      <div className={styles.list}>
        {items.length === 0 && <div className={styles.empty}>No messages yet</div>}
        {items.map(m => (
          <div key={m.id} className={styles.item}>
            <div className={styles.avatar}>{m.from ? m.from.charAt(0) : 'M'}</div>
            <div className={styles.content}>
              <div className={styles.topRow}>
                <div className={styles.name}>{m.from}</div>
                <div className={styles.time}>{m.time}</div>
              </div>
              <div className={styles.snippet}>{m.snippet}</div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.footer}>
        <button className={styles.viewAll} onClick={onClose}>Open inbox</button>
      </div>
    </div>
  );
}
