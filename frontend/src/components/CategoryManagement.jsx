import React, { useEffect, useState } from 'react';
import API from '../api';

const CategoryManagement = () => {
  const [categories, setCategories] = useState([]);
  const [newName, setNewName] = useState('');
  const [editCategory, setEditCategory] = useState(null);

  const fetchCategories = async () => {
    const res = await API.get('/categories');
    setCategories(res.data);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    await API.post('/admin/categories', { name: newName });
    setNewName('');
    fetchCategories();
  };

  const handleDelete = async (id) => {
    if (confirm('Ar tikrai norite ištrinti kategoriją?')) {
      await API.delete(`/admin/categories/${id}`);
      fetchCategories();
    }
  };

  const handleEdit = (category) => {
    setEditCategory(category);
    setNewName(category.name);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    await API.put(`/admin/categories/${editCategory.id}`, { name: newName });
    setEditCategory(null);
    setNewName('');
    fetchCategories();
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="mt-4">
      <h4>Kategorijų valdymas</h4>
      {categories.map(cat => (
        <div key={cat.id} className="border p-2 mb-2">
          {cat.name}
          <button className="btn btn-sm btn-warning ms-2" onClick={() => handleEdit(cat)}>Redaguoti</button>
          <button className="btn btn-sm btn-danger ms-2" onClick={() => handleDelete(cat.id)}>Ištrinti</button>
        </div>
      ))}

      <form onSubmit={editCategory ? handleUpdate : handleCreate} className="mt-3">
        <h5>{editCategory ? 'Redaguoti kategoriją' : 'Sukurti naują kategoriją'}</h5>
        <input type="text" className="form-control mb-2" placeholder="Pavadinimas" value={newName} onChange={(e) => setNewName(e.target.value)} required />
        <button type="submit" className="btn btn-primary">{editCategory ? 'Atnaujinti' : 'Sukurti'}</button>
        {editCategory && <button type="button" className="btn btn-secondary ms-2" onClick={() => { setEditCategory(null); setNewName(''); }}>Atšaukti</button>}
      </form>
    </div>
  );
};

export default CategoryManagement;