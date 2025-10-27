// In frontend/src/components/AttendanceWidget.jsx
import React, { useState, useEffect } from 'react';
import attendanceService from '../services/attendanceService';
import styles from './AttendanceWidget.module.css'; // We'll create this next

function AttendanceWidget() {
  const [status, setStatus] = useState('Loading'); // 'NotClockedIn', 'ClockedIn', 'ClockedOut'
  const [clockInTime, setClockInTime] = useState(null);
  const [error, setError] = useState(null);

  const fetchTodayStatus = async () => {
    try {
      const { data } = await attendanceService.getTodayAttendance();
      if (data.status === 'NotClockedIn') {
        setStatus('NotClockedIn');
      } else if (data.checkInTime && !data.checkOutTime) {
        setStatus('ClockedIn');
        setClockInTime(data.checkInTime);
      } else if (data.checkInTime && data.checkOutTime) {
        setStatus('ClockedOut');
        setClockInTime(data.checkInTime);
      }
    } catch (err) {
      console.error(err);
      setError('Could not fetch status');
    }
  };

  useEffect(() => {
    fetchTodayStatus();
  }, []);

  const handleClockIn = async () => {
    try {
      await attendanceService.clockIn();
      fetchTodayStatus(); // Refresh status
    } catch (err) {
      setError(err.response?.data?.msg || 'Clock-in failed');
    }
  };
  
  const handleClockOut = async () => {
    try {
      await attendanceService.clockOut();
      fetchTodayStatus(); // Refresh status
    } catch (err) {
      setError(err.response?.data?.msg || 'Clock-out failed');
    }
  };

  const renderButton = () => {
    switch (status) {
      case 'NotClockedIn':
        return <button onClick={handleClockIn} className={styles.clockInBtn}>Clock In</button>;
      case 'ClockedIn':
        return <button onClick={handleClockOut} className={styles.clockOutBtn}>Clock Out</button>;
      case 'ClockedOut':
        return <p className={styles.message}>Completed for today!</p>;
      case 'Loading':
        return <p>Loading...</p>;
      default:
        return null;
    }
  };

  return (
    <div className={styles.widget}>
      <h2>Today's Attendance</h2>
      <div className={styles.actionArea}>
        {renderButton()}
      </div>
      {clockInTime && (
        <p className={styles.time}>
          Clocked In: {new Date(clockInTime).toLocaleTimeString()}
        </p>
      )}
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}

export default AttendanceWidget;