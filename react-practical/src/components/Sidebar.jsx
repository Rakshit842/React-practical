import React from 'react';
import UserProfile from './UserProfile';

const Sidebar = () => {
  return (
    <div style={{ border: '1px solid gray', padding: '10px' }}>
      <p>Sidebar</p>
      <UserProfile />
    </div>
  );
};

export default Sidebar;