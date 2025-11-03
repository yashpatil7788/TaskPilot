import React, { useMemo, useState, useEffect, useContext } from 'react';
import styles from './PayrollPage.module.css';
import payrollService from '../services/payrollService';
import AuthContext from '../context/AuthContext';

function PayrollPage() {
  const { user } = useContext(AuthContext);
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [payrolls, setPayrolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(null);
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    const loadPayrolls = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Load payrolls based on user role
        const response = user?.role === 'Admin' || user?.role === 'HR' 
          ? await payrollService.getAllPayrolls({ month, year })
          : await payrollService.getMyPayroll({ month, year });
        
        setPayrolls(response.data);

        // Load stats if admin
        if (user?.role === 'Admin' || user?.role === 'HR') {
          const statsResponse = await payrollService.getPayrollStats({ month, year });
          setStats(statsResponse.data);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load payroll data');
      } finally {
        setLoading(false);
      }
    };

    loadPayrolls();
  }, [user, month, year]);

  const filteredByStatus = useMemo(() => {
    if (!payrolls) return [];
    return filter === 'all' ? payrolls : payrolls.filter(p => p.status.toLowerCase() === filter);
  }, [payrolls, filter]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return filteredByStatus;
    return filteredByStatus.filter(p =>
      p.employeeId?.name?.toLowerCase().includes(q) ||
      p.employeeId?.department?.toLowerCase().includes(q) ||
      p.employeeId?.email?.toLowerCase().includes(q)
    );
  }, [filteredByStatus, query]);

  const currency = useMemo(() => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }), []);

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await payrollService.updatePayrollStatus(id, newStatus);
      const response = await payrollService.getAllPayrolls({ month, year });
      setPayrolls(response.data);
      const statsResponse = await payrollService.getPayrollStats({ month, year });
      setStats(statsResponse.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status');
    }
  };

  const handleCreatePayroll = async (data) => {
    try {
      await payrollService.createPayroll(data);
      const response = await payrollService.getAllPayrolls({ month, year });
      setPayrolls(response.data);
      const statsResponse = await payrollService.getPayrollStats({ month, year });
      setStats(statsResponse.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create payroll record');
    }
  };

  const handleExportCsv = () => {
    const headers = ['Emp ID', 'Name', 'Department', 'Salary', 'Status'];
    const rows = filtered.map(emp => [emp.id, emp.name, emp.department, emp.salary, emp.status]);
    const csvContent = [headers, ...rows]
      .map(row => row
        .map(value => {
          const v = String(value ?? '');
          const needsQuotes = /[",\n]/.test(v);
          const escaped = v.replace(/"/g, '""');
          return needsQuotes ? `"${escaped}"` : escaped;
        })
        .join(',')
      )
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'payroll.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className={styles.payrollPage}>
      <div className="container">
        <header className={styles.headerRow}>
          <div>
            <h1 className={styles.title}>Payroll</h1>
            <p className={styles.subtitle}>Manage employee payroll, run cycles and export payslips.</p>
          </div>

          <div className={styles.headerActions}>
            <input
              type="text"
              inputMode="text"
              aria-label="Search employees"
              placeholder="Search by name, department, or ID"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={styles.input}
            />
            <select aria-label="Filter by status" value={filter} onChange={(e) => setFilter(e.target.value)} className={styles.select}>
              <option value="all">All statuses</option>
              <option value="processed">Processed</option>
              <option value="pending">Pending</option>
            </select>
            <button type="button" className={styles.primary}>Run payroll</button>
            <button type="button" onClick={handleExportCsv} className={styles.ghost}>Export CSV</button>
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
                  <td>{currency.format(emp.salary)}</td>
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
