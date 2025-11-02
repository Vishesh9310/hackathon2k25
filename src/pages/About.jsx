import React from 'react'
import '../styles/AboutUs.css'

const About = () => {
  return (
    <>
    <section className="about">
        <h2 className="heading">About Us</h2>
        <p className="about-text">
            Welcome to <strong>Campus Solution</strong> – your one stop platform for learning, growth, and innovation.
            Our mission is to provide students with the tools and resources they need to excel academically and
            personally.
            From notes, projects, and coding help to career guidance, we strive to make education accessible and
            engaging.
        </p>
    </section>
    <section className="mission-vision">
        <div className="mv-card">
            <h3 className="heading">Our Mission</h3>
            <p>
                To empower students with quality learning resources, modern tech solutions,
                and a supportive community that helps them achieve their academic and career goals.
            </p>
        </div>

        <div className="mv-card">
            <h3 className="heading">Our Vision</h3>
            <p>
                To become a leading student-driven platform that bridges the gap between
                education and real-world opportunities, fostering innovation and collaboration.
            </p>
        </div>
    </section>
    <section className="team">
        <h2 className="heading">Meet Our Team</h2>
        <div className="team-members">
            <div className="member-card">Pallavi Kumari</div>
            <div className="member-card">Neha Kumari</div>
            <div className="member-card">Bushara</div>
            <div className="member-card">Deepak</div>
            <div className="member-card">Vishesh</div>
        </div>
    </section>
</>
  )
}

export default About