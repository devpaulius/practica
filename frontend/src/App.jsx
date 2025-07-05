import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes, useNavigate } from 'react-router-dom';
import API from './api';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Navbar from './components/Navbar';


const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      fetchMe();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchMe = async () => {
    try {
      const res = await API.get('/me');
      setUser(res.data);
    } catch (err) {
      if (err.response?.status === 403 && err.response?.data?.message === 'Account is blocked.') {
        alert('Jūsų paskyra yra užblokuota.');
      }
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Router>
      <div className="container">
        <Navbar user={user} />
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route path="/dashboard" element={<Dashboard user={user} loading={loading} />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;