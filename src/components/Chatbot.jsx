import React, { useEffect } from 'react'
import { useState } from 'react';
import Message from './Message'
import '../styles/Chatbot.css'

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { text: "Hi! How can I help you today?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { text: input, sender: "user" };
    setMessages([...messages, userMessage]);
    setInput("");

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        text: "" + input,
        sender: "bot"
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSend();
  };
  return (
    <div className='flex justify-center'>
      <div>
        <h1 className='text-blue-600 font-bold italic'>Chatbot</h1>

        <div className="chat-container h-screen">
          <div className="chat-box">
            {messages.map((msg, idx) => (
              <Message key={idx} text={msg.text} sender={msg.sender} />
            ))}
          </div>
          <div className="input-box w-full">
            <input
              type="text"
              value={input}
              placeholder="Type your message..."
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            
          </div>
          <button onClick={handleSend}>Send</button>
        </div>
      </div>

    </div>
  )
}

export default Chatbot


