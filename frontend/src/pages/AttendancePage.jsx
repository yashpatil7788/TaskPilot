// In frontend/src/pages/AttendancePage.jsx
import React, { useState, useEffect } from 'react';
import attendanceService from '../services/attendanceService';
import styles from './AttendancePage.module.css'; // We'll create this next

function AttendancePage() {
  const [attendanceHistory, setAttendanceHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const { data } = await attendanceService.getMyAttendance();
        setAttendanceHistory(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching attendance history', error);
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const formatDuration = (minutes) => {
    if (!minutes || minutes === 0) return 'N/A';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  if (loading) {
    return <div className={styles.container}><h2>Loading history...</h2></div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.historyCard}>
        <h2>My Attendance History</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Status</th>
              <th>Clock In</th>
              <th>Clock Out</th>
              <th>Work Duration</th>
            </tr>
          </thead>
          <tbody>
            {attendanceHistory.map((record) => (
              <tr key={record._id}>
                <td>{new Date(record.date).toLocaleDateString()}</td>
                <td>{record.status}</td>
                <td>
                  {record.checkInTime ? 
                   new Date(record.checkInTime).toLocaleTimeString() : 'N/A'}
                </td>
                <td>
                  {record.checkOutTime ? 
                   new Date(record.checkOutTime).toLocaleTimeString() : 'N/A'}
                </td>
                <td>{formatDuration(record.workDuration)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AttendancePage;