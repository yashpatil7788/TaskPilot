// In frontend/src/pages/DashboardPage.jsx
import React, { useContext, useMemo } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import styles from './DashboardPage.module.css';
import AdminLeavePanel from '../components/AdminLeavePanel'; // <-- 1. IMPORT ADMIN PANEL
import AttendanceWidget from '../components/AttendanceWidget'; // <-- 2. IMPORT WIDGET

function DashboardPage() {
  const { user } = useContext(AuthContext);

  if (!user) {
    return (
      <div role="status" aria-live="polite" className={styles.loadingWrap}>
        <div className={styles.loadingCard}></div>
        <div className={styles.loadingRow}>
          <div className={styles.loadingBlock}></div>
          <div className={styles.loadingBlock}></div>
          <div className={styles.loadingBlock}></div>
        </div>
      </div>
    );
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

          <nav className={styles.navList} aria-label="Dashboard navigation">
            <Link to="/dashboard" className={styles.navItem} aria-label="Go to Home">Home</Link>
            <Link to="/tasks" className={styles.navItem} aria-label="My Tasks">My Tasks</Link>
            <Link to="/leave" className={styles.navItem} aria-label="Go to Leave">Leave</Link>
            <Link to="/attendance" className={styles.navItem} aria-label="Go to Attendance">Attendance</Link>
            <Link to="/payroll" className={styles.navItem} aria-label="Go to Payroll">Payroll</Link>
            <Link to="/teams" className={styles.navItem} aria-label="Go to Teams">Teams</Link>
          </nav>
        </aside>

        <main className={styles.feed}>
          <div className={styles.welcomeCard}>
            <div>
              <h1>Welcome back, {user.name}!</h1>
              <p>
                You are logged in with role: <span className={styles.role}>{user.role}</span>
              </p>
            </div>
            <div className={styles.heroStat}>
              <div className="stat">
                <div className="statLabel" style={{opacity:0.9}}>Tasks due</div>
                <div className="statVal">{useMemo(() => Math.floor(Math.random()*8)+1, [])}</div>
              </div>
              <div style={{height:6}} />
              <div className={styles.welcomeActions}>
                <Link to="/tasks" className={styles.actionButton}>View Tasks</Link>
                <Link to="/attendance" className={styles.actionButton}>Mark Attendance</Link>
              </div>
            </div>
          </div>

          <div className={styles.metricsRow}>
            <div className={styles.metricCard}>
              <div className={styles.metricIcon} style={{background: 'linear-gradient(135deg,#34d399,#10b981)'}}>👥</div>
              <div>
                <div className={styles.metricValue}>{useMemo(() => Math.floor(Math.random()*50)+50, [])}</div>
                <div className={styles.metricLabel}>Present Today</div>
              </div>
            </div>

            <div className={styles.metricCard}>
              <div className={styles.metricIcon} style={{background: 'linear-gradient(135deg,#60a5fa,#3b82f6)'}}>📝</div>
              <div>
                <div className={styles.metricValue}>{useMemo(() => Math.floor(Math.random()*10)+1, [])}</div>
                <div className={styles.metricLabel}>Leaves Pending</div>
              </div>
            </div>

            <div className={styles.metricCard}>
              <div className={styles.metricIcon} style={{background: 'linear-gradient(135deg,#f59e0b,#f97316)'}}>📊</div>
              <div>
                <div className={styles.metricValue}>{useMemo(() => Math.floor(Math.random()*20)+5, [])}</div>
                <div className={styles.metricLabel}>Open Tasks</div>
              </div>
            </div>
          </div>
          {/* Essential widgets */}
          <div className={styles.widgetsRow}>
            <div className={styles.widgetColumn}>
              <div className={styles.feedCard}>
                <AttendanceWidget />
              </div>

              <div className={styles.feedCard}>
                <h3 style={{marginBottom:8}}>Recent activity</h3>
                <div className={styles.activityCard}>
                  {[
                    {id:1, who:'Alice', action:'approved your leave', time:'2h'},
                    {id:2, who:'Bob', action:'commented on task #123', time:'5h'},
                    {id:3, who:'HR', action:'posted new policy', time:'1d'},
                  ].map(it => (
                    <div key={it.id} style={{display:'flex',gap:12,alignItems:'center',padding:'8px 0',borderBottom:'1px solid rgba(0,0,0,0.04)'}}>
                      <div style={{width:40,height:40,borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',background:'#eef2ff',fontWeight:700}}>{it.who.charAt(0)}</div>
                      <div style={{flex:1}}>
                        <div style={{fontWeight:700,color:'var(--text-dark)'}}>{it.who} <span style={{fontWeight:500,color:'var(--text-medium)'}}>{it.action}</span></div>
                        <div style={{fontSize:'0.9rem',color:'var(--text-light)'}}>{it.time}</div>
                      </div>
                      <div style={{fontSize:'0.9rem',color:'var(--text-light)'}}>{it.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.widgetColumn}>
              <div className={styles.quickActions}>
                <h3>Quick Actions</h3>
                <div className={styles.actionButtons}>
                  <Link to="/attendance" className={styles.actionButton}>Attendance</Link>
                  <Link to="/leave" className={styles.actionButton}>Request Leave</Link>
                  <Link to="/payroll" className={styles.actionButton}>Payroll</Link>
                </div>
              </div>
            </div>
          </div>
        </main>

        <aside className={styles.rightSidebar}>
          <div className={styles.suggestionsCard}>
            <h4>People & Teams to follow</h4>
            <div className={styles.suggestionList}>
              <div className={styles.suggestionCard}>
                <div className={styles.suggestionAvatar}>PT</div>
                <div className={styles.suggestionBody}>
                  <div className={styles.suggestionTitle}>Product Team</div>
                  <div className={styles.suggestionMeta}>13 members • Active</div>
                </div>
                <button className={styles.followBtn}>Follow</button>
              </div>

              <div className={styles.suggestionCard}>
                <div className={styles.suggestionAvatar}>HR</div>
                <div className={styles.suggestionBody}>
                  <div className={styles.suggestionTitle}>HR Team</div>
                  <div className={styles.suggestionMeta}>5 members • Policies</div>
                </div>
                <button className={styles.followBtn}>Follow</button>
              </div>

              <div className={styles.suggestionCard}>
                <div className={styles.suggestionAvatar}>EN</div>
                <div className={styles.suggestionBody}>
                  <div className={styles.suggestionTitle}>Engineering</div>
                  <div className={styles.suggestionMeta}>24 members • Active</div>
                </div>
                <button className={styles.followBtn}>Follow</button>
              </div>
            </div>
          </div>

          {(user.role === 'Admin' || user.role === 'HR') && (
            <div className={styles.adminPanelWrap}>
              <div className="" style={{paddingTop: 6}}>
                <div className={styles.adminPanelCard}>
                  <AdminLeavePanel />
                </div>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

export default DashboardPage;