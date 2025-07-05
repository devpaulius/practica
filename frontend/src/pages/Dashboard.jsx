import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminPanel from '../components/AdminPanel';
import UserEvents from '../components/UserEvents';
import Profile from '../components/Profile.jsx';

const Dashboard = ({ user, loading }) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/');
    }
  }, [user, loading, navigate]);

  if (loading) return null;
  if (!user) return null;

  return (
    <div className="container">
      <h1 className="my-4">Valdymo skydelis</h1>
      <Profile user={user} />
      {user.role === 'admin' ? <AdminPanel /> : <UserEvents />}
    </div>
  );
};

export default Dashboard;