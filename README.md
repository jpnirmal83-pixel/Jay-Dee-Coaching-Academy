# Jay Dee Coaching Centre - Exam Preparation Portal

A comprehensive React-based web application for managing exams, coaching centers, mock tests, preparation materials, and current affairs for exam preparation.

## Features

- **Exams Management**: View and manage government, public, and private exams with full CRUD operations
- **Coaching Centers**: Browse and manage coaching centers with ratings and course information
- **Mock Tests**: Access sample mock tests for various exams with difficulty levels
- **Preparation Materials**: Download study materials including PDFs, videos, and documents
- **Current Affairs**: Stay updated with exam-relevant current affairs articles
- **Modern UI**: Beautiful, responsive design with smooth animations
- **Local Storage**: All data is persisted in browser's local storage

## Tech Stack

- **React 18** - UI library
- **React Router** - Navigation and routing
- **Vite** - Build tool and dev server
- **Lucide React** - Icon library
- **CSS3** - Styling with CSS variables

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx      # Navigation bar
│   ├── Modal.jsx       # Modal dialog component
│   ├── Button.jsx      # Button component
│   └── Card.jsx        # Card component
├── context/            # React context for state management
│   └── DataContext.jsx # Global state management
├── pages/              # Page components
│   ├── Home.jsx        # Home/dashboard page
│   ├── Exams.jsx       # Exams management page
│   ├── CoachingCenters.jsx
│   ├── MockTests.jsx
│   ├── PreparationMaterials.jsx
│   └── CurrentAffairs.jsx
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## Usage

### Adding Exams

1. Navigate to the "Exams" page
2. Click "Add Exam" button
3. Fill in the exam details (name, type, description, eligibility, dates)
4. Click "Add Exam" to save

### Managing Coaching Centers

1. Go to "Coaching Centers" page
2. Add new centers with contact information and courses
3. Edit or delete existing centers as needed

### Creating Mock Tests

1. Visit "Mock Tests" page
2. Click "Add Mock Test"
3. Select an exam and fill in test details
4. Set difficulty level and number of questions

### Adding Study Materials

1. Navigate to "Preparation Materials"
2. Add materials with links to PDFs, videos, or documents
3. Categorize by exam and subject

### Current Affairs

1. Go to "Current Affairs" page
2. Add articles with categories and relevance to specific exams
3. Keep track of important news and updates

## Data Persistence

All data is stored in the browser's local storage. This means:
- Data persists across browser sessions
- Data is specific to each browser/device
- To reset data, clear browser's local storage

## Features Overview

### CRUD Operations
All sections support full CRUD (Create, Read, Update, Delete) operations:
- **Create**: Add new items via modal forms
- **Read**: View all items in a grid layout
- **Update**: Edit existing items
- **Delete**: Remove items with confirmation

### Search and Filter
- Search functionality across all pages
- Filter exams by type (government, public, private)
- Real-time search results

### Responsive Design
- Mobile-friendly layout
- Adaptive grid system
- Touch-friendly interactions

## Customization

### Colors
Edit CSS variables in `src/index.css`:
```css
:root {
  --primary: #6366f1;
  --secondary: #8b5cf6;
  /* ... more variables */
}
```

### Adding New Features
1. Add new state in `DataContext.jsx`
2. Create new page component in `pages/`
3. Add route in `App.jsx`
4. Update navigation in `Navbar.jsx`

## License

This project is open source and available for educational purposes.

## Support

For issues or questions, please check the code comments or create an issue in the repository.










