import React, { useContext } from 'react';
import { UserContext } from '../UserContext';

const UserProfile = () => {
  const { user, setUser } = useContext(UserContext);

  return (
    <div style={{ border: '1px solid green', padding: '10px' }}>
      <h3>UserProfile — consuming context</h3>
      <p>Name: {user.name}</p>
      <p>Role: {user.role}</p>
      <button onClick={() => setUser({ name: 'Aryan Gupta', role: 'Designer' })}>
        Switch User
      </button>
    </div>
  );
};

export default UserProfile;