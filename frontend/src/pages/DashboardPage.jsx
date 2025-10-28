// In frontend/src/pages/DashboardPage.jsx
import React, { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import styles from './DashboardPage.module.css';
import AdminLeavePanel from '../components/AdminLeavePanel'; // <-- 1. IMPORT ADMIN PANEL
import AttendanceWidget from '../components/AttendanceWidget'; // <-- 2. IMPORT WIDGET

function DashboardPage() {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className={styles.dashboard}>
      <div className={styles.layout}>
        <aside className={styles.leftNav}>
          <div className={styles.profileSummary}>
            <div className={styles.avatarSmall}>{user.name.charAt(0)}</div>
            <div>
              <div className={styles.name}>{user.name}</div>
              <div className={styles.roleSmall}>{user.role}</div>
            </div>
          </div>

          <nav className={styles.navList}>
            <a href="#" className={styles.navItem}>Home</a>
            <a href="#" className={styles.navItem}>My Tasks</a>
            <a href="/leave" className={styles.navItem}>Leave</a>
            <a href="/attendance" className={styles.navItem}>Attendance</a>
            <a href="/payroll" className={styles.navItem}>Payroll</a>
            <a href="#" className={styles.navItem}>Teams</a>
          </nav>
        </aside>

        <main className={styles.feed}>
          <div className={styles.welcomeCard}>
            <h1>Welcome, {user.name}!</h1>
            <p>
              You are logged in with role:
              <span className={styles.role}>{user.role}</span>
            </p>
          </div>

          <div className={styles.composeCard}>
            <textarea placeholder="Share an update, ask for help, or post a quick status..." rows={3}></textarea>
            <div className={styles.composeActions}>
              <button className="btn">Post</button>
            </div>
          </div>

          <div className={styles.metricsRow}>
            <div className={styles.metricCard}>
              <div className={styles.metricIcon} style={{background: 'linear-gradient(135deg,#34d399,#10b981)'}}>👥</div>
              <div>
                <div className={styles.metricValue}>{Math.floor(Math.random()*50)+50}</div>
                <div className={styles.metricLabel}>Present Today</div>
              </div>
            </div>

            <div className={styles.metricCard}>
              <div className={styles.metricIcon} style={{background: 'linear-gradient(135deg,#60a5fa,#3b82f6)'}}>📝</div>
              <div>
                <div className={styles.metricValue}>{Math.floor(Math.random()*10)+1}</div>
                <div className={styles.metricLabel}>Leaves Pending</div>
              </div>
            </div>

            <div className={styles.metricCard}>
              <div className={styles.metricIcon} style={{background: 'linear-gradient(135deg,#f59e0b,#f97316)'}}>📊</div>
              <div>
                <div className={styles.metricValue}>{Math.floor(Math.random()*20)+5}</div>
                <div className={styles.metricLabel}>Open Tasks</div>
              </div>
            </div>
          </div>

          <div className={styles.feedList}>
            {/* Feature grid: colorful feature cards */}
            <div className={styles.featureGrid}>
              {[
                {title: 'Team Attendance', desc: 'View who is present and manage check-ins', color: '#60a5fa'},
                {title: 'Leave Requests', desc: 'Approve or reject pending leave', color: '#34d399'},
                {title: 'Timesheets', desc: 'Track and export hours', color: '#f97316'},
                {title: 'Reports', desc: 'Generate attendance and leave reports', color: '#a78bfa'},
                {title: 'Employee Directory', desc: 'Search team members and contact info', color: '#fb7185'},
                {title: 'Quick Actions', desc: 'Common tasks for managers and HR', color: '#60a5fa'},
              ].map((f, i) => (
                <div key={i} className={styles.featureCard}>
                  <div className={styles.featureBadge} style={{background: `linear-gradient(135deg, ${f.color}, #ffffff33)`}}>
                    {f.title.split(' ')[0][0]}
                  </div>
                  <div className={styles.featureBody}>
                    <div className={styles.featureTitle}>{f.title}</div>
                    <div className={styles.featureDesc}>{f.desc}</div>
                    <div className={styles.featureActions}>
                      <button className={styles.primarySmall}>Open</button>
                      <button className={styles.secondarySmall}>View</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>

        <aside className={styles.rightSidebar}>
          <div className={styles.suggestionsCard}>
            <h4>People to follow</h4>
            <div className={styles.suggestionCard}>Product Team</div>
            <div className={styles.suggestionCard}>HR Team</div>
            <div className={styles.suggestionCard}>Engineering</div>
          </div>

          {(user.role === 'Admin' || user.role === 'HR') && (
            <div className={styles.adminPanelWrap}>
              <AdminLeavePanel />
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

export default DashboardPage;