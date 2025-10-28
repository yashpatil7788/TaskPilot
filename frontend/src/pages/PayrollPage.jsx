import React, { useState } from 'react';
import styles from './PayrollPage.module.css';

function PayrollPage() {
  const [filter, setFilter] = useState('all');

  const employees = [
    { id: 'EMP001', name: 'Alice Johnson', department: 'Engineering', salary: 55000, status: 'Processed' },
    { id: 'EMP002', name: 'Bob Smith', department: 'HR', salary: 48000, status: 'Pending' },
    { id: 'EMP003', name: 'Carol Lee', department: 'Product', salary: 62000, status: 'Processed' },
    { id: 'EMP004', name: 'Daniel Kim', department: 'Support', salary: 42000, status: 'Pending' },
  ];

  const filtered = filter === 'all' ? employees : employees.filter(e => e.status.toLowerCase() === filter);

  return (
    <div className={styles.payrollPage}>
      <div className="container">
        <header className={styles.headerRow}>
          <div>
            <h1 className={styles.title}>Payroll</h1>
            <p className={styles.subtitle}>Manage employee payroll, run cycles and export payslips.</p>
          </div>

          <div className={styles.headerActions}>
            <select value={filter} onChange={(e) => setFilter(e.target.value)} className={styles.select}>
              <option value="all">All statuses</option>
              <option value="processed">Processed</option>
              <option value="pending">Pending</option>
            </select>
            <button className={styles.primary}>Run payroll</button>
            <button className={styles.ghost}>Export CSV</button>
          </div>
        </header>

        <section className={styles.cardsRow}>
          <div className={styles.statCard} style={{borderLeft: '4px solid #60a5fa'}}>
            <div className={styles.statTitle}>Gross payroll</div>
            <div className={styles.statValue}>$219,000</div>
            <div className={styles.statNote}>This month</div>
          </div>

          <div className={styles.statCard} style={{borderLeft: '4px solid #34d399'}}>
            <div className={styles.statTitle}>Net payroll</div>
            <div className={styles.statValue}>$180,450</div>
            <div className={styles.statNote}>After taxes</div>
          </div>

          <div className={styles.statCard} style={{borderLeft: '4px solid #f97316'}}>
            <div className={styles.statTitle}>Pending</div>
            <div className={styles.statValue}>2</div>
            <div className={styles.statNote}>Requires approval</div>
          </div>
        </section>

        <section className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Emp ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Salary</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(emp => (
                <tr key={emp.id} className={styles.row}>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.department}</td>
                  <td>${emp.salary.toLocaleString()}</td>
                  <td><span className={emp.status === 'Processed' ? styles.badgeProcessed : styles.badgePending}>{emp.status}</span></td>
                  <td className={styles.actionsCell}><button className={styles.linkButton}>View</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}

export default PayrollPage;
