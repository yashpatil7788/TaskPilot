import React, { useState, useContext } from 'react';
import AuthContext from '../context/AuthContext';
import styles from '../pages/LoginPage.module.css';

// A shared authentication panel that shows Login or Register and allows toggling
export default function AuthPanel({ initialMode = 'login' }) {
  const modeInit = initialMode === 'register' ? 'register' : 'login';
  const [mode, setMode] = useState(modeInit);
  const { login, register } = useContext(AuthContext);

  const [loginData, setLoginData] = useState({ employeeId: '', password: '' });
  const [regData, setRegData] = useState({ name: '', email: '', employeeId: '', password: '', inviteToken: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const switchTo = (m) => {
    setError(null);
    setMode(m);
  };

  const onLoginChange = (e) => setLoginData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const onRegChange = (e) => setRegData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login(loginData);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await register(regData);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginShell} style={{ maxWidth: 920 }}>
        <aside className={styles.leftPanel}>
          <div className={styles.brand}>Task<span className={styles.brandAccent}>Pilot</span></div>
          <h2 className={styles.leftTitle}>Team access and reporting</h2>
          <ul className={styles.benefits}>
            <li>Manage attendance and leave in one place</li>
            <li>Quick access to team and HR tools</li>
            <li>Secure sign-in with your employee ID</li>
          </ul>
          <p className={styles.leftNote}>If your organization already uses TaskPilot, ask an admin to invite you.</p>
        </aside>

        <section className={styles.rightPanel}>
          <div className={`${styles.signinCard} ${mode === 'login' ? styles.slideInLeft : styles.slideInRight} ${styles.fadeIn}`}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h1 className={styles.title}>{mode === 'login' ? 'Sign in' : 'Create account'}</h1>
              <div>
                {mode === 'login' ? (
                  <button className={styles.createButton} onClick={() => switchTo('register')} style={{ marginLeft: 8 }}>Create account</button>
                ) : (
                  <button className={styles.createButton} onClick={() => switchTo('login')} style={{ marginLeft: 8 }}>Back to sign in</button>
                )}
              </div>
            </div>

            <p className={styles.subtitle}>{mode === 'login' ? 'Use your employee credentials to continue' : 'Join TaskPilot to manage attendance and leave.'}</p>

            {mode === 'login' ? (
              <form onSubmit={handleLogin} className={styles.form}>
                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="employeeId">Employee ID</label>
                  <input id="employeeId" name="employeeId" value={loginData.employeeId} onChange={onLoginChange} className={styles.input} required />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="password">Password</label>
                  <input id="password" name="password" type="password" value={loginData.password} onChange={onLoginChange} className={styles.input} required />
                </div>

                {error && <p className={styles.error}>{error}</p>}

                <button type="submit" className={styles.amazonButton} disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className={styles.form}>
                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="name">Full name</label>
                  <input id="name" name="name" value={regData.name} onChange={onRegChange} className={styles.input} required />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="email">Work email</label>
                  <input id="email" name="email" type="email" value={regData.email} onChange={onRegChange} className={styles.input} required />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="employeeIdReg">Employee ID</label>
                  <input id="employeeIdReg" name="employeeId" value={regData.employeeId} onChange={onRegChange} className={styles.input} required />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="passwordReg">Password</label>
                  <input id="passwordReg" name="password" type="password" value={regData.password} onChange={onRegChange} className={styles.input} required />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="inviteToken">Invite code</label>
                  <input id="inviteToken" name="inviteToken" value={regData.inviteToken} onChange={onRegChange} className={styles.input} placeholder="Paste invite code from admin" required />
                </div>

                {error && <p className={styles.error}>{error}</p>}

                <button type="submit" className={styles.amazonButton} disabled={loading}>{loading ? 'Creating...' : 'Create your account'}</button>
              </form>
            )}

            <div className={styles.helpRow} style={{ marginTop: 12 }}>
              {mode === 'login' ? <a className={styles.helpLink} href="#">Forgot your password?</a> : <span className={styles.helpLink}>Have an invite? Paste it above.</span>}
            </div>
          </div>

        </section>
      </div>
    </div>
  );
}
