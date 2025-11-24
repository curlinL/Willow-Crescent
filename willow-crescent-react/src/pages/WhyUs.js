import React from 'react';
import { Link } from 'react-router-dom';
import { schoolInfo } from '../data/schoolInfo';

function WhyUs() {
  const reasons = [
    {
      title: "Academic Excellence",
      description: "Our rigorous curriculum and dedicated teachers ensure students achieve their academic potential.",
      icon: "📚"
    },
    {
      title: "Holistic Development",
      description: "We focus on developing well-rounded individuals through academics, sports, arts, and community service.",
      icon: "🌟"
    },
    {
      title: "Modern Facilities",
      description: "State-of-the-art laboratories, sports facilities, and technology resources support learning.",
      icon: "🏫"
    },
    {
      title: "Experienced Faculty",
      description: "Our qualified and passionate teachers bring expertise and dedication to every classroom.",
      icon: "👨‍🏫"
    },
    {
      title: "Small Class Sizes",
      description: "Personalized attention ensures every student receives the support they need to succeed.",
      icon: "👥"
    },
    {
      title: "Safe Environment",
      description: "A secure and nurturing environment where students can focus on learning and growing.",
      icon: "🛡️"
    }
  ];

  return (
    <>
      <div className="top_container sub_page">
      </div>

      <div className="common_style">
        <section className="why_section">
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <div className="why_img-container">
                  <img src="/IMG_0146.jpg" alt="Why Willow Crescent" className="imgwhy" />
                </div>
              </div>
              <div className="col-md-6">
                <div className="why_detail-box">
                  <h3>Why Choose Willow Crescent?</h3>
                  <p>
                    Choose Willow Crescent Secondary School for an exceptional educational experience! 
                    We're not your average school; we're on a mission to make learning a tremendous adventure. 
                    Our dedicated faculty is here to help you branch out and discover your full potential. 
                    With a curriculum that goes beyond the textbook, we're all about cultivating bright minds 
                    and building character. At Willow Crescent, we believe education should be as engaging 
                    as it is enlightening.
                  </p>
                  <div>
                    <Link to="/admission" className="call_to-btn btn_white-border">
                      Apply Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reasons Section */}
        <section style={{ padding: '50px 0', backgroundColor: '#f8f9fa' }}>
          <div className="container">
            <h3 style={{ textAlign: 'center', marginBottom: '40px', fontWeight: '600' }}>
              What Sets Us Apart
            </h3>
            <div className="row">
              {reasons.map((reason, index) => (
                <div key={index} className="col-md-4 mb-4">
                  <div className="card h-100" style={{ border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                    <div className="card-body text-center">
                      <div style={{ fontSize: '48px', marginBottom: '15px' }}>{reason.icon}</div>
                      <h5 className="card-title">{reason.title}</h5>
                      <p className="card-text text-muted">{reason.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Extracurricular Activities */}
        <section style={{ padding: '50px 0' }}>
          <div className="container">
            <h3 style={{ textAlign: 'center', marginBottom: '40px', fontWeight: '600' }}>
              Extracurricular Activities
            </h3>
            <p style={{ textAlign: 'center', marginBottom: '30px', color: '#666' }}>
              Beyond academics, we offer a wide range of activities to develop students' talents and interests.
            </p>
            <div className="row justify-content-center">
              <div className="col-md-10">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}>
                  {schoolInfo.extracurricular.map((activity, index) => (
                    <span 
                      key={index}
                      style={{
                        backgroundColor: index % 2 === 0 ? '#6ebca8' : '#0c67e5',
                        color: '#fff',
                        padding: '10px 20px',
                        borderRadius: '25px',
                        fontSize: '14px'
                      }}
                    >
                      {activity}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Success Stories */}
        <section style={{ padding: '50px 0', backgroundColor: '#363636', color: '#fff' }}>
          <div className="container">
            <h3 style={{ textAlign: 'center', marginBottom: '40px' }}>Our Track Record</h3>
            <div className="row text-center">
              <div className="col-md-3 col-6 mb-4">
                <h2 style={{ fontSize: '3em', color: '#6ebca8' }}>{schoolInfo.statistics.passRate}</h2>
                <p>Matric Pass Rate</p>
              </div>
              <div className="col-md-3 col-6 mb-4">
                <h2 style={{ fontSize: '3em', color: '#6ebca8' }}>{schoolInfo.statistics.students}</h2>
                <p>Students Enrolled</p>
              </div>
              <div className="col-md-3 col-6 mb-4">
                <h2 style={{ fontSize: '3em', color: '#6ebca8' }}>14+</h2>
                <p>Years of Excellence</p>
              </div>
              <div className="col-md-3 col-6 mb-4">
                <h2 style={{ fontSize: '3em', color: '#6ebca8' }}>100%</h2>
                <p>University Acceptance</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section style={{ padding: '50px 0', textAlign: 'center' }}>
          <div className="container">
            <h3 style={{ marginBottom: '20px' }}>Ready to Join Our School Family?</h3>
            <p style={{ marginBottom: '30px', color: '#666' }}>
              Take the first step towards a brighter future. Apply now for the {new Date().getFullYear() + 1} academic year.
            </p>
            <div>
              <Link 
                to="/admission" 
                className="call_to-btn"
                style={{ backgroundColor: '#0c67e5', color: '#fff', marginRight: '15px' }}
              >
                Apply Now
              </Link>
              <Link 
                to="/contact" 
                className="call_to-btn"
                style={{ backgroundColor: '#6ebca8', color: '#fff' }}
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default WhyUs;
