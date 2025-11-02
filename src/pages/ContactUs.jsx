import React from 'react'
import '../styles/ContactUs.css'

const ContactUs = () => {
  return (
     <section className="contact">
    <h2 className="heading">Get in Touch</h2>
    <p className="contact-text">We’d love to hear from you! Fill out the form below and we’ll get back to you shortly.</p>

    <form className="contact-form">
      <label for="name">Full Name</label>
      <input type="text" id="name" name="name" placeholder="Enter your name" required />

      <label for="email">Email Address</label>
      <input type="email" id="email" name="email" placeholder="Enter your email" required />

      <label for="message">Message</label>
      <textarea id="message" name="message" placeholder="Write your message" required></textarea>

      <button type="submit">Send Message</button>
    </form>
    </section>
  )
}

export default ContactUs