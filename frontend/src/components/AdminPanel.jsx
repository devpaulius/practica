import React, { useEffect, useState } from 'react';
import API from '../api';
import CategoryManagement from './CategoryManagement';
import UserList from './UserList';

const AdminPanel = () => {
  const [events, setEvents] = useState([]);

  const fetchEvents = async () => {
    const res = await API.get('/admin/events');
    setEvents(res.data);
  };

  const approveEvent = async (id) => {
    await API.put(`/admin/events/${id}/approve`);
    fetchEvents();
  };

  const rejectEvent = async (id) => {
    if (confirm('Ar tikrai norite atmesti renginį?')) {
        await API.delete(`/admin/events/${id}/reject`);
        fetchEvents();
    }
  };

  useEffect(() => { fetchEvents(); }, []);

  return (
    <div>
      <h2>Administravimo skydelis</h2>
      <h4>Laukiantys patvirtinimo renginiai</h4>
      {events.filter(e => !e.is_approved).map(e => (
          <div key={e.id} className="border p-2 mb-2">
              {e.title} - {e.location}
              <button className="btn btn-sm btn-success ms-2" onClick={() => approveEvent(e.id)}>Patvirtinti</button>
              <button className="btn btn-sm btn-danger ms-2" onClick={() => rejectEvent(e.id)}>Atmesti</button>
          </div>
      ))}
      <CategoryManagement />
      <UserList />
    </div>
  );
};

export default AdminPanel;