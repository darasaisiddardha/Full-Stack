# Installation & Setup Guide

## Quick Start

### 1. Install Dependencies

Open a terminal in the project directory and run:

```bash
npm install
```

This will install all required packages including React, React Router, Axios, Express, and CORS.

### 2. Start the Application

#### Option A: Run Frontend Only (Demo Mode)
```bash
npm start
```
This starts the React development server on `http://localhost:3000`
The app works in demo mode without requiring a backend.

#### Option B: Run Frontend + Backend
```bash
npm run dev
```
This starts both the React frontend (port 3000) and Express backend (port 5000) simultaneously.

#### Option C: Run Backend Only
```bash
npm run server
```
This starts the Express backend on `http://localhost:5000`

### 3. Access the Application

Open your browser and navigate to: `http://localhost:3000`

## Quick Demo

### Test as Student:
1. Click "Demo Student" button on login page
2. Select courses from available list
3. Check schedule for conflicts
4. Register for courses

### Test as Admin:
1. Click "Demo Admin" button on login page
2. Manage courses (add/edit/delete)
3. Review student registrations
4. Resolve scheduling conflicts

## Project Features

### ✅ Student Features
- [x] Browse and search courses
- [x] View course details
- [x] Select courses for registration
- [x] Real-time conflict detection
- [x] Visual schedule builder
- [x] Course registration
- [x] Conflict checker tool

### ✅ Admin Features
- [x] Add new courses
- [x] Edit course information
- [x] Delete courses
- [x] Manage student registrations
- [x] Approve/reject registrations
- [x] Detect schedule conflicts
- [x] View registration statistics

## Project Structure

```
Full Stack/
├── src/
│   ├── components/             # React components
│   │   ├── Navigation.js
│   │   ├── CourseManagement.js
│   │   ├── CourseSelection.js
│   │   ├── ScheduleBuilder.js
│   │   ├── RegistrationManagement.js
│   │   ├── ConflictResolver.js
│   │   └── ScheduleConflictChecker.js
│   ├── pages/                  # Page components
│   │   ├── Login.js
│   │   ├── AdminDashboard.js
│   │   └── StudentDashboard.js
│   ├── styles/                 # CSS stylesheets
│   │   ├── Login.css
│   │   ├── Navigation.css
│   │   ├── Dashboard.css
│   │   └── Components.css
│   ├── utils/
│   │   └── api.js              # API utilities
│   ├── App.js                  # Main component
│   ├── App.css                 # Global styles
│   └── index.js                # Entry point
├── public/
│   └── index.html              # HTML template
├── server.js                   # Express backend
├── package.json                # Dependencies
├── .env                        # Environment variables
├── .gitignore                  # Git ignore rules
├── README.md                   # Project documentation
└── SETUP.md                    # This file

```

## Available Commands

```bash
# Start React development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Start Express backend
npm run server

# Run frontend and backend concurrently
npm run dev
```

## Technologies Used

- **React 18.2.0** - Frontend framework
- **React Router 6.8.0** - Client-side routing
- **Axios 1.3.0** - HTTP client
- **Express 4.18.2** - Backend framework
- **CORS 2.8.5** - Cross-origin resource sharing
- **CSS3** - Styling

## System Requirements

- Node.js 14.0.0 or higher
- npm 6.0.0 or higher
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Environment Variables

The `.env` file contains:
```
PORT=5000
REACT_APP_API_URL=http://localhost:5000/api
```

Modify these if you want to change the backend port or API URL.

## Backend API Endpoints

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course by ID
- `POST /api/courses` - Create new course
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course

### Registrations
- `GET /api/registrations` - Get all registrations
- `GET /api/registrations/student/:studentId` - Get student registrations
- `POST /api/registrations` - Create registration
- `PUT /api/registrations/:id/approve` - Approve registration
- `PUT /api/registrations/:id/reject` - Reject registration

### Conflicts
- `GET /api/conflicts` - Get all conflicts

### Health
- `GET /api/health` - Check server status

## Troubleshooting

### Port Already in Use
If port 3000 is already in use:
```bash
# On Windows
netstat -ano | findstr :3000

# On macOS/Linux
lsof -i :3000
```

Kill the process and restart the server.

### Dependencies Not Installing
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### React App Not Loading
- Clear browser cache
- Check browser console for errors
- Ensure port 3000 is accessible

## Next Steps

1. **Connect to Database**: Replace in-memory storage in `server.js` with MongoDB/PostgreSQL
2. **Add Authentication**: Implement JWT-based user authentication
3. **Email Notifications**: Add email alerts for registration confirmations
4. **Advanced Features**: Implement waitlists, grade tracking, transcripts
5. **Deployment**: Deploy to Heroku, Vercel, or AWS

## Support

For issues or questions:
1. Check the README.md file
2. Review component comments in source code
3. Check browser console for error messages
4. Verify backend is running (for full-stack mode)

Enjoy using the Course Scheduling Platform! 🎓
