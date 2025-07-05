import React, { useState } from 'react';
import API from '../api';

const Filter = ({ categories, onFilter }) => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  const handleFilter = async () => {
    let url = '/events?';

    if (selectedCategory) url += `category=${selectedCategory}&`;

    if (selectedDate) {
      url += `date=${selectedDate}`;
    }

    try {
      const res = await API.get(url);
      onFilter(res.data);
    } catch (err) {
      console.error(err);
      alert('Įvyko klaida filtruojant');
    }
  };

  return (
    <div className="mb-4">
      <div className="d-flex mb-2">
        <select 
          className="form-select me-2" 
          value={selectedCategory} 
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">Visos kategorijos</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>

        <input 
          type="date" 
          className="form-control me-2" 
          value={selectedDate} 
          onChange={(e) => setSelectedDate(e.target.value)} 
        />

        <button className="btn btn-primary" onClick={handleFilter}>Filtruoti</button>
      </div>
    </div>
  );
};

export default Filter;