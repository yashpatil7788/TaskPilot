import React, { useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import styles from './LoginPage.module.css';

function AdminInvitesPage() {
  const { user } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  if (!user) return <p className="container">Please login to access this page.</p>;
  if (user.role !== 'Admin') return <p className="container">Not authorized. Admins only.</p>;

  const handleCreate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const token = user.token;
      const resp = await axios.post('http://localhost:5000/api/auth/invite', { email }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setResult(resp.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to create invite');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <div className={styles.signinCard} style={{ maxWidth: 640, margin: '0 auto' }}>
        <h2 className={styles.title}>Create an invite</h2>
        <p className={styles.subtitle}>Enter the email of the user you want to invite. They'll receive a one-time invite code.</p>

        <form className={styles.form} onSubmit={handleCreate}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Email</label>
            <input className={styles.input} value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button type="submit" className={styles.amazonButton} disabled={loading}>{loading ? 'Creating...' : 'Create invite'}</button>
          </div>
        </form>

        {error && <p className={styles.error} style={{ marginTop: '1rem' }}>{error}</p>}

        {result && (
          <div style={{ marginTop: '1rem', background: '#f8fafc', padding: '0.75rem', borderRadius: 6, border: '1px solid var(--border-color)' }}>
            <div><strong>Invite token</strong></div>
            <div style={{ wordBreak: 'break-all', marginTop: 6 }}>{result.token}</div>
            <div style={{ marginTop: 6, color: 'var(--text-light)' }}>Expires: {new Date(result.expiresAt).toLocaleString()}</div>
            <button style={{ marginTop: 8 }} className={styles.createButton} onClick={() => navigator.clipboard?.writeText(result.token)}>Copy token</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminInvitesPage;
