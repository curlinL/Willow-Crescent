import React, { useState } from 'react';
import { schoolInfo } from '../data/schoolInfo';

function Admission() {
  const [formData, setFormData] = useState({
    studentName: '',
    grade: '',
    parentName: '',
    email: '',
    phone: '',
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
      studentName: '',
      grade: '',
      parentName: '',
      email: '',
      phone: '',
      message: ''
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <>
      <div className="top_container sub_page">
      </div>

      <div className="common_style">
        <section className="admission_section">
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <div className="admission_detail-box">
                  <h3>Admission Open for {new Date().getFullYear() + 1}</h3>
                  <p>
                    Unlock the door to a world of possibilities! We're thrilled to announce that 
                    admissions are now open at Willow Crescent Secondary School. Join a vibrant 
                    community dedicated to nurturing individual talents, fostering academic excellence, 
                    and embracing diversity. Our institution provides a dynamic environment where 
                    students thrive, supported by passionate educators and innovative learning approaches. 
                    Don't miss this opportunity to be part of a transformative educational journey!
                  </p>
                  <p><strong>Application Period:</strong> {schoolInfo.admissions.applicationPeriod}</p>
                  <p><strong>Assessment Date:</strong> {schoolInfo.admissions.assessmentDate}</p>
                  <p><strong>School Year:</strong> {schoolInfo.admissions.schoolYear}</p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="admission_img-container">
                  <img src="/admission.png" alt="Admissions" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Requirements Section */}
        <section style={{ padding: '50px 0', backgroundColor: '#f8f9fa' }}>
          <div className="container">
            <h3 style={{ textAlign: 'center', marginBottom: '40px', fontWeight: '600' }}>Admission Requirements</h3>
            <div className="row justify-content-center">
              <div className="col-md-8">
                <div className="card" style={{ border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                  <div className="card-body">
                    <ul className="list-group list-group-flush">
                      {schoolInfo.admissions.requirements.map((req, index) => (
                        <li key={index} className="list-group-item" style={{ display: 'flex', alignItems: 'center' }}>
                          <span style={{
                            width: '25px',
                            height: '25px',
                            borderRadius: '50%',
                            backgroundColor: '#6ebca8',
                            color: '#fff',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: '15px',
                            fontSize: '12px'
                          }}>
                            {index + 1}
                          </span>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Grade Information */}
        <section style={{ padding: '50px 0' }}>
          <div className="container">
            <h3 style={{ textAlign: 'center', marginBottom: '40px', fontWeight: '600' }}>Academic Program</h3>
            <div className="row">
              <div className="col-md-6 mb-4">
                <div className="card h-100" style={{ border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                  <div className="card-body">
                    <h5 className="card-title">Grades Offered</h5>
                    <p className="card-text" style={{ fontSize: '1.5em', color: '#0c67e5' }}>
                      {schoolInfo.academics.grades}
                    </p>
                    <p className="text-muted">{schoolInfo.academics.curriculum}</p>
                  </div>
                </div>
              </div>
              <div className="col-md-6 mb-4">
                <div className="card h-100" style={{ border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                  <div className="card-body">
                    <h5 className="card-title">Subjects Offered</h5>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {schoolInfo.academics.subjects.map((subject, index) => (
                        <span 
                          key={index} 
                          className="badge" 
                          style={{ 
                            backgroundColor: '#6ebca8', 
                            color: '#fff',
                            padding: '8px 12px',
                            fontSize: '0.85em'
                          }}
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Application Form */}
        <section style={{ padding: '50px 0', backgroundColor: '#363636' }}>
          <div className="container">
            <h3 style={{ textAlign: 'center', marginBottom: '40px', color: '#fff' }}>Apply Now</h3>
            <div className="row justify-content-center">
              <div className="col-md-8">
                <div className="card" style={{ border: 'none' }}>
                  <div className="card-body p-4">
                    {submitted && (
                      <div className="alert alert-success" role="alert">
                        Thank you for your interest! We have received your enquiry and will contact you soon.
                      </div>
                    )}
                    <form onSubmit={handleSubmit}>
                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Student's Full Name *</label>
                          <input 
                            type="text" 
                            className="form-control" 
                            name="studentName"
                            value={formData.studentName}
                            onChange={handleChange}
                            required
                          />
                        </div>
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Grade Applying For *</label>
                          <select 
                            className="form-control"
                            name="grade"
                            value={formData.grade}
                            onChange={handleChange}
                            required
                          >
                            <option value="">Select Grade</option>
                            <option value="8">Grade 8</option>
                            <option value="9">Grade 9</option>
                            <option value="10">Grade 10</option>
                            <option value="11">Grade 11</option>
                            <option value="12">Grade 12</option>
                          </select>
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Parent/Guardian Name *</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          name="parentName"
                          value={formData.parentName}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Email Address *</label>
                          <input 
                            type="email" 
                            className="form-control" 
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                          />
                        </div>
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Phone Number *</label>
                          <input 
                            type="tel" 
                            className="form-control" 
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Additional Information</label>
                        <textarea 
                          className="form-control" 
                          rows="4"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Any additional information you'd like to share..."
                        />
                      </div>
                      <button 
                        type="submit" 
                        className="btn btn-lg w-100"
                        style={{ backgroundColor: '#6ebca8', color: '#fff' }}
                      >
                        Submit Application Enquiry
                      </button>
                    </form>
                    <p className="text-muted mt-3 text-center small">
                      For more information, contact us at: {schoolInfo.admissionsEmail}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default Admission;
