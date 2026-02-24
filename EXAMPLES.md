// Example Usage & Code Snippets

// ==================== LOGIN ====================
// Demo login automatically creates a user session

// Student Demo User
{
  id: 1234567,
  email: 'demo_student@university.edu',
  role: 'student',
  name: 'Demo Student'
}

// Admin Demo User
{
  id: 7654321,
  email: 'demo_admin@university.edu',
  role: 'admin',
  name: 'Demo Admin'
}

// ==================== SAMPLE COURSES ====================

// Sample Course 1
{
  id: 1,
  code: 'CS101',
  name: 'Introduction to Computer Science',
  instructor: 'Dr. Smith',
  schedule: 'MWF 9:00 AM - 10:00 AM',
  room: 'Room 101',
  capacity: 30,
  enrolled: 28,
  credits: 3,
  time: {
    day: ['M', 'W', 'F'],
    start: '09:00',
    end: '10:00'
  }
}

// Sample Course 2
{
  id: 2,
  code: 'CS201',
  name: 'Data Structures',
  instructor: 'Dr. Johnson',
  schedule: 'TTh 10:00 AM - 11:30 AM',
  room: 'Room 202',
  capacity: 25,
  enrolled: 25,
  credits: 4,
  time: {
    day: ['T', 'Th'],
    start: '10:00',
    end: '11:30'
  }
}

// Sample Course 3
{
  id: 3,
  code: 'MATH101',
  name: 'Calculus I',
  instructor: 'Prof. Brown',
  schedule: 'MWF 11:00 AM - 12:00 PM',
  room: 'Room 301',
  capacity: 40,
  enrolled: 35,
  credits: 4,
  time: {
    day: ['M', 'W', 'F'],
    start: '11:00',
    end: '12:00'
  }
}

// ==================== STUDENT WORKFLOW ====================

// 1. Login
// Click "Demo Student" button

// 2. Select Courses
// Navigate to "Available Courses"
// Search: "CS101"
// Click "Add" button

// 3. Check Schedule
// Click "My Schedule" tab
// View visual schedule grid
// See courses in time slots

// 4. Detect Conflicts
// Click "Conflict Checker" tab
// If no conflicts: "✓ No conflicts detected!"
// If conflicts exist: See detailed conflict information

// 5. Register
// Click "Register for X Courses" button
// See confirmation message

// ==================== ADMIN WORKFLOW ====================

// 1. Login
// Click "Demo Admin" button

// 2. Manage Courses
// Click "📚 Course Management" tab
// Click "+ Add New Course" button
// Fill in course details:
//   - Code: "BIO101"
//   - Name: "Biology I"
//   - Instructor: "Dr. Wilson"
//   - Schedule: "TTh 1:00 PM - 2:30 PM"
//   - Room: "Lab 105"
//   - Capacity: "20"
//   - Credits: "4"
// Click "Add Course"

// 3. Manage Registrations
// Click "📝 Registrations" tab
// Filter by status: "Pending"
// Click "Approve" to accept registration
// Click "Reject" to deny registration
// See statistics update

// 4. Resolve Conflicts
// Click "⚠️ Conflicts" tab
// View all detected conflicts
// See student name and conflicting courses
// Click "Mark as Resolved"

// ==================== CONFLICT DETECTION EXAMPLES ====================

// EXAMPLE 1: No Conflict (Adjacent Classes)
CS101: MWF 9:00 AM - 10:00 AM
MATH101: MWF 10:00 AM - 11:00 AM
// Result: ✅ No Conflict - Classes end/start exactly at boundary

// EXAMPLE 2: Conflict (Overlapping Times, Same Days)
CS101: MWF 9:00 AM - 10:00 AM
PHYS101: MW 9:30 AM - 11:00 AM
// Result: ❌ Conflict - Both on M and W, 9:30-10:00 overlap

// EXAMPLE 3: No Conflict (Different Days)
CS101: MWF 9:00 AM - 10:00 AM
ENG101: TTh 9:00 AM - 10:00 AM
// Result: ✅ No Conflict - Different days entirely

// EXAMPLE 4: Conflict (Same Day, Same Time)
CS201: TTh 10:00 AM - 11:30 AM
MATH201: TTh 10:30 AM - 12:00 PM
// Result: ❌ Conflict - Both on T and Th, 10:30-11:30 overlap

// ==================== API INTEGRATION ====================

// Using the API utilities in src/utils/api.js

import { courseAPI, registrationAPI, conflictAPI } from './utils/api';

// Get all courses
courseAPI.getAll()
  .then(response => console.log(response.data))
  .catch(error => console.log(error));

// Create a new course (Admin)
courseAPI.create({
  code: 'BIO101',
  name: 'Biology I',
  instructor: 'Dr. Wilson',
  schedule: 'TTh 1:00 PM - 2:30 PM',
  room: 'Lab 105',
  capacity: 20,
  credits: 4
})
  .then(response => console.log(response.data))
  .catch(error => console.log(error));

// Get student registrations
registrationAPI.getByStudent('STU001')
  .then(response => console.log(response.data))
  .catch(error => console.log(error));

// Create registration
registrationAPI.create({
  studentId: 'STU001',
  courseId: 1,
  studentName: 'John Doe',
  courseName: 'CS101'
})
  .then(response => console.log(response.data))
  .catch(error => console.log(error));

// Approve registration
registrationAPI.approve(1)
  .then(response => console.log(response.data))
  .catch(error => console.log(error));

// Get all conflicts
conflictAPI.getAll()
  .then(response => console.log(response.data))
  .catch(error => console.log(error));

// ==================== CUSTOMIZATION TIPS ====================

// 1. Change Color Scheme
// Edit src/styles/*.css files
// Search for color hex values like #667eea

// 2. Add New Courses
// In StudentDashboard.js, modify the sampleCourses array
// Or connect to backend database

// 3. Modify Conflict Rules
// Edit checkConflicts() function in StudentDashboard.js
// Or in server.js checkConflicts() function

// 4. Add New Fields to Courses
// Update Course Object schema
// Add fields to form in CourseManagement.js
// Update database/API accordingly

// 5. Change Sidebar/Tab Navigation
// Edit tab styling in src/styles/Dashboard.css
// Modify tab buttons in page components

// ==================== TROUBLESHOOTING ====================

// Issue 1: Styles not loading
// Solution: Check CSS file paths in component imports
// Make sure files are in src/styles/

// Issue 2: Conflict detection not working
// Solution: Check time format (should be HH:MM in 24h format)
// Verify day abbreviations are correct (M, T, W, Th, F)

// Issue 3: Backend not responding
// Solution: Ensure server.js is running (npm run server)
// Check PORT in .env file
// Verify REACT_APP_API_URL matches backend URL

// Issue 4: State not updating
// Solution: Use React DevTools to debug
// Check console for errors
// Ensure setState is called correctly

// ==================== PERFORMANCE OPTIMIZATION ====================

// 1. Lazy Load Routes
import { lazy, Suspense } from 'react';
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));

// 2. Memoize Components
import { memo } from 'react';
const CourseCard = memo(({ course }) => {
  return <div>{course.name}</div>;
});

// 3. Pagination for Large Lists
// Add page number parameter to API calls
// Load courses 10 at a time

// 4. Debounce Search
// Add search delay to prevent excessive API calls
const [search, setSearch] = useState('');
// Use useCallback to debounce

// ==================== DEPLOYMENT CHECKLIST ====================

// Pre-deployment steps:
// [ ] Test all features with demo accounts
// [ ] Check responsive design on mobile
// [ ] Verify all links work
// [ ] Test backend API endpoints
// [ ] Check browser console for errors
// [ ] Test conflict detection edge cases
// [ ] Verify performance (no excessive re-renders)
// [ ] Test on different browsers
// [ ] Update environment variables
// [ ] Set production API URL
// [ ] Enable HTTPS
// [ ] Set up database
// [ ] Configure authentication
// [ ] Set up email notifications
// [ ] Create admin user account
// [ ] Deploy frontend to Vercel/Netlify
// [ ] Deploy backend to Heroku/AWS
// [ ] Set up monitoring/logging
// [ ] Create backup strategy

// ==================== SAMPLE TEST DATA ====================

// Student Registration Request
{
  studentId: 'STU001',
  courseId: 1,
  studentName: 'John Doe',
  courseName: 'CS101'
}

// Course Update Request
{
  code: 'CS101',
  name: 'Intro to Computer Science',
  instructor: 'Dr. Smith (Updated)',
  schedule: 'MWF 9:00 AM - 10:00 AM',
  room: 'Room 101',
  capacity: 35,
  credits: 3
}

// Registration Approval Request
PUT /api/registrations/1/approve

// Registration Rejection Request
PUT /api/registrations/1/reject

// ==================== USEFUL KEYBOARD SHORTCUTS ====================

// Browser Developer Tools
// F12 - Open Developer Tools
// Ctrl+Shift+C - Inspect Element
// Ctrl+Shift+J - Open Console
// Ctrl+Shift+K - Open Debugger

// VS Code
// Ctrl+` - Toggle Terminal
// Ctrl+Shift+P - Command Palette
// Ctrl+F - Find in File
// Ctrl+H - Find and Replace

// React DevTools (Browser Extension)
// Inspect React component tree
// Modify state/props directly
// Profile component performance

// ==================== RESOURCES ====================

// React Documentation: https://react.dev
// React Router: https://reactrouter.com
// Express.js: https://expressjs.com
// Axios: https://axios-http.com
// CSS Tricks: https://css-tricks.com
// MDN Web Docs: https://developer.mozilla.org

// ==================== COMMON ERRORS & SOLUTIONS ====================

// Error: "Cannot read property 'map' of undefined"
// Solution: Add null/undefined check before mapping
// if (!array) return null;
// return array.map(...);

// Error: "Module not found"
// Solution: Check import path spelling
// Ensure file exists in correct location
// npm install missing dependencies

// Error: "CORS error"
// Solution: Check CORS middleware in server.js
// Verify API URL in .env
// Ensure server is running

// Error: "Uncaught SyntaxError"
// Solution: Check for missing semicolons/parentheses
// Verify JS syntax is correct
// Use ESLint to catch errors early

// ==================== FUTURE ENHANCEMENT IDEAS ====================

// 1. Mobile App (React Native)
// 2. Advanced Analytics Dashboard
// 3. AI-powered course recommendations
// 4. Virtual classroom integration
// 5. Grade tracking and transcripts
// 6. Student advisor messaging
// 7. Course prerequisites checking
// 8. Degree progress tracking
// 9. Textbook rental integration
// 10. Campus map with building locations
