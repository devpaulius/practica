import React, { useState } from 'react';
import API from '../api';

const LoginForm = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await API.post('/login', { username, password });
      localStorage.setItem('token', res.data.token);
      window.location.href = '/dashboard';
    } catch (err) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Prisijungimas nepavyko.');
      }
    }
  };

  return (
    <form onSubmit={handleLogin} className="mb-3">
      <h4>Prisijungimas</h4>
      {error && <div className="alert alert-danger">{error}</div>}
      <input
        type="text"
        placeholder="Vartotojo vardas"
        className="form-control mb-2"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Slaptažodis"
        className="form-control mb-2"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit" className="btn btn-primary">
        Prisijungti
      </button>
    </form>
  );
};

export default LoginForm;