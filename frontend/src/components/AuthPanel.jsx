import React, { useState, useContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import styles from '../pages/LoginPage.module.css';

// A shared authentication panel that shows Login or Register and allows toggling
export default function AuthPanel({ initialMode = 'login' }) {
  const modeInit = initialMode === 'register' ? 'register' : 'login';
  const [mode, setMode] = useState(modeInit);
  const { login, register } = useContext(AuthContext);

  const [loginData, setLoginData] = useState({ employeeId: '', password: '' });
  const [regData, setRegData] = useState({ name: '', email: '', employeeId: '', password: '', inviteToken: new URLSearchParams(window.location.search).get('token') || '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegPassword, setShowRegPassword] = useState(false);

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
      const payload = {
        employeeId: loginData.employeeId.trim(),
        password: loginData.password,
      };
      await login(payload);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const payload = {
        name: regData.name.trim(),
        email: regData.email.trim(),
        employeeId: regData.employeeId.trim(),
        password: regData.password,
        inviteToken: regData.inviteToken.trim(),
      };
      await register(payload);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  useEffect(() => {
    // Reset error when mode changes
    setError(null);
    // Add/remove blur class to background when mode changes
    document.body.classList.add('blur-bg');
    return () => document.body.classList.remove('blur-bg');
  }, [mode]);

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginShell}>
        <aside className={styles.leftPanel}>
          <div className={styles.brand}>
            Task<span className={styles.brandAccent}>Pilot</span>
          </div>
          <h2 className={styles.leftTitle}>
            {mode === 'login' 
              ? 'Welcome back to TaskPilot' 
              : 'Join your team on TaskPilot'}
          </h2>
          <ul className={styles.benefits}>
            <li>Smart attendance tracking & management</li>
            <li>Streamlined leave application process</li>
            <li>Real-time team collaboration tools</li>
            <li>Secure employee dashboard access</li>
          </ul>
          <p className={styles.leftNote}>
            {mode === 'login'
              ? "Managing your work life has never been easier."
              : "Join thousands of professionals using TaskPilot every day."}
          </p>
        </aside>

        <section className={styles.rightPanel}>
          <div className={`${styles.signinCard} ${mode === 'login' ? styles.slideInLeft : styles.slideInRight} ${styles.fadeIn}`}>
            <div className={styles.cardHeader}>
              <h1 className={styles.title}>
                {mode === 'login' ? 'Welcome back' : 'Create your account'}
              </h1>
              <button 
                className={styles.createButton} 
                onClick={() => switchTo(mode === 'login' ? 'register' : 'login')}
              >
                {mode === 'login' ? 'Create account' : 'Back to sign in'}
              </button>
            </div>

            <p className={styles.subtitle}>
              {mode === 'login' 
                ? 'Enter your credentials to access your workspace' 
                : 'Complete your profile to get started'}
            </p>

            {error && (
              <div className={styles.error} role="alert">
                {error}
              </div>
            )}

            {mode === 'login' ? (
              <form onSubmit={handleLogin} className={styles.form}>
                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="employeeId">
                    Employee ID
                  </label>
                  <div className={styles.inputGroup}>
                    <input 
                      id="employeeId" 
                      name="employeeId" 
                      value={loginData.employeeId} 
                      onChange={onLoginChange} 
                      className={styles.input} 
                      required 
                      autoComplete="username"
                      placeholder="Enter your employee ID"
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="password">
                    Password
                  </label>
                  <div className={styles.inputGroup}>
                    <input 
                      id="password" 
                      name="password" 
                      type={showLoginPassword ? 'text' : 'password'} 
                      value={loginData.password} 
                      onChange={onLoginChange} 
                      className={styles.input} 
                      required 
                      autoComplete="current-password" 
                      minLength={6} 
                      title="At least 6 characters"
                      placeholder="Enter your password"
                    />
                    <button 
                      type="button" 
                      className={styles.togglePassword} 
                      aria-label={showLoginPassword ? 'Hide password' : 'Show password'} 
                      onClick={() => setShowLoginPassword(v => !v)}
                    >
                      {showLoginPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>

                {error && <p className={styles.error} aria-live="polite">{error}</p>}

                <button type="submit" className={styles.amazonButton} disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className={styles.form}>
                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="name">Full name</label>
                  <div className={styles.inputGroup}>
                    <input 
                      id="name" 
                      name="name" 
                      value={regData.name} 
                      onChange={onRegChange} 
                      className={styles.input} 
                      required 
                      autoComplete="name"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="email">Work email</label>
                  <div className={styles.inputGroup}>
                    <input 
                      id="email" 
                      name="email" 
                      type="email" 
                      value={regData.email} 
                      onChange={onRegChange} 
                      className={styles.input} 
                      required 
                      autoComplete="email"
                      placeholder="Enter your work email"
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="employeeIdReg">Employee ID</label>
                  <div className={styles.inputGroup}>
                    <input 
                      id="employeeIdReg" 
                      name="employeeId" 
                      value={regData.employeeId} 
                      onChange={onRegChange} 
                      className={styles.input} 
                      required 
                      autoComplete="username"
                      placeholder="Enter your employee ID"
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="passwordReg">Password</label>
                  <div className={styles.inputGroup}>
                    <input 
                      id="passwordReg" 
                      name="password" 
                      type={showRegPassword ? 'text' : 'password'} 
                      value={regData.password} 
                      onChange={onRegChange} 
                      className={styles.input} 
                      required 
                      autoComplete="new-password" 
                      minLength={8} 
                      title="At least 6 characters"
                      placeholder="Create a secure password"
                    />
                    <button 
                      type="button" 
                      className={styles.togglePassword} 
                      aria-label={showRegPassword ? 'Hide password' : 'Show password'} 
                      onClick={() => setShowRegPassword(v => !v)}
                    >
                      {showRegPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="inviteToken">Invite code</label>
                  <div className={styles.inputGroup}>
                    <input 
                      id="inviteToken" 
                      name="inviteToken" 
                      value={regData.inviteToken} 
                      onChange={onRegChange} 
                      className={styles.input} 
                      placeholder="Paste invite code from admin" 
                      required 
                    />
                  </div>
                </div>

                {error && <p className={styles.error}>{error}</p>}

                <button type="submit" className={styles.amazonButton} disabled={loading}>{loading ? 'Creating...' : 'Create your account'}</button>
              </form>
            )}

            <div className={styles.helpRow} style={{ marginTop: 12 }}>
              {mode === 'login' ? <Link className={styles.helpLink} to="/forgot-password">Forgot your password?</Link> : <span className={styles.helpLink}>Have an invite? Paste it above.</span>}
            </div>
          </div>

        </section>
      </div>
    </div>
  );
}
