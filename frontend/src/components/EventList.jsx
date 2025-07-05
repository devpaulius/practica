import React from 'react';
import EventCard from './EventCard';

const EventList = ({ events, refresh, user }) => {
  return (
    <div>
      {events.map(e => (
        <EventCard key={e.id} event={e} refresh={refresh} user={user} />
      ))}
    </div>
  );
};

export default EventList;