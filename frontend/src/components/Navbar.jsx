import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ user }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
    window.location.reload();
  };

  return (
    <nav className="d-flex justify-content-between align-items-center mb-4" style={{ margin: '20px' }}>
      <div>
        <Link to="/" className="btn btn-outline-primary me-2">Pagrindinis</Link>
        {user && <Link to="/dashboard" className="btn btn-outline-secondary me-2">Valdymo skydelis</Link>}
      </div>
      {user && (
        <div className="d-flex align-items-center">
          <span className="me-2">Prisijungęs kaip: <strong>{user.username}</strong></span>
          <button className="btn btn-danger btn-sm" onClick={handleLogout}>Atsijungti</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;