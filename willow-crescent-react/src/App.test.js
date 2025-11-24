import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Willow Crescent school name in header', () => {
  render(<App />);
  // Look for the brand name in the navbar
  const brandElement = screen.getByRole('link', { name: /Willow Crescent/i });
  expect(brandElement).toBeInTheDocument();
});

test('renders main navigation links', () => {
  render(<App />);
  // Check for navigation links - multiple instances exist (header & footer)
  const homeLinks = screen.getAllByRole('link', { name: /^Home$/i });
  const galleryLinks = screen.getAllByRole('link', { name: /^Gallery$/i });
  const newsLinks = screen.getAllByRole('link', { name: /News & Blog/i });
  
  expect(homeLinks.length).toBeGreaterThan(0);
  expect(galleryLinks.length).toBeGreaterThan(0);
  expect(newsLinks.length).toBeGreaterThan(0);
});

test('renders welcome message on home page', () => {
  render(<App />);
  const welcomeText = screen.getByRole('heading', { name: /Welcome to.*Willow Crescent/i });
  expect(welcomeText).toBeInTheDocument();
});
