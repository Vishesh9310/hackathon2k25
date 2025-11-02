import React from 'react';
import musicnight from '../../assets/musicnight.png';
import techworkshop from '../../assets//techworkshop.png';
import sportmeet from '../../assets/sportmeet.png';
import danceshow from '../../assets/danceshow.png';
import '../../styles/Event.css';

const Event = () => {
  return (
    <div><section className="events">
    <h2>Upcoming Events</h2>
    <div className="event-grid">
      <div className="event-card">
        <img src={musicnight} alt="Music Night" />
        <h3>Music Night</h3>
        <p>A mesmerizing evening with bands and solo artists performing live.</p>
      </div>

      <div className="event-card">
        <img src={techworkshop} alt="Tech Workshop" />
        <h3>Tech Workshop</h3>
        <p>Hands-on sessions with experts on AI, Web Development, and Cloud.</p>
      </div>

      <div className="event-card">
        <img src={sportmeet} alt="Sports Meet" />
        <h3>Sports Meet</h3>
        <p>Show your spirit in cricket, football, athletics, and more competitions.</p>
      </div>

      <div className="event-card">
        <img src={danceshow} alt="Dance Show" />
        <h3>Dance Show</h3>
        <p>Feel the energy as groups perform breathtaking dance acts.</p>
      </div>
    </div>
  </section>
</div>
  )
}

export default Event