import React, { useState } from 'react';
import API from '../api';

const Profile = ({ user }) => {
  const [password, setPassword] = useState('');

  const changePassword = async () => {
      try {
          await API.put('/me/password', { newPassword: password });
          alert('Slaptažodis sėkmingai pakeistas.');
      } catch (err) {
          alert(err.response?.data?.message || 'Įvyko klaida.');
      }
  };

  return (
    <div className="my-3">
      <h4>Profilis</h4>
      <p>Vartotojo vardas: {user.username}</p>
      <p>El. paštas: {user.email}</p>
      <input 
        type="password" 
        placeholder="Naujas slaptažodis" 
        className="form-control mb-2"
        value={password} 
        onChange={(e) => setPassword(e.target.value)} 
      />
      <button className="btn btn-secondary" onClick={changePassword}>Keisti slaptažodį</button>
    </div>
  );
};

export default Profile;