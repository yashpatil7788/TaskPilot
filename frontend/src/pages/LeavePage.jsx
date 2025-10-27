// In frontend/src/pages/LeavePage.jsx
import React, { useState, useEffect } from 'react';
import leaveService from '../services/leaveService';
import styles from './LeavePage.module.css'; // We'll create this next

function LeavePage() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [myLeaves, setMyLeaves] = useState([]);
  const [message, setMessage] = useState('');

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
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!startDate || !endDate || !reason) {
      return setMessage('All fields are required.');
    }
    try {
      await leaveService.applyLeave({ startDate, endDate, reason });
      setMessage('Leave applied successfully!');
      // Clear form
      setStartDate('');
      setEndDate('');
      setReason('');
      // Refresh history
      fetchMyLeaves();
    } catch (error) {
      setMessage('Failed to apply for leave.');
      console.error(error);
    }
  };

  return (
    <div className={styles.leaveContainer}>
      <div className={styles.applyCard}>
        <h2>Apply for Leave</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label>Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className={styles.input}
            />
          </div>
          <div className={styles.formGroup}>
            <label>End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className={styles.input}
            />
          </div>
          <div className={styles.formGroup}>
            <label>Reason</label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Reason for leave..."
              className={styles.textarea}
            />
          </div>
          <button type="submit" className={styles.button}>Submit Request</button>
        </form>
        {message && <p className={styles.message}>{message}</p>}
      </div>

      <div className={styles.historyCard}>
        <h2>My Leave History</h2>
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
            {myLeaves.map((leave) => (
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
      </div>
    </div>
  );
}

export default LeavePage;