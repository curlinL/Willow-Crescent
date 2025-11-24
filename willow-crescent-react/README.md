# Willow Crescent Secondary School - React Website

A modern React-based website for Willow Crescent Secondary School, featuring a comprehensive school information system with admin capabilities.

## Features

### Public Pages
- **Home**: Welcome section, school overview, admission info, testimonials, and latest news
- **About**: School mission, vision, values, leadership team, and facilities
- **Admission**: Application requirements, academic programs, and online application form
- **Why Us**: Reasons to choose the school, extracurricular activities, and achievements
- **Gallery**: Photo gallery of school events and facilities
- **News & Blog**: School news, announcements, and blog posts
- **Contact**: Contact form, location, and contact information

### Admin Dashboard
Access the admin panel at `/admin` to manage:
- **Gallery**: Add/remove photos from the school gallery
- **Blog Posts**: Create and manage blog articles
- **News & Announcements**: Post important updates with priority levels

**Demo Credentials:**
- Username: `admin`
- Password: `willow2024`

## School Information

- **Name**: Willow Crescent Secondary School
- **Founded**: 2010
- **Location**: Meadowbrook, Eastern Province, South Africa
- **Grades**: 8-12 (National Senior Certificate)
- **Student Population**: 1,200+
- **Teaching Staff**: 80+
- **Pass Rate**: 98%

## Tech Stack

- **React** 19.x - Frontend framework
- **React Router** 6.x - Client-side routing
- **Bootstrap** 5.3 - CSS framework
- **Context API** - State management
- **localStorage** - Data persistence

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Navigate to React app directory
cd willow-crescent-react

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

## Available Scripts

- `npm start` - Runs the app in development mode at [http://localhost:3000](http://localhost:3000)
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (irreversible)

## Project Structure

```
willow-crescent-react/
├── public/                 # Static files and images
│   ├── index.html
│   └── [images]
├── src/
│   ├── components/         # Reusable React components
│   │   ├── Header.js
│   │   └── Footer.js
│   ├── context/            # React Context for state management
│   │   └── DataContext.js
│   ├── data/               # Static data files
│   │   └── schoolInfo.js
│   ├── pages/              # Page components
│   │   ├── Home.js
│   │   ├── About.js
│   │   ├── Admission.js
│   │   ├── WhyUs.js
│   │   ├── Contact.js
│   │   ├── Gallery.js
│   │   ├── NewsBlog.js
│   │   ├── AdminLogin.js
│   │   └── AdminDashboard.js
│   ├── styles/             # CSS stylesheets
│   │   ├── style.css
│   │   └── responsive.css
│   ├── App.js              # Main application component
│   └── index.js            # Application entry point
└── package.json
```

## Data Management

The admin dashboard uses `localStorage` to persist:
- Gallery images
- Blog posts
- News items

Data is initialized with sample content on first load and persists across sessions.

## Customization

### School Information
Edit `src/data/schoolInfo.js` to update:
- School name and contact details
- Mission, vision, and values
- Staff information
- Facilities list
- Academic programs
- Social media links

### Styling
Modify `src/styles/style.css` for custom styling. The site uses:
- Custom CSS variables for colors
- Bootstrap grid system
- Responsive design breakpoints

## License

Copyright © 2024 Willow Crescent Secondary School. All Rights Reserved.

---

*Original HTML template converted to React with additional features.*
