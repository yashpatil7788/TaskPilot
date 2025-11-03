import React, { useState, useEffect } from 'react';
import leaveService from '../services/leaveService';
import styles from './LeavePage.module.css';

function LeavePage() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [myLeaves, setMyLeaves] = useState([]);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  // Fetch leave history on page load
  useEffect(() => {
    fetchMyLeaves();
  }, []);

  const fetchMyLeaves = async () => {
    try {
      const { data } = await leaveService.getMyLeaves();
      setMyLeaves(data);
    } catch (error) {
      console.error('Error fetching leave history', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!startDate || !endDate || !reason) {
      return setMessage({ text: 'All fields are required.', type: 'error' });
    }
    if (new Date(endDate) < new Date(startDate)) {
      return setMessage({ text: 'End date cannot be before start date.', type: 'error' });
    }
    try {
      setIsSubmitting(true);
      await leaveService.applyLeave({ startDate, endDate, reason });
      setMessage({ text: 'Leave request submitted successfully!', type: 'success' });
      // Clear form
      setStartDate('');
      setEndDate('');
      setReason('');
      // Refresh history
      fetchMyLeaves();
    } catch (error) {
      setMessage({ text: 'Failed to submit leave request. Please try again.', type: 'error' });
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleExportCsv = () => {
    const headers = ['Start Date', 'End Date', 'Reason', 'Status'];
    const rows = myLeaves.map(l => [
      new Date(l.startDate).toLocaleDateString(),
      new Date(l.endDate).toLocaleDateString(),
      l.reason ?? '',
      l.status ?? ''
    ]);
    const csv = [headers, ...rows].map(r => r.map(v => {
      const s = String(v ?? '');
      const needs = /[",\n]/.test(s);
      return needs ? '"' + s.replace(/"/g, '""') + '"' : s;
    }).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.setAttribute('download', 'leave-history.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const filteredLeaves = myLeaves.filter(leave => {
    if (filter === 'all') return true;
    return leave.status.toLowerCase() === filter;
  });

  return (
    <div className={styles.leaveContainer}>
      <div className={styles.applyCard}>
        <h2>Apply for Leave</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="startDate">Start Date</label>
            <input
              type="date"
              id="startDate"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className={styles.input}
              min={new Date().toISOString().split('T')[0]}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="endDate">End Date</label>
            <input
              type="date"
              id="endDate"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className={styles.input}
              min={startDate || new Date().toISOString().split('T')[0]}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="reason">Reason for Leave</label>
            <textarea
              id="reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Please provide detailed reason for your leave request..."
              className={styles.textarea}
              required
            />
          </div>
          <button 
            type="submit" 
            className={styles.button} 
            disabled={isSubmitting} 
            aria-busy={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Request'}
          </button>
        </form>
        {message.text && (
          <p 
            className={`${styles.message} ${styles[message.type]}`} 
            aria-live="polite"
          >
            {message.text}
          </p>
        )}
      </div>

      <div className={styles.historyCard}>
        <div className={styles.historyHeader}>
          <h2>My Leave History</h2>
          <div className={styles.historyActions}>
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
              className={styles.secondaryButton}
            >
              <option value="all">All Requests</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
            <button 
              type="button" 
              className={styles.secondaryButton} 
              onClick={handleExportCsv}
            >
              Export CSV
            </button>
          </div>
        </div>
        
        {loading ? (
          <div className={styles.skeletonWrap} role="status" aria-live="polite">
            <div className={styles.skeletonRow}></div>
            <div className={styles.skeletonRow}></div>
            <div className={styles.skeletonRow}></div>
          </div>
        ) : null}
        
        {(!loading && filteredLeaves.length === 0) ? (
          <div className={styles.emptyState} role="note">
            {myLeaves.length === 0 
              ? "You haven't submitted any leave requests yet." 
              : "No leave requests match the selected filter."}
          </div>
        ) : null}
        
        {!loading && filteredLeaves.length > 0 && (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Reason</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeaves.map((leave) => (
                <tr key={leave._id}>
                  <td>{new Date(leave.startDate).toLocaleDateString()}</td>
                  <td>{new Date(leave.endDate).toLocaleDateString()}</td>
                  <td>{leave.reason}</td>
                  <td>
                    <span className={`${styles.status} ${styles[leave.status.toLowerCase()]}`}>
                      {leave.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default LeavePage;