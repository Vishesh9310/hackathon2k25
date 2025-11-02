import React from 'react';
import '../styles/Message.css';

function Message({ text, sender }) {
  return (
    <div className={`message ${sender}`}>
      <div className="message-text">{text}</div>
    </div>
  );
}

export default Message;
