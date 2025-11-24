import React, { useState } from 'react';
import { schoolInfo } from '../data/schoolInfo';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <>
      <div className="top_container sub_page">
      </div>

      <section className="contact_section">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <div className="d-flex justify-content-center d-md-block">
                <h2>Contact Us</h2>
              </div>
              {submitted && (
                <div className="alert alert-success" role="alert">
                  Thank you for your message! We will get back to you soon.
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="contact_form-container">
                  <div>
                    <div>
                      <input 
                        type="text" 
                        placeholder="Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div>
                      <input 
                        type="email" 
                        placeholder="Email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div>
                      <input 
                        type="text" 
                        placeholder="Phone Number"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                    <div>
                      <select 
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        style={{ 
                          width: '90%', 
                          padding: '10px', 
                          margin: '15px 0',
                          border: 'none',
                          borderBottom: '1px solid #000'
                        }}
                      >
                        <option value="">Select Subject</option>
                        <option value="admissions">Admissions Enquiry</option>
                        <option value="general">General Information</option>
                        <option value="academics">Academic Programs</option>
                        <option value="careers">Career Opportunities</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="mt-3">
                      <textarea 
                        placeholder="Your Message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="4"
                        style={{
                          width: '90%',
                          padding: '10px',
                          border: 'none',
                          borderBottom: '1px solid #000',
                          resize: 'vertical'
                        }}
                        required
                      />
                    </div>
                    <div className="mt-4">
                      <button type="submit">Send</button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
            <div className="col-md-6">
              <div className="contact_img-box">
                <img src="/students.jpg" alt="Contact Us" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section style={{ padding: '50px 0', backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card h-100" style={{ border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', textAlign: 'center' }}>
                <div className="card-body">
                  <div style={{ fontSize: '40px', marginBottom: '15px' }}>📍</div>
                  <h5>Our Location</h5>
                  <p className="text-muted">
                    {schoolInfo.address}<br />
                    {schoolInfo.city}, {schoolInfo.state}<br />
                    {schoolInfo.postalCode}<br />
                    {schoolInfo.country}
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100" style={{ border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', textAlign: 'center' }}>
                <div className="card-body">
                  <div style={{ fontSize: '40px', marginBottom: '15px' }}>📞</div>
                  <h5>Contact Numbers</h5>
                  <p className="text-muted">
                    <strong>Main:</strong> {schoolInfo.phone}<br />
                    <strong>Hours:</strong> {schoolInfo.operatingHours.days}<br />
                    {schoolInfo.operatingHours.office}
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100" style={{ border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', textAlign: 'center' }}>
                <div className="card-body">
                  <div style={{ fontSize: '40px', marginBottom: '15px' }}>✉️</div>
                  <h5>Email Us</h5>
                  <p className="text-muted">
                    <strong>General:</strong><br /> {schoolInfo.email}<br /><br />
                    <strong>Admissions:</strong><br /> {schoolInfo.admissionsEmail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section style={{ padding: '0' }}>
        <div style={{
          height: '400px',
          backgroundColor: '#e0e0e0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column'
        }}>
          <div style={{ fontSize: '60px' }}>🗺️</div>
          <h4>Find Us Here</h4>
          <p className="text-muted">{schoolInfo.address}, {schoolInfo.city}</p>
        </div>
      </section>

      {/* Office Hours */}
      <section style={{ padding: '50px 0', backgroundColor: '#363636', color: '#fff' }}>
        <div className="container text-center">
          <h3 style={{ marginBottom: '30px' }}>Office Hours</h3>
          <div className="row justify-content-center">
            <div className="col-md-4">
              <h5 style={{ color: '#6ebca8' }}>School Day</h5>
              <p>{schoolInfo.operatingHours.schoolDay}</p>
            </div>
            <div className="col-md-4">
              <h5 style={{ color: '#6ebca8' }}>Admin Office</h5>
              <p>{schoolInfo.operatingHours.office}</p>
            </div>
            <div className="col-md-4">
              <h5 style={{ color: '#6ebca8' }}>Days Open</h5>
              <p>{schoolInfo.operatingHours.days}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
