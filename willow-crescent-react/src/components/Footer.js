import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { schoolInfo } from '../data/schoolInfo';

function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <>
      <section className="info_section layout_padding-top">
        <div className="info_logo-box">
          <h2>Willow Crescent</h2>
        </div>
        <div className="container layout_padding2">
          <div className="row">
            <div className="col-md-3">
              <h5>About Us</h5>
              <p>{schoolInfo.about.mission.substring(0, 150)}...</p>
              <p><strong>Founded:</strong> {schoolInfo.founded}</p>
            </div>
            <div className="col-md-3">
              <h5>Useful Links</h5>
              <ul>
                <li>
                  <Link to="/about">About Us</Link>
                </li>
                <li>
                  <Link to="/admission">Admissions</Link>
                </li>
                <li>
                  <Link to="/gallery">Gallery</Link>
                </li>
                <li>
                  <Link to="/news">News & Blog</Link>
                </li>
                <li>
                  <Link to="/contact">Contact Us</Link>
                </li>
              </ul>
            </div>
            <div className="col-md-3">
              <h5>Contact Us</h5>
              <p>
                <strong>Address:</strong><br />
                {schoolInfo.address}<br />
                {schoolInfo.city}, {schoolInfo.state}<br />
                {schoolInfo.postalCode}
              </p>
              <p>
                <strong>Phone:</strong> {schoolInfo.phone}<br />
                <strong>Email:</strong> {schoolInfo.email}
              </p>
              <p>
                <strong>Hours:</strong><br />
                {schoolInfo.operatingHours.days}<br />
                {schoolInfo.operatingHours.office}
              </p>
            </div>
            <div className="col-md-3">
              <div className="subscribe_container">
                <h5>Newsletter</h5>
                <div className="form_container">
                  <form onSubmit={handleSubscribe}>
                    <input 
                      type="email" 
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <button type="submit">
                      {subscribed ? 'Subscribed!' : 'Subscribe'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="social_container">
            <div className="social-box">
              <a href={schoolInfo.socialMedia.facebook} target="_blank" rel="noopener noreferrer">
                <img src="/fb.png" alt="Facebook" />
              </a>
              <a href={schoolInfo.socialMedia.twitter} target="_blank" rel="noopener noreferrer">
                <img src="/twitter.png" alt="Twitter" />
              </a>
              <a href={schoolInfo.socialMedia.linkedin} target="_blank" rel="noopener noreferrer">
                <img src="/linkedin.png" alt="LinkedIn" />
              </a>
              <a href={schoolInfo.socialMedia.instagram} target="_blank" rel="noopener noreferrer">
                <img src="/instagram.png" alt="Instagram" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="container-fluid footer_section">
        <p>
          Copyright &copy; {new Date().getFullYear()} Willow Crescent Secondary School. All Rights Reserved.
        </p>
      </section>
    </>
  );
}

export default Footer;
