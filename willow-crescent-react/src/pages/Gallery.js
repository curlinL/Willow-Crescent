import React, { useState } from 'react';
import { useData } from '../context/DataContext';

function Gallery() {
  const { galleryImages } = useData();
  const [selectedImage, setSelectedImage] = useState(null);

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <>
      <div className="top_container sub_page">
      </div>

      <section style={{ padding: '50px 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '20px', fontWeight: '600' }}>Photo Gallery</h2>
          <p style={{ textAlign: 'center', marginBottom: '40px', color: '#666' }}>
            Explore moments and memories from Willow Crescent Secondary School
          </p>

          {galleryImages.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '50px', color: '#666' }}>
              <p>No images in the gallery yet. Check back soon!</p>
            </div>
          ) : (
            <div className="row">
              {galleryImages.map((image) => (
                <div key={image.id} className="col-md-4 col-sm-6 mb-4">
                  <div 
                    className="gallery-item"
                    onClick={() => openModal(image)}
                    style={{
                      cursor: 'pointer',
                      position: 'relative',
                      overflow: 'hidden',
                      borderRadius: '10px',
                      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                      transition: 'transform 0.3s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    <img 
                      src={image.url} 
                      alt={image.title}
                      style={{
                        width: '100%',
                        height: '250px',
                        objectFit: 'cover'
                      }}
                    />
                    <div style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: '15px',
                      background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
                      color: '#fff'
                    }}>
                      <h6 style={{ margin: 0 }}>{image.title}</h6>
                      <small>{image.description}</small>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Modal for viewing image */}
      {selectedImage && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.9)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={closeModal}
        >
          <div 
            style={{ 
              maxWidth: '90%', 
              maxHeight: '90%',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              style={{
                position: 'absolute',
                top: '-40px',
                right: '0',
                background: 'none',
                border: 'none',
                color: '#fff',
                fontSize: '30px',
                cursor: 'pointer'
              }}
            >
              ×
            </button>
            <img 
              src={selectedImage.url} 
              alt={selectedImage.title}
              style={{
                maxWidth: '100%',
                maxHeight: '80vh',
                borderRadius: '10px'
              }}
            />
            <div style={{ 
              textAlign: 'center', 
              color: '#fff', 
              marginTop: '15px' 
            }}>
              <h4>{selectedImage.title}</h4>
              <p>{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Gallery;
