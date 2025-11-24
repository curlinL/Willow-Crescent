import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';

function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isAuthenticated } = useData();
  const navigate = useNavigate();

  // Redirect if already authenticated
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (login(username, password)) {
      navigate('/admin/dashboard');
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <>
      <div className="top_container sub_page">
      </div>

      <section style={{ 
        padding: '100px 0', 
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-5">
              <div className="card" style={{ 
                border: 'none', 
                boxShadow: '0 2px 20px rgba(0,0,0,0.15)' 
              }}>
                <div className="card-body p-5">
                  <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                    <div style={{
                      width: '80px',
                      height: '80px',
                      borderRadius: '50%',
                      backgroundColor: '#0c67e5',
                      margin: '0 auto 15px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                      fontSize: '36px'
                    }}>
                      🔒
                    </div>
                    <h3>Admin Login</h3>
                    <p className="text-muted">Sign in to access the admin dashboard</p>
                  </div>

                  {error && (
                    <div className="alert alert-danger" role="alert">
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                      <label className="form-label">Username</label>
                      <input
                        type="text"
                        className="form-control form-control-lg"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter username"
                        required
                      />
                    </div>
                    <div className="mb-4">
                      <label className="form-label">Password</label>
                      <input
                        type="password"
                        className="form-control form-control-lg"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                        required
                      />
                    </div>
                    <button 
                      type="submit" 
                      className="btn btn-lg w-100"
                      style={{ backgroundColor: '#0c67e5', color: '#fff' }}
                    >
                      Sign In
                    </button>
                  </form>

                  <div style={{ 
                    marginTop: '30px', 
                    padding: '15px', 
                    backgroundColor: '#f8f9fa',
                    borderRadius: '10px',
                    fontSize: '14px'
                  }}>
                    <p className="mb-1"><strong>Demo Credentials:</strong></p>
                    <p className="mb-0 text-muted">
                      Username: <code>admin</code><br />
                      Password: <code>willow2024</code>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AdminLogin;
