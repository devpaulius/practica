import API from '../api';

const EventCard = ({ event, refresh, user }) => {
  const handleRate = async (rating) => {
    if (!user) {
      alert('Norėdami vertinti renginį, turite prisijungti.');
      return;
    }

    try {
      await API.post(`/events/${event.id}/rate`, { rating });
      refresh();
    } catch (err) {
      if (err.response?.status === 401) {
        alert('Jūsų sesija baigėsi. Prisijunkite dar kartą.');
      } else {
        alert('Įvyko klaida vertinant renginį.');
      }
    }
  };

  return (
    <div className="card mb-3">
      <img src={event.image_url} className="img-thumbnail mb-2" alt={event.title} style={{ margin: '10px', width: '300px', height: '300px', objectFit: 'cover' }} />
      <div className="card-body">
        <h5 className="card-title">{event.title}</h5>
        <p className="card-text">{event.description}</p>
        <p className="card-text"><small className="text-muted">{event.location} | {event.event_date}</small></p>
        <p className="card-text">Vidutinis įvertinimas: {event.average_rating} ⭐</p>
        <p className="card-text">Balsų skaičius: {event.rating_count}</p>

        <div>
          {[1, 2, 3, 4, 5].map(num => (
            <button key={num} className="btn btn-sm btn-outline-warning me-1" onClick={() => handleRate(num)}>
              {num}⭐
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EventCard;