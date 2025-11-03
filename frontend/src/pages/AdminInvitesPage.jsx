import React, { useState, useContext, useEffect } from 'react';
import AuthContext from '../context/AuthContext';
import inviteService from '../services/inviteService';
import styles from './AdminInvitesPage.module.css';

function AdminInvitesPage() {
  const { user } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [invites, setInvites] = useState([]);

  // Load existing invites
  useEffect(() => {
    const loadInvites = async () => {
      if (user?.role === 'Admin') {
        try {
          const response = await inviteService.getInvites();
          setInvites(response.data);
        } catch (err) {
          setError('Failed to load invites: ' + (err.response?.data?.message || err.message));
        }
      }
    };
    loadInvites();
  }, [user]);

  if (!user) return (
    <div className="container">
      <div className={styles.createCard}>
        <h2 className={styles.title}>Please login</h2>
        <p className={styles.subtitle}>You need to be logged in to access this page.</p>
      </div>
    </div>
  );

  if (user.role !== 'Admin') return (
    <div className="container">
      <div className={styles.createCard}>
        <h2 className={styles.title}>Not authorized</h2>
        <p className={styles.subtitle}>This page is only accessible to administrators.</p>
      </div>
    </div>
  );

  const handleCreate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await inviteService.createInvite(email.trim());
      setResult(response.data);
      // Refresh the invites list
      const updatedInvites = await inviteService.getInvites();
      setInvites(updatedInvites.data);
      setEmail(''); // Clear the input after successful invite
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to create invite');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className={styles.pageWrapper}>
        <div className={styles.createCard}>
          <h2 className={styles.title}>Create an invite</h2>
          <p className={styles.subtitle}>Enter the email of the user you want to invite. They'll receive a one-time invite code.</p>

          <form className={styles.form} onSubmit={handleCreate}>
            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="inviteEmail">Email address</label>
              <input
                id="inviteEmail"
                type="email"
                autoComplete="email"
                className={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="colleague@company.com"
                required
              />
            </div>

            <div>
              <button type="submit" className={styles.createButton} disabled={loading}>
                {loading ? 'Creating...' : 'Send invite'}
              </button>
            </div>
          </form>

          {error && (
            <div className={styles.error} role="alert" aria-live="assertive">
              {error}
            </div>
          )}

          {result && (
            <div className={styles.resultCard}>
              <div className={styles.resultTitle}>Invite created successfully!</div>
              <div className={styles.resultToken}>{result.token}</div>
              <div className={styles.resultExpiry}>
                Expires: {new Date(result.expiresAt).toLocaleString()}
              </div>
              <button
                className={styles.copyButton}
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard?.writeText(result.token);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  } catch (_) {}
                }}
                aria-live="polite"
              >
                {copied ? '✓ Copied!' : 'Copy invite code'}
              </button>
            </div>
          )}
        </div>

        {invites.length > 0 && (
          <div className={styles.createCard}>
            <h3 className={styles.title} style={{fontSize: '1.4rem'}}>Recent invites</h3>
            <div className={styles.invitesList}>
              {invites.map(invite => (
                <div key={invite.id} className={styles.inviteItem}>
                  <div className={styles.inviteEmail}>{invite.email}</div>
                  <div className={`${styles.inviteStatus} ${invite.status === 'pending' ? styles.pending : ''}`}>
                    {invite.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminInvitesPage;
