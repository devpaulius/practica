import React, { useState } from 'react';
import API from '../api';

const RegisterForm = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    await API.post('/register', { username, email, password });
    alert('Registracija sėkminga! Prašome prisijungti.');
  };

  return (
    <form onSubmit={handleRegister}>
      <h4>Registracija</h4>
      <input type="text" placeholder="Vartotojo vardas" className="form-control mb-2" onChange={(e) => setUsername(e.target.value)} required />
      <input type="email" placeholder="El. paštas" className="form-control mb-2" onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Slaptažodis" className="form-control mb-2" onChange={(e) => setPassword(e.target.value)} required />
      <button type="submit" className="btn btn-success">Registruotis</button>
    </form>
  );
};

export default RegisterForm;