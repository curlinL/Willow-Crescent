import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { schoolInfo } from '../data/schoolInfo';

function Home() {
  const { newsItems } = useData();
  const [activeSlide, setActiveSlide] = useState(0);

  const testimonials = [
    {
      name: "Sarah Mkhize",
      role: "Grade 12 Student",
      text: "Willow Crescent has been instrumental in shaping my academic journey. The teachers are dedicated and the learning environment is fantastic!"
    },
    {
      name: "David Nkosi",
      role: "Parent",
      text: "We couldn't be happier with our decision to enroll our children here. The school's commitment to excellence is evident in everything they do."
    },
    {
      name: "Amanda Peters",
      role: "Alumni",
      text: "My time at Willow Crescent prepared me well for university. The skills and values I learned here continue to guide me in my career."
    }
  ];

  return (
    <>
      <div className="top_container">
        <section className="hero_section">
          <div className="hero-container container">
            <div className="hero_detail-box">
              <h1>Welcome to {schoolInfo.name}</h1>
              <p>
                {schoolInfo.about.mission}
              </p>
              <div className="hero_btn-continer">
                <Link to="/about" className="call_to-btn btn_white-border">
                  Read More
                </Link>
              </div>
            </div>
            <div className="hero_img-container">
              <div>
                <img src="/hero.png" alt="Students at Willow Crescent" className="img-fluid" />
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="common_style">
        {/* About Section */}
        <section className="about_section">
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <div className="about_img-container">
                  <img src="/about.png" alt="About Willow Crescent" />
                </div>
              </div>
              <div className="col-md-6">
                <div className="about_detail-box">
                  <h3>About our School</h3>
                  <p>
                    At Willow Crescent Secondary School, our ethos revolves around creating an inclusive 
                    and inspiring educational haven for every student. We believe in harnessing individual 
                    strengths, fostering a sense of community, and encouraging a thirst for knowledge. 
                    With a commitment to academic excellence, holistic development, and a diverse array 
                    of extracurricular opportunities, we aim to equip our students with the skills and 
                    mindset needed to thrive in an ever-evolving world.
                  </p>
                  <div>
                    <Link to="/about" className="call_to-btn btn_white-border">
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Admission Section */}
        <section className="admission_section">
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <div className="admission_detail-box">
                  <h3>Admission Open</h3>
                  <p>
                    Unlock the door to a world of possibilities! We're thrilled to announce that 
                    admissions are now open at Willow Crescent Secondary School. Join a vibrant 
                    community dedicated to nurturing individual talents, fostering academic excellence, 
                    and embracing diversity. Our institution provides a dynamic environment where 
                    students thrive, supported by passionate educators and innovative learning approaches.
                  </p>
                  <div>
                    <Link to="/admission" className="call_to-btn btn_white-border">
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="admission_img-container">
                  <img src="/admission.png" alt="Admissions at Willow Crescent" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Section */}
        <section className="why_section">
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <div className="why_img-container">
                  <img src="/why.png" alt="Why Willow Crescent" />
                </div>
              </div>
              <div className="col-md-6">
                <div className="why_detail-box">
                  <h3>Why Learn at Willow Crescent</h3>
                  <p>
                    Discover the difference at Willow Crescent Secondary School—a place where learning 
                    transcends the ordinary. Our commitment to excellence in education goes beyond textbooks; 
                    it's about nurturing curiosity, embracing diversity, and fostering a culture of innovation.
                  </p>
                  <div>
                    <Link to="/why" className="call_to-btn btn_white-border">
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="determine_section">
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <div className="determine_detail-box">
                  <h3>Our Achievements</h3>
                  <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '30px' }}>
                    <div className="stat-item" style={{ textAlign: 'center' }}>
                      <h2 style={{ color: '#0c67e5', fontSize: '2.5em', marginBottom: '5px' }}>{schoolInfo.statistics.students}</h2>
                      <p style={{ margin: 0 }}>Students</p>
                    </div>
                    <div className="stat-item" style={{ textAlign: 'center' }}>
                      <h2 style={{ color: '#0c67e5', fontSize: '2.5em', marginBottom: '5px' }}>{schoolInfo.statistics.teachers}</h2>
                      <p style={{ margin: 0 }}>Teachers</p>
                    </div>
                    <div className="stat-item" style={{ textAlign: 'center' }}>
                      <h2 style={{ color: '#0c67e5', fontSize: '2.5em', marginBottom: '5px' }}>{schoolInfo.statistics.passRate}</h2>
                      <p style={{ margin: 0 }}>Pass Rate</p>
                    </div>
                    <div className="stat-item" style={{ textAlign: 'center' }}>
                      <h2 style={{ color: '#0c67e5', fontSize: '2.5em', marginBottom: '5px' }}>{schoolInfo.statistics.classrooms}</h2>
                      <p style={{ margin: 0 }}>Classrooms</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="determine_img-container">
                  <img src="/determine.png" alt="Our Achievements" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Testimonial Section */}
      <section className="client_section layout_padding">
        <h2>Testimonials</h2>
        <div className="container">
          <div className="carousel slide">
            <ol className="carousel-indicators">
              {testimonials.map((_, index) => (
                <li 
                  key={index}
                  className={activeSlide === index ? 'active' : ''}
                  onClick={() => setActiveSlide(index)}
                  style={{ cursor: 'pointer' }}
                />
              ))}
            </ol>
            <div className="carousel-inner">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={index} 
                  className={`carousel-item ${activeSlide === index ? 'active' : ''}`}
                  style={{ display: activeSlide === index ? 'block' : 'none' }}
                >
                  <div className="row">
                    <div className="col-md-3">
                      <div className="client_img-box">
                        <img src="/client.png" alt={testimonial.name} />
                      </div>
                    </div>
                    <div className="col-md-9">
                      <div className="client_detail-box">
                        <h5>{testimonial.name}</h5>
                        <p><em>{testimonial.role}</em></p>
                        <p>{testimonial.text}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section className="news_preview_section" style={{ padding: '50px 0', backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '40px', fontWeight: '600' }}>Latest News</h2>
          <div className="row">
            {newsItems.slice(0, 3).map((news) => (
              <div key={news.id} className="col-md-4 mb-4">
                <div className="card h-100" style={{ border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                  <div className="card-body">
                    <span className={`badge ${news.priority === 'high' ? 'bg-danger' : news.priority === 'medium' ? 'bg-warning' : 'bg-info'}`}>
                      {news.priority === 'high' ? 'Important' : news.priority === 'medium' ? 'Notice' : 'Info'}
                    </span>
                    <h5 className="card-title mt-2">{news.title}</h5>
                    <p className="card-text text-muted small">{news.date}</p>
                    <p className="card-text">{news.content.substring(0, 100)}...</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <Link to="/news" className="call_to-btn" style={{ backgroundColor: '#6ebca8', color: '#fff' }}>
              View All News
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
