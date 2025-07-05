import React, { useEffect, useState } from 'react';
import API from '../api';

const UserEvents = () => {
  const [events, setEvents] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [categories, setCategories] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const fetchMyEvents = async () => {
    const res = await API.get('/myevents');
    setEvents(res.data);
  };

  const fetchCategories = async () => {
    const res = await API.get('/categories');
    setCategories(res.data);
  };

  const deleteEvent = async (id) => {
    if (confirm('Ar tikrai norite ištrinti renginį?')) {
      await API.delete(`/events/${id}`);
      fetchMyEvents();
    }
  };

  const handleEdit = (event) => {
    setSelectedEvent(event);
    setTitle(event.title);
    setDescription(event.description);
    const formattedDate = event.event_date.slice(0, 16);
    setEventDate(formattedDate);
    setLocation(event.location);
    setCategoryId(event.category_id);
    setImageUrl(event.image_url);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selectedEvent) {
      await API.put(`/events/${selectedEvent.id}`, {
        title,
        description,
        event_date: eventDate,
        location,
        category_id: categoryId,
        image_url: imageUrl
      });
    } else {
      await API.post('/events', {
        title,
        description,
        event_date: eventDate,
        location,
        category_id: categoryId,
        image_url: imageUrl
      });
    }
    resetForm();
    fetchMyEvents();
  };

  const resetForm = () => {
    setSelectedEvent(null);
    setTitle('');
    setDescription('');
    setEventDate('');
    setLocation('');
    setCategoryId('');
    setImageUrl('');
  };

  useEffect(() => {
    fetchMyEvents();
    fetchCategories();
  }, []);

  return (
    <div>
      <h4>Mano renginiai</h4>
      {events.map(e => (
        <div key={e.id} className="border p-2 mb-2">
          {e.title} - {e.location}
          <button className="btn btn-sm btn-warning ms-2" onClick={() => handleEdit(e)}>Redaguoti</button>
          <button className="btn btn-sm btn-danger ms-2" onClick={() => deleteEvent(e.id)}>Ištrinti</button>
        </div>
      ))}

      <h4 className="mt-4">{selectedEvent ? 'Redaguoti renginį' : 'Sukurti renginį'}</h4>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Pavadinimas" className="form-control mb-2" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input type="text" placeholder="Aprašymas" className="form-control mb-2" value={description} onChange={(e) => setDescription(e.target.value)} />
        <input type="datetime-local" className="form-control mb-2" value={eventDate} onChange={(e) => setEventDate(e.target.value)} required />
        <input type="text" placeholder="Vieta" className="form-control mb-2" value={location} onChange={(e) => setLocation(e.target.value)} required />

        <select className="form-control mb-2" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
          <option value="">Pasirinkite kategoriją</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>

        <input type="text" placeholder="Nuotraukos URL" className="form-control mb-2" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />

        <button type="submit" className="btn btn-primary">{selectedEvent ? 'Atnaujinti' : 'Sukurti'}</button>
        {selectedEvent && <button type="button" className="btn btn-secondary ms-2" onClick={resetForm}>Atšaukti</button>}
      </form>
    </div>
  );
};

export default UserEvents;