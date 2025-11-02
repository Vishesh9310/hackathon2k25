import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <>
    <footer className="footer">
        <div className="footer-section">
            <h2 className="logo heading">Acadmanage</h2>
            <p>Your one stop solution for learning & growth.</p>
        </div>

        <div className="footer-section">
            <h3 className="heading">Our Developers</h3>
            <ul>
                <li>Pallavi Kumari</li>
                <li>Neha Kumari</li>
                <li>Bushara</li>
                <li>Deepak</li>
                <li>Vishesh</li>
            </ul>
        </div>

        <div className="footer-section">
            <h3 className="heading">Other Links</h3>
            <ul>
                <li><a href="mailto:vk866797@gmail.com">vk866797@gmail.com</a></li>
                <li><a href="mailto:nehakumarink1730@gmail.com">nehakumarink1730@gmail.com</a></li>
                <li>Contact: <a href="tel:9310365061">9310365061</a></li>
            </ul>
        </div>

        <div className="footer-section">
            <h3 className="heading">Social Media</h3>
            <ul className="social-links">
              <Link>Facebook</Link>
              <Link>Twitter</Link>
              <Link>Instagram</Link>
            </ul>
        </div>
    </footer>

    <div className="footer-bottom">
        <p>© 2025 LogoName. All rights reserved.</p>
    </div>
    </>
  )
}

export default Footer