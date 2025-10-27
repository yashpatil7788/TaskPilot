// In frontend/src/components/AdminLeavePanel.jsx
import React, { useState, useEffect } from 'react';
import leaveService from '../services/leaveService';
import styles from './AdminLeavePanel.module.css'; // We'll create this next

function AdminLeavePanel() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllLeaves();
  }, []);

  const fetchAllLeaves = async () => {
    try {
      setLoading(true);
      const { data } = await leaveService.getAllLeaves();
      setLeaves(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching leaves', error);
      setLoading(false);
    }
  };

  const handleUpdate = async (id, status) => {
    try {
      await leaveService.updateLeaveStatus(id, { status });
      // Refresh the list
      fetchAllLeaves();
    } catch (error) {
      console.error('Error updating leave status', error);
    }
  };

  if (loading) {
    return <p>Loading leave requests...</p>;
  }

  const pendingLeaves = leaves.filter(leave => leave.status === 'Pending');

  return (
    <div className={styles.adminCard}>
      <h2>Pending Leave Requests</h2>
      {pendingLeaves.length === 0 ? (
        <p>No pending leave requests.</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Employee</th>
              <th>ID</th>
              <th>Dates</th>
              <th>Reason</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pendingLeaves.map((leave) => (
              <tr key={leave._id}>
                <td>{leave.user?.name || 'N/A'}</td>
                <td>{leave.user?.employeeId || 'N/A'}</td>
                <td>
                  {new Date(leave.startDate).toLocaleDateString()} - 
                  {new Date(leave.endDate).toLocaleDateString()}
                </td>
                <td>{leave.reason}</td>
                <td className={styles.actions}>
                  <button 
                    onClick={() => handleUpdate(leave._id, 'Approved')}
                    className={`${styles.btn} ${styles.approve}`}
                  >
                    Approve
                  </button>
                  <button 
                    onClick={() => handleUpdate(leave._id, 'Rejected')}
                    className={`${styles.btn} ${styles.reject}`}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminLeavePanel;