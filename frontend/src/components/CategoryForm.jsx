import React, { useState } from 'react';
import API from '../api';

const CategoryForm = () => {
  const [name, setName] = useState('');

  const createCategory = async (e) => {
    e.preventDefault();
    await API.post('/admin/categories', { name });
    setName('');
    alert('Category created.');
  };

  return (
    <form onSubmit={createCategory} className="mt-4">
      <h4>Create Category</h4>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="form-control mb-2" required />
      <button type="submit" className="btn btn-primary">Create</button>
    </form>
  );
};

export default CategoryForm;