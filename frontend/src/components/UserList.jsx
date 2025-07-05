import React, { useEffect, useState } from 'react';
import API from '../api';

const UserList = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const res = await API.get('/admin/users');
    setUsers(res.data);
  };

  const toggleBlock = async (id, isBlocked) => {
    await API.put(`/admin/users/${id}/block`, { is_blocked: !isBlocked });
    fetchUsers();
  };

  useEffect(() => { fetchUsers(); }, []);

  return (
    <div className="mt-4">
      <h4>Vartotojai</h4>
      {users.map(u => (
        <div key={u.id} className="border p-2 mb-2">
          {u.username} ({u.email}) - {u.role} - {u.is_blocked ? 'Blokuotas' : 'Aktyvus'}
          <button className="btn btn-sm btn-warning ms-2" onClick={() => toggleBlock(u.id, u.is_blocked)}>
            {u.is_blocked ? 'Atblokuoti' : 'Blokuoti'}
          </button>
        </div>
      ))}
    </div>
  );
};

export default UserList;