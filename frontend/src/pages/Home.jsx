import React, { useEffect, useState } from 'react';
import EventList from '../components/EventList';
import Filter from '../components/Filter';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';
import API from '../api';

const Home = ({ user }) => {
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);

  const fetchEvents = async (categoryId = null, date = null) => {
    let url = '/events?';
    if (categoryId) url += `category=${categoryId}&`;
    if (date) url += `date=${date}`;
    const res = await API.get(url);
    setEvents(res.data);
  };

  const fetchCategories = async () => {
    const res = await API.get('/categories');
    setCategories(res.data);
  };

  useEffect(() => {
    fetchEvents();
    fetchCategories();
  }, []);

  return (
    <div className="container">
      <h1 className="my-4">Renginiai</h1>
      <Filter categories={categories} onFilter={setEvents} />
      <EventList events={events} refresh={fetchEvents} user={user} />
      {!user && <LoginForm />} 
      {!user && <RegisterForm />} 
    </div>
  );
};

export default Home;