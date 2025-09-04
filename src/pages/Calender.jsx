import React from 'react';
import '../styles/Calendar.css';

const Calendar = () => {
  const handleBookingClick = () => {
    window.open('https://calendly.com/bhavanavalluri292/need-a-website', '_blank');
  };

  return (
    <div className="calendar-fab" onClick={handleBookingClick}>
      <div className="fab-icon">
        <i className="fas fa-calendar-alt"></i>
      </div>
      <div className="fab-tooltip">Book a Meeting</div>
    </div>
  );
};

export default Calendar;
