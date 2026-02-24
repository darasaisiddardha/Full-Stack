# Course Scheduling Platform

A full-stack web application for student course selection and scheduling with admin management features.

## Features

### Student Features
- **Browse Courses**: View all available courses with details
- **Select Courses**: Add courses to your selection
- **Conflict Detection**: Automatic detection of schedule conflicts
- **Schedule Building**: Visual schedule builder with time slots
- **Course Registration**: Register for selected courses
- **Conflict Checker**: Check for time conflicts before registration

### Admin Features
- **Course Management**: Add, edit, and delete courses
- **Registration Management**: Approve or reject student registrations
- **Conflict Resolution**: Detect and resolve schedule conflicts
- **Statistics**: View registration statistics and analytics

## Project Structure

```
src/
├── components/
│   ├── Navigation.js              # Navigation bar
│   ├── CourseManagement.js        # Admin course management
│   ├── CourseSelection.js         # Student course selection
│   ├── ScheduleBuilder.js         # Visual schedule builder
│   ├── RegistrationManagement.js  # Admin registration handling
│   ├── ConflictResolver.js        # Admin conflict resolution
│   └── ScheduleConflictChecker.js # Student conflict checking
├── pages/
│   ├── Login.js                   # Login page
│   ├── AdminDashboard.js          # Admin dashboard
│   └── StudentDashboard.js        # Student dashboard
├── styles/
│   ├── Login.css                  # Login styles
│   ├── Navigation.css             # Navigation styles
│   ├── Dashboard.css              # Dashboard styles
│   └── Components.css             # Component styles
├── utils/
│   └── api.js                     # API utilities (placeholder)
├── App.js                         # Main App component
├── App.css                        # Global styles
└── index.js                       # Entry point
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd "Full Stack"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

## Usage

### Demo Login
- **Student Demo**: Click "Demo Student" button
- **Admin Demo**: Click "Demo Admin" button

Or login with any email and password combination (demo mode accepts any input)

### Student Workflow
1. Login as a student
2. Go to "Available Courses" tab
3. Search or filter courses
4. Add courses to your schedule
5. Check the "My Schedule" tab to view your schedule
6. Use "Conflict Checker" to identify any scheduling conflicts
7. Click "Register" to register for selected courses

### Admin Workflow
1. Login as an admin
2. Use "Course Management" to add/edit/delete courses
3. Use "Registrations" to approve or reject student registrations
4. Use "Conflicts" to detect and resolve scheduling conflicts

## Schedule Conflict Detection

The system automatically detects conflicts when:
- Two courses are scheduled on the same days of the week
- The course times overlap

Example:
- CS101: MWF 9:00 AM - 10:00 AM
- MATH101: MWF 11:00 AM - 12:00 PM ✓ (No conflict)
- CS201: MW 9:30 AM - 11:00 AM × (Conflict with CS101)

## Technology Stack

- **Frontend**: React.js 18.2.0
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: CSS3
- **Backend**: Node.js/Express (ready for integration)
- **State Management**: React Hooks (useState, useEffect)

## Available Scripts

```bash
# Start development server
npm start

# Build for production
npm build

# Run tests
npm test

# Start backend server (when configured)
npm run server

# Run both frontend and backend
npm run dev
```

## Future Enhancements

- Backend API integration with Node.js/Express
- Database integration (MongoDB/PostgreSQL)
- User authentication with JWT
- Email notifications
- Waitlist management
- Grade tracking
- Transcript generation
- Advanced reporting

## License

MIT License - feel free to use this project for educational purposes.
