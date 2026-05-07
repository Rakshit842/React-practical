import React from 'react';
import Sidebar from './Sidebar';

const Dashboard = () => {
  return (
    <div style={{ border: '1px solid gray', padding: '10px' }}>
      <p>Dashboard</p>
      <Sidebar />
    </div>
  );
};

export default Dashboard;