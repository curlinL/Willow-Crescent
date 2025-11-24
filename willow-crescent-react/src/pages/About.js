import React from 'react';
import { schoolInfo } from '../data/schoolInfo';

function About() {
  return (
    <>
      <div className="top_container sub_page">
      </div>

      <div className="common_style">
        <section className="about_section">
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <div className="about_img-container">
                  <img src="/wcss.jpg" alt="Willow Crescent School" className="imgwcss" />
                </div>
              </div>
              <div className="col-md-6">
                <div className="about_detail-box">
                  <h3>About {schoolInfo.name}</h3>
                  <p>
                    Welcome to Willow Crescent Secondary School, where we inspire and empower students 
                    for a bright future. Our vibrant learning community is dedicated to academic excellence, 
                    personal growth, and fostering a love for learning. With a dedicated faculty, diverse 
                    extracurricular activities, and a focus on character development, Willow Crescent is 
                    the perfect place for students to thrive.
                  </p>
                  <p><strong>{schoolInfo.founded}</strong></p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about_section">
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <div className="about_detail-box" style={{ textAlign: 'left' }}>
                  <h3>Our Mission</h3>
                  <p>{schoolInfo.about.mission}</p>
                  <h3 style={{ marginTop: '30px' }}>Our Vision</h3>
                  <p>{schoolInfo.about.vision}</p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="about_img-container">
                  <img src="/students.jpg" alt="Students" className="imgwcss" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section style={{ padding: '50px 0', backgroundColor: '#f8f9fa' }}>
          <div className="container">
            <h3 style={{ textAlign: 'center', marginBottom: '40px', fontWeight: '600' }}>Our Core Values</h3>
            <div className="row">
              {schoolInfo.about.values.map((value, index) => (
                <div key={index} className="col-md-4 mb-4">
                  <div className="card h-100" style={{ border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', textAlign: 'center', padding: '20px' }}>
                    <div className="card-body">
                      <div style={{ 
                        width: '60px', 
                        height: '60px', 
                        borderRadius: '50%', 
                        backgroundColor: '#6ebca8', 
                        margin: '0 auto 15px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: '24px',
                        fontWeight: 'bold'
                      }}>
                        {index + 1}
                      </div>
                      <h5 className="card-title">{value}</h5>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Staff Section */}
        <section style={{ padding: '50px 0' }}>
          <div className="container">
            <h3 style={{ textAlign: 'center', marginBottom: '40px', fontWeight: '600' }}>Our Leadership</h3>
            <div className="row justify-content-center">
              <div className="col-md-6 mb-4">
                <div className="card" style={{ border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                  <div className="card-body text-center">
                    <div style={{
                      width: '100px',
                      height: '100px',
                      borderRadius: '50%',
                      backgroundColor: '#0c67e5',
                      margin: '0 auto 15px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                      fontSize: '36px'
                    }}>
                      👩‍💼
                    </div>
                    <h4>{schoolInfo.staff.principal.name}</h4>
                    <p className="text-muted">{schoolInfo.staff.principal.title}</p>
                    <p style={{ fontStyle: 'italic' }}>"{schoolInfo.staff.principal.message}"</p>
                  </div>
                </div>
              </div>
              <div className="col-md-6 mb-4">
                <div className="card" style={{ border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                  <div className="card-body text-center">
                    <div style={{
                      width: '100px',
                      height: '100px',
                      borderRadius: '50%',
                      backgroundColor: '#6ebca8',
                      margin: '0 auto 15px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                      fontSize: '36px'
                    }}>
                      👨‍💼
                    </div>
                    <h4>{schoolInfo.staff.deputyPrincipal.name}</h4>
                    <p className="text-muted">{schoolInfo.staff.deputyPrincipal.title}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <h4 style={{ textAlign: 'center', marginTop: '40px', marginBottom: '30px' }}>Heads of Departments</h4>
            <div className="row">
              {schoolInfo.staff.headOfDepartments.map((hod, index) => (
                <div key={index} className="col-md-3 mb-3">
                  <div className="card h-100" style={{ border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', textAlign: 'center' }}>
                    <div className="card-body">
                      <h6>{hod.name}</h6>
                      <p className="text-muted small">{hod.department}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Facilities Section */}
        <section style={{ padding: '50px 0', backgroundColor: '#363636', color: '#fff' }}>
          <div className="container">
            <h3 style={{ textAlign: 'center', marginBottom: '40px' }}>Our Facilities</h3>
            <div className="row">
              {schoolInfo.facilities.map((facility, index) => (
                <div key={index} className="col-md-3 col-sm-6 mb-3">
                  <div style={{ 
                    backgroundColor: 'rgba(255,255,255,0.1)', 
                    padding: '20px', 
                    borderRadius: '10px',
                    textAlign: 'center'
                  }}>
                    ✓ {facility}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default About;
