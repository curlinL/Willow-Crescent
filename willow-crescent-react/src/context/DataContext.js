import React, { createContext, useState, useEffect, useContext } from 'react';

const DataContext = createContext();

const initialGalleryImages = [
  { id: 1, url: '/wcss.jpg', title: 'School Building', description: 'Main campus building' },
  { id: 2, url: '/wcss1.jpg', title: 'Campus View', description: 'Beautiful campus scenery' },
  { id: 3, url: '/IMG_0146.jpg', title: 'School Activities', description: 'Students engaging in activities' },
  { id: 4, url: '/IMG_1965.jpg', title: 'School Event', description: 'Annual school event' },
  { id: 5, url: '/IMG_1984.jpg', title: 'Classroom', description: 'Modern learning environment' },
  { id: 6, url: '/students.jpg', title: 'Our Students', description: 'Students at Willow Crescent' },
];

const initialBlogPosts = [
  {
    id: 1,
    title: 'Welcome to the New Academic Year 2024',
    content: 'We are excited to welcome all students back for another year of learning and growth at Willow Crescent Secondary School. This year brings new opportunities, enhanced programs, and continued commitment to excellence in education.',
    author: 'Principal\'s Office',
    date: '2024-01-15',
    category: 'News',
    image: '/students.jpg'
  },
  {
    id: 2,
    title: 'Science Fair Winners Announced',
    content: 'Congratulations to all participants in our annual Science Fair! This year saw outstanding projects in environmental science, technology, and biology. Special recognition goes to our top three winners who will represent our school at the regional competition.',
    author: 'Science Department',
    date: '2024-02-20',
    category: 'Events',
    image: '/IMG_1965.jpg'
  },
  {
    id: 3,
    title: 'Sports Day Celebration',
    content: 'Our annual Sports Day was a tremendous success! Students showcased their athletic abilities in various track and field events. The spirit of sportsmanship and teamwork was evident throughout the day.',
    author: 'Sports Department',
    date: '2024-03-10',
    category: 'Events',
    image: '/IMG_1984.jpg'
  }
];

const initialNewsItems = [
  {
    id: 1,
    title: 'Admissions Open for 2025 Academic Year',
    content: 'Applications are now being accepted for the upcoming academic year. Visit our admissions page for more information.',
    date: '2024-11-01',
    priority: 'high'
  },
  {
    id: 2,
    title: 'Parent-Teacher Meeting Scheduled',
    content: 'The next parent-teacher meeting will be held on December 15th, 2024. All parents are encouraged to attend.',
    date: '2024-11-15',
    priority: 'medium'
  },
  {
    id: 3,
    title: 'Holiday Break Notice',
    content: 'School will be closed for winter break from December 23rd to January 6th.',
    date: '2024-11-20',
    priority: 'low'
  }
];

export function DataProvider({ children }) {
  const [galleryImages, setGalleryImages] = useState(() => {
    const saved = localStorage.getItem('galleryImages');
    return saved ? JSON.parse(saved) : initialGalleryImages;
  });

  const [blogPosts, setBlogPosts] = useState(() => {
    const saved = localStorage.getItem('blogPosts');
    return saved ? JSON.parse(saved) : initialBlogPosts;
  });

  const [newsItems, setNewsItems] = useState(() => {
    const saved = localStorage.getItem('newsItems');
    return saved ? JSON.parse(saved) : initialNewsItems;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('adminAuth') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('galleryImages', JSON.stringify(galleryImages));
  }, [galleryImages]);

  useEffect(() => {
    localStorage.setItem('blogPosts', JSON.stringify(blogPosts));
  }, [blogPosts]);

  useEffect(() => {
    localStorage.setItem('newsItems', JSON.stringify(newsItems));
  }, [newsItems]);

  const addGalleryImage = (image) => {
    const newImage = { ...image, id: Date.now() };
    setGalleryImages([...galleryImages, newImage]);
  };

  const deleteGalleryImage = (id) => {
    setGalleryImages(galleryImages.filter(img => img.id !== id));
  };

  const addBlogPost = (post) => {
    const newPost = { ...post, id: Date.now(), date: new Date().toISOString().split('T')[0] };
    setBlogPosts([newPost, ...blogPosts]);
  };

  const updateBlogPost = (id, updatedPost) => {
    setBlogPosts(blogPosts.map(post => post.id === id ? { ...post, ...updatedPost } : post));
  };

  const deleteBlogPost = (id) => {
    setBlogPosts(blogPosts.filter(post => post.id !== id));
  };

  const addNewsItem = (item) => {
    const newItem = { ...item, id: Date.now(), date: new Date().toISOString().split('T')[0] };
    setNewsItems([newItem, ...newsItems]);
  };

  const updateNewsItem = (id, updatedItem) => {
    setNewsItems(newsItems.map(item => item.id === id ? { ...item, ...updatedItem } : item));
  };

  const deleteNewsItem = (id) => {
    setNewsItems(newsItems.filter(item => item.id !== id));
  };

  const login = (username, password) => {
    // Simple authentication - in production use proper authentication
    if (username === 'admin' && password === 'willow2024') {
      setIsAuthenticated(true);
      localStorage.setItem('adminAuth', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('adminAuth');
  };

  return (
    <DataContext.Provider value={{
      galleryImages,
      addGalleryImage,
      deleteGalleryImage,
      blogPosts,
      addBlogPost,
      updateBlogPost,
      deleteBlogPost,
      newsItems,
      addNewsItem,
      updateNewsItem,
      deleteNewsItem,
      isAuthenticated,
      login,
      logout
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
