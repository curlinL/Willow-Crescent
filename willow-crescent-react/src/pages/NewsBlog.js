import React, { useState } from 'react';
import { useData } from '../context/DataContext';

function NewsBlog() {
  const { blogPosts, newsItems } = useData();
  const [activeTab, setActiveTab] = useState('news');
  const [selectedPost, setSelectedPost] = useState(null);

  const getPriorityBadge = (priority) => {
    const colors = {
      high: '#dc3545',
      medium: '#ffc107',
      low: '#17a2b8'
    };
    const labels = {
      high: 'Important',
      medium: 'Notice',
      low: 'Info'
    };
    return (
      <span style={{
        backgroundColor: colors[priority],
        color: priority === 'medium' ? '#000' : '#fff',
        padding: '4px 10px',
        borderRadius: '15px',
        fontSize: '12px',
        fontWeight: '600'
      }}>
        {labels[priority]}
      </span>
    );
  };

  return (
    <>
      <div className="top_container sub_page">
      </div>

      <section style={{ padding: '50px 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '20px', fontWeight: '600' }}>News & Blog</h2>
          <p style={{ textAlign: 'center', marginBottom: '40px', color: '#666' }}>
            Stay updated with the latest happenings at Willow Crescent Secondary School
          </p>

          {/* Tab Navigation */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            marginBottom: '40px',
            gap: '10px'
          }}>
            <button
              onClick={() => setActiveTab('news')}
              style={{
                padding: '12px 30px',
                border: 'none',
                borderRadius: '25px',
                backgroundColor: activeTab === 'news' ? '#0c67e5' : '#e0e0e0',
                color: activeTab === 'news' ? '#fff' : '#333',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'all 0.3s'
              }}
            >
              📢 News & Announcements
            </button>
            <button
              onClick={() => setActiveTab('blog')}
              style={{
                padding: '12px 30px',
                border: 'none',
                borderRadius: '25px',
                backgroundColor: activeTab === 'blog' ? '#6ebca8' : '#e0e0e0',
                color: activeTab === 'blog' ? '#fff' : '#333',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'all 0.3s'
              }}
            >
              📝 Blog Posts
            </button>
          </div>

          {/* News Tab */}
          {activeTab === 'news' && (
            <div className="row">
              {newsItems.length === 0 ? (
                <div className="col-12 text-center">
                  <p className="text-muted">No news items available.</p>
                </div>
              ) : (
                newsItems.map((news) => (
                  <div key={news.id} className="col-md-6 mb-4">
                    <div className="card h-100" style={{ 
                      border: 'none', 
                      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                      borderLeft: `4px solid ${news.priority === 'high' ? '#dc3545' : news.priority === 'medium' ? '#ffc107' : '#17a2b8'}`
                    }}>
                      <div className="card-body">
                        <div style={{ marginBottom: '10px' }}>
                          {getPriorityBadge(news.priority)}
                          <span className="text-muted ms-2" style={{ fontSize: '12px' }}>
                            {new Date(news.date).toLocaleDateString('en-US', { 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </span>
                        </div>
                        <h5 className="card-title">{news.title}</h5>
                        <p className="card-text">{news.content}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Blog Tab */}
          {activeTab === 'blog' && (
            <div className="row">
              {blogPosts.length === 0 ? (
                <div className="col-12 text-center">
                  <p className="text-muted">No blog posts available.</p>
                </div>
              ) : (
                blogPosts.map((post) => (
                  <div key={post.id} className="col-md-4 mb-4">
                    <div 
                      className="card h-100" 
                      style={{ 
                        border: 'none', 
                        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                        cursor: 'pointer',
                        transition: 'transform 0.3s'
                      }}
                      onClick={() => setSelectedPost(post)}
                      onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                      onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                      {post.image && (
                        <img 
                          src={post.image} 
                          alt={post.title}
                          style={{
                            width: '100%',
                            height: '200px',
                            objectFit: 'cover'
                          }}
                        />
                      )}
                      <div className="card-body">
                        <span style={{
                          backgroundColor: '#6ebca8',
                          color: '#fff',
                          padding: '4px 10px',
                          borderRadius: '15px',
                          fontSize: '11px'
                        }}>
                          {post.category}
                        </span>
                        <h5 className="card-title mt-2">{post.title}</h5>
                        <p className="card-text text-muted small">
                          {post.content.substring(0, 100)}...
                        </p>
                        <div className="d-flex justify-content-between align-items-center">
                          <small className="text-muted">{post.author}</small>
                          <small className="text-muted">{post.date}</small>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </section>

      {/* Blog Post Modal */}
      {selectedPost && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.7)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setSelectedPost(null)}
        >
          <div 
            className="card"
            style={{ 
              maxWidth: '800px', 
              maxHeight: '90vh',
              overflow: 'auto',
              margin: '0 auto'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {selectedPost.image && (
              <img 
                src={selectedPost.image} 
                alt={selectedPost.title}
                style={{
                  width: '100%',
                  height: '300px',
                  objectFit: 'cover'
                }}
              />
            )}
            <div className="card-body">
              <button
                onClick={() => setSelectedPost(null)}
                style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  background: 'rgba(0,0,0,0.5)',
                  border: 'none',
                  color: '#fff',
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  cursor: 'pointer'
                }}
              >
                ×
              </button>
              <span style={{
                backgroundColor: '#6ebca8',
                color: '#fff',
                padding: '4px 10px',
                borderRadius: '15px',
                fontSize: '12px'
              }}>
                {selectedPost.category}
              </span>
              <h3 className="mt-3">{selectedPost.title}</h3>
              <div className="text-muted mb-3">
                <span>{selectedPost.author}</span> • <span>{selectedPost.date}</span>
              </div>
              <p style={{ whiteSpace: 'pre-line' }}>{selectedPost.content}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default NewsBlog;
