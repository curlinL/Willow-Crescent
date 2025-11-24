import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';

function AdminDashboard() {
  const navigate = useNavigate();
  const {
    isAuthenticated,
    logout,
    galleryImages,
    addGalleryImage,
    deleteGalleryImage,
    blogPosts,
    addBlogPost,
    deleteBlogPost,
    newsItems,
    addNewsItem,
    deleteNewsItem
  } = useData();

  const [activeSection, setActiveSection] = useState('gallery');
  const [showForm, setShowForm] = useState(false);

  // Gallery form state
  const [galleryForm, setGalleryForm] = useState({
    url: '',
    title: '',
    description: ''
  });

  // Blog form state
  const [blogForm, setBlogForm] = useState({
    title: '',
    content: '',
    author: '',
    category: 'News',
    image: ''
  });

  // News form state
  const [newsForm, setNewsForm] = useState({
    title: '',
    content: '',
    priority: 'medium'
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin');
    }
  }, [isAuthenticated, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/admin');
  };

  const handleGallerySubmit = (e) => {
    e.preventDefault();
    addGalleryImage(galleryForm);
    setGalleryForm({ url: '', title: '', description: '' });
    setShowForm(false);
  };

  const handleBlogSubmit = (e) => {
    e.preventDefault();
    addBlogPost(blogForm);
    setBlogForm({ title: '', content: '', author: '', category: 'News', image: '' });
    setShowForm(false);
  };

  const handleNewsSubmit = (e) => {
    e.preventDefault();
    addNewsItem(newsForm);
    setNewsForm({ title: '', content: '', priority: 'medium' });
    setShowForm(false);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <>
      <div className="top_container sub_page">
      </div>

      <section style={{ padding: '30px 0', minHeight: '80vh' }}>
        <div className="container-fluid">
          <div className="row">
            {/* Sidebar */}
            <div className="col-md-3 col-lg-2" style={{ 
              backgroundColor: '#363636', 
              minHeight: 'calc(100vh - 200px)',
              padding: '20px'
            }}>
              <div style={{ color: '#fff', marginBottom: '30px' }}>
                <h5>Admin Panel</h5>
                <p className="text-muted small">Willow Crescent</p>
              </div>
              
              <nav>
                <button
                  onClick={() => { setActiveSection('gallery'); setShowForm(false); }}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    marginBottom: '10px',
                    border: 'none',
                    borderRadius: '8px',
                    backgroundColor: activeSection === 'gallery' ? '#6ebca8' : 'transparent',
                    color: '#fff',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  🖼️ Gallery Management
                </button>
                <button
                  onClick={() => { setActiveSection('blog'); setShowForm(false); }}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    marginBottom: '10px',
                    border: 'none',
                    borderRadius: '8px',
                    backgroundColor: activeSection === 'blog' ? '#6ebca8' : 'transparent',
                    color: '#fff',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  📝 Blog Posts
                </button>
                <button
                  onClick={() => { setActiveSection('news'); setShowForm(false); }}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    marginBottom: '10px',
                    border: 'none',
                    borderRadius: '8px',
                    backgroundColor: activeSection === 'news' ? '#6ebca8' : 'transparent',
                    color: '#fff',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  📢 News & Announcements
                </button>
              </nav>

              <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px' }}>
                <button
                  onClick={handleLogout}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    border: 'none',
                    borderRadius: '8px',
                    backgroundColor: '#dc3545',
                    color: '#fff',
                    cursor: 'pointer'
                  }}
                >
                  🚪 Logout
                </button>
              </div>
            </div>

            {/* Main Content */}
            <div className="col-md-9 col-lg-10" style={{ padding: '20px 40px' }}>
              {/* Gallery Management */}
              {activeSection === 'gallery' && (
                <>
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3>Gallery Management</h3>
                    <button
                      onClick={() => setShowForm(!showForm)}
                      className="btn"
                      style={{ backgroundColor: '#6ebca8', color: '#fff' }}
                    >
                      {showForm ? 'Cancel' : '+ Add Image'}
                    </button>
                  </div>

                  {showForm && (
                    <div className="card mb-4" style={{ border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                      <div className="card-body">
                        <h5>Add New Image</h5>
                        <form onSubmit={handleGallerySubmit}>
                          <div className="row">
                            <div className="col-md-6 mb-3">
                              <label className="form-label">Image URL *</label>
                              <input
                                type="text"
                                className="form-control"
                                value={galleryForm.url}
                                onChange={(e) => setGalleryForm({...galleryForm, url: e.target.value})}
                                placeholder="Enter image URL (e.g., /wcss.jpg or https://...)"
                                required
                              />
                              <small className="text-muted">Use local path like /image.jpg for images in public folder</small>
                            </div>
                            <div className="col-md-6 mb-3">
                              <label className="form-label">Title *</label>
                              <input
                                type="text"
                                className="form-control"
                                value={galleryForm.title}
                                onChange={(e) => setGalleryForm({...galleryForm, title: e.target.value})}
                                placeholder="Enter image title"
                                required
                              />
                            </div>
                          </div>
                          <div className="mb-3">
                            <label className="form-label">Description</label>
                            <textarea
                              className="form-control"
                              value={galleryForm.description}
                              onChange={(e) => setGalleryForm({...galleryForm, description: e.target.value})}
                              placeholder="Enter image description"
                              rows="2"
                            />
                          </div>
                          <button type="submit" className="btn" style={{ backgroundColor: '#0c67e5', color: '#fff' }}>
                            Add to Gallery
                          </button>
                        </form>
                      </div>
                    </div>
                  )}

                  <div className="row">
                    {galleryImages.map((image) => (
                      <div key={image.id} className="col-md-4 col-lg-3 mb-4">
                        <div className="card h-100" style={{ border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                          <img
                            src={image.url}
                            alt={image.title}
                            style={{ width: '100%', height: '150px', objectFit: 'cover' }}
                          />
                          <div className="card-body">
                            <h6 className="card-title">{image.title}</h6>
                            <p className="card-text small text-muted">{image.description}</p>
                            <button
                              onClick={() => deleteGalleryImage(image.id)}
                              className="btn btn-sm btn-danger"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* Blog Management */}
              {activeSection === 'blog' && (
                <>
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3>Blog Post Management</h3>
                    <button
                      onClick={() => setShowForm(!showForm)}
                      className="btn"
                      style={{ backgroundColor: '#6ebca8', color: '#fff' }}
                    >
                      {showForm ? 'Cancel' : '+ Add Post'}
                    </button>
                  </div>

                  {showForm && (
                    <div className="card mb-4" style={{ border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                      <div className="card-body">
                        <h5>Add New Blog Post</h5>
                        <form onSubmit={handleBlogSubmit}>
                          <div className="row">
                            <div className="col-md-8 mb-3">
                              <label className="form-label">Title *</label>
                              <input
                                type="text"
                                className="form-control"
                                value={blogForm.title}
                                onChange={(e) => setBlogForm({...blogForm, title: e.target.value})}
                                placeholder="Enter post title"
                                required
                              />
                            </div>
                            <div className="col-md-4 mb-3">
                              <label className="form-label">Category *</label>
                              <select
                                className="form-control"
                                value={blogForm.category}
                                onChange={(e) => setBlogForm({...blogForm, category: e.target.value})}
                                required
                              >
                                <option value="News">News</option>
                                <option value="Events">Events</option>
                                <option value="Academic">Academic</option>
                                <option value="Sports">Sports</option>
                                <option value="Arts">Arts & Culture</option>
                              </select>
                            </div>
                          </div>
                          <div className="mb-3">
                            <label className="form-label">Content *</label>
                            <textarea
                              className="form-control"
                              value={blogForm.content}
                              onChange={(e) => setBlogForm({...blogForm, content: e.target.value})}
                              placeholder="Enter post content"
                              rows="5"
                              required
                            />
                          </div>
                          <div className="row">
                            <div className="col-md-6 mb-3">
                              <label className="form-label">Author *</label>
                              <input
                                type="text"
                                className="form-control"
                                value={blogForm.author}
                                onChange={(e) => setBlogForm({...blogForm, author: e.target.value})}
                                placeholder="Enter author name"
                                required
                              />
                            </div>
                            <div className="col-md-6 mb-3">
                              <label className="form-label">Featured Image URL</label>
                              <input
                                type="text"
                                className="form-control"
                                value={blogForm.image}
                                onChange={(e) => setBlogForm({...blogForm, image: e.target.value})}
                                placeholder="Enter image URL (optional)"
                              />
                            </div>
                          </div>
                          <button type="submit" className="btn" style={{ backgroundColor: '#0c67e5', color: '#fff' }}>
                            Publish Post
                          </button>
                        </form>
                      </div>
                    </div>
                  )}

                  <div className="table-responsive">
                    <table className="table table-hover">
                      <thead style={{ backgroundColor: '#f8f9fa' }}>
                        <tr>
                          <th>Title</th>
                          <th>Category</th>
                          <th>Author</th>
                          <th>Date</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {blogPosts.map((post) => (
                          <tr key={post.id}>
                            <td>{post.title}</td>
                            <td>
                              <span className="badge" style={{ backgroundColor: '#6ebca8', color: '#fff' }}>
                                {post.category}
                              </span>
                            </td>
                            <td>{post.author}</td>
                            <td>{post.date}</td>
                            <td>
                              <button
                                onClick={() => deleteBlogPost(post.id)}
                                className="btn btn-sm btn-danger"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              {/* News Management */}
              {activeSection === 'news' && (
                <>
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3>News & Announcements</h3>
                    <button
                      onClick={() => setShowForm(!showForm)}
                      className="btn"
                      style={{ backgroundColor: '#6ebca8', color: '#fff' }}
                    >
                      {showForm ? 'Cancel' : '+ Add Announcement'}
                    </button>
                  </div>

                  {showForm && (
                    <div className="card mb-4" style={{ border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                      <div className="card-body">
                        <h5>Add New Announcement</h5>
                        <form onSubmit={handleNewsSubmit}>
                          <div className="row">
                            <div className="col-md-8 mb-3">
                              <label className="form-label">Title *</label>
                              <input
                                type="text"
                                className="form-control"
                                value={newsForm.title}
                                onChange={(e) => setNewsForm({...newsForm, title: e.target.value})}
                                placeholder="Enter announcement title"
                                required
                              />
                            </div>
                            <div className="col-md-4 mb-3">
                              <label className="form-label">Priority *</label>
                              <select
                                className="form-control"
                                value={newsForm.priority}
                                onChange={(e) => setNewsForm({...newsForm, priority: e.target.value})}
                                required
                              >
                                <option value="high">High (Important)</option>
                                <option value="medium">Medium (Notice)</option>
                                <option value="low">Low (Info)</option>
                              </select>
                            </div>
                          </div>
                          <div className="mb-3">
                            <label className="form-label">Content *</label>
                            <textarea
                              className="form-control"
                              value={newsForm.content}
                              onChange={(e) => setNewsForm({...newsForm, content: e.target.value})}
                              placeholder="Enter announcement content"
                              rows="4"
                              required
                            />
                          </div>
                          <button type="submit" className="btn" style={{ backgroundColor: '#0c67e5', color: '#fff' }}>
                            Post Announcement
                          </button>
                        </form>
                      </div>
                    </div>
                  )}

                  <div className="row">
                    {newsItems.map((news) => (
                      <div key={news.id} className="col-md-6 mb-4">
                        <div className="card" style={{ 
                          border: 'none', 
                          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                          borderLeft: `4px solid ${news.priority === 'high' ? '#dc3545' : news.priority === 'medium' ? '#ffc107' : '#17a2b8'}`
                        }}>
                          <div className="card-body">
                            <div className="d-flex justify-content-between align-items-start">
                              <div>
                                <span className={`badge ${news.priority === 'high' ? 'bg-danger' : news.priority === 'medium' ? 'bg-warning text-dark' : 'bg-info'}`}>
                                  {news.priority === 'high' ? 'Important' : news.priority === 'medium' ? 'Notice' : 'Info'}
                                </span>
                                <h5 className="card-title mt-2">{news.title}</h5>
                                <p className="card-text">{news.content}</p>
                                <small className="text-muted">{news.date}</small>
                              </div>
                              <button
                                onClick={() => deleteNewsItem(news.id)}
                                className="btn btn-sm btn-outline-danger"
                              >
                                ×
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AdminDashboard;
