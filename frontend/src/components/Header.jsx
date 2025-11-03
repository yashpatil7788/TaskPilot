import React, { useContext, useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import styles from './Header.module.css';
import ProfileSidebar from './ProfileSidebar';
import NotificationsDropdown from './NotificationsDropdown';
import MessagesDropdown from './MessagesDropdown';
import SearchResults from './SearchResults';
import searchService from '../services/searchService';
import { debounce } from 'lodash';

function Header() {
  const { user, logout } = useContext(AuthContext);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [messagesOpen, setMessagesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const searchRef = useRef(null);

  // Close search results when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchResults(null);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce(async (query) => {
      if (!query.trim()) {
        setSearchResults(null);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const results = await searchService.globalSearch(query);
        setSearchResults(results || { users: [], tasks: [] });
      } catch (err) {
        setError('Failed to fetch search results');
        console.error('Search error:', err);
        setSearchResults({ users: [], tasks: [] });
      } finally {
        setLoading(false);
      }
    }, 300),
    []
  );

  // Handle search input change
  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    debouncedSearch(query);
  };

  // sample data (UI-only)
  const sampleNotifications = [
    { id: 1, title: 'Leave Approved', description: 'Your leave for Oct 22 has been approved.', time: '2h', from: 'HR', unread: true },
    { id: 2, title: 'New Policy', description: 'Updated remote work policy published.', time: '1d', from: 'Admin', unread: false },
  ];

  const sampleMessages = [
    { id: 1, from: 'Alice', snippet: 'Can you review the Q3 numbers?', time: '3h', unread: true },
    { id: 2, from: 'Bob', snippet: 'Ready for the meeting?', time: '1d', unread: false },
  ];

  const notificationsUnread = sampleNotifications.some(n => n.unread);
  const messagesUnread = sampleMessages.some(m => m.unread);

  return (
    <header className={styles.header}>
      <nav className={`${styles.nav} container`}>
        {user && (
          <div className={styles.navMenu}>
            {/* Logo inside nav for centered search layout */}
            <Link to="/dashboard" className={styles.logoSmall}>
              Task<span className={styles.logoAccent}>Pilot</span>
            </Link>
            <button
              className={styles.hamburger}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileMenuOpen(v => !v)}
            >
              <span className={styles.hamburgerBar}></span>
              <span className={styles.hamburgerBar}></span>
              <span className={styles.hamburgerBar}></span>
            </button>
            <div className={styles.leftLinks}>
              <Link to="/dashboard" className={styles.navLink}>Home</Link>
              {user.role === 'Admin' && (
                <Link to="/admin/invites" className={styles.navLink}>Invite</Link>
              )}
              <Link to="/leave" className={styles.navLink}>Leave</Link>
              <Link to="/attendance" className={styles.navLink}>Attendance</Link>
              <Link to="/payroll" className={styles.navLink}>Payroll</Link>
            </div>

            <div className={styles.searchWrapper} ref={searchRef}>
              <div className={styles.searchInner}>
                <svg className={styles.searchIcon} viewBox="0 0 24 24" width="18" height="18" aria-hidden>
                  <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2" fill="none" />
                </svg>
                <input
                  className={styles.searchInput}
                  placeholder="Search — people, teams, tasks..."
                  aria-label="search"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onFocus={() => searchQuery.trim() && debouncedSearch(searchQuery)}
                />
              </div>
              <SearchResults 
                results={searchResults}
                loading={loading}
                error={error}
                onClose={() => setSearchResults(null)}
              />
            </div>

            <div className={styles.icons}>
              <div className={styles.iconGroup}>
                <button
                  className={styles.iconButton}
                  aria-label="notifications"
                  onClick={() => { setNotificationsOpen(v => !v); setMessagesOpen(false); setProfileOpen(false); }}
                >
                  <span className={styles.iconBg} aria-hidden>
                    <svg className={styles.iconSvg} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M15 17H9a2 2 0 0 1-2-2v-3c0-2.21-1.79-4-4-4V7a1 1 0 0 1 1-1h20a1 1 0 0 1 1 1v1c-2.21 0-4 1.79-4 4v3a2 2 0 0 1-2 2z" fill="white" opacity="0.95"/>
                      <path d="M13.73 21a2 2 0 0 1-3.46 0" fill="white"/>
                    </svg>
                  </span>
                  {notificationsUnread && <span className={styles.dot} aria-hidden />}
                  <span className={styles.tooltip} aria-hidden>Notifications</span>
                </button>

                <button
                  className={styles.iconButton}
                  aria-label="messages"
                  onClick={() => { setMessagesOpen(v => !v); setNotificationsOpen(false); setProfileOpen(false); }}
                >
                  <span className={styles.iconBgMsg} aria-hidden>
                    <svg className={styles.iconSvg} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 6.5v9a2.5 2.5 0 0 1-2.5 2.5H6.5L3 21V6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5z" fill="white" opacity="0.95"/>
                    </svg>
                  </span>
                  {messagesUnread && <span className={styles.dot} aria-hidden />}
                  <span className={styles.tooltip} aria-hidden>Messages</span>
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
                <span className={styles.tooltip} aria-hidden>{user.name}</span>
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div className={styles.mobileMenu} role="dialog" aria-modal="true">
          <div className={styles.mobileMenuInner}>
            <Link to="/dashboard" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link to="/tasks" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>My Tasks</Link>
            <Link to="/leave" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Leave</Link>
            <Link to="/attendance" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Attendance</Link>
            <Link to="/payroll" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Payroll</Link>
            <Link to="/teams" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Teams</Link>
          </div>
        </div>
      )}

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