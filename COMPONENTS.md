# React Components Documentation

## Project Components Overview

### 📍 Entry Points

#### index.js
- Main React entry point
- Renders App component into DOM root element

#### App.js
- Main application component
- Handles authentication state
- Sets up routing with React Router
- Manages user login/logout logic
- Persists user session in localStorage

---

## 🔑 Pages (Full Page Components)

### Login.js
**Purpose**: Authentication page
**Features**:
- Email/password input fields
- Role selection (Student/Admin)
- Demo account quick login buttons
- Error message display
- Loading state

**Props**:
```javascript
onLogin: (userData) => void
```

**State**:
```javascript
email: string
password: string
role: 'student' | 'admin'
error: string
loading: boolean
```

---

### AdminDashboard.js
**Purpose**: Admin control center
**Features**:
- Tab navigation (Courses, Registrations, Conflicts)
- Course management interface
- Registration review system
- Conflict detection and resolution
- Statistics overview

**Child Components**:
- CourseManagement
- RegistrationManagement
- ConflictResolver

**State**:
```javascript
activeTab: 'courses' | 'registrations' | 'conflicts'
courses: Array
registrations: Array
```

---

### StudentDashboard.js
**Purpose**: Student learning center
**Features**:
- Course browsing and selection
- Schedule visualization
- Conflict checking
- Course registration
- Credit tracking

**Child Components**:
- CourseSelection
- ScheduleBuilder
- ScheduleConflictChecker

**State**:
```javascript
activeTab: 'courses' | 'schedule' | 'checker'
availableCourses: Array
selectedCourses: Array
conflicts: Array
```

---

## 🧩 Components (Reusable UI Components)

### Navigation.js
**Purpose**: Top navigation bar
**Features**:
- Displays current user info
- Role-based branding
- Navigation buttons
- Logout functionality

**Props**:
```javascript
user: {
  id: number,
  email: string,
  role: 'student' | 'admin',
  name: string
}
onLogout: () => void
```

---

### CourseManagement.js
**Purpose**: Admin course CRUD operations
**Features**:
- List all courses in grid layout
- Add new course form
- Edit existing courses
- Delete courses
- Show enrollment status
- Search/filter functionality

**Props**:
```javascript
courses: Array<Course>
onAddCourse: (course) => void
onDeleteCourse: (courseId) => void
onUpdateCourse: (course) => void
```

**State**:
```javascript
showForm: boolean
editingId: number | null
formData: {
  code: string,
  name: string,
  instructor: string,
  schedule: string,
  room: string,
  capacity: number,
  credits: number
}
```

**Sub-components**:
- Course form
- Course cards grid
- Edit modal

---

### CourseSelection.js
**Purpose**: Student course browsing and selection
**Features**:
- Display all available courses
- Search by code or name
- Filter by credit hours
- Add/remove courses
- Show selected course count and credits
- Display conflict warnings

**Props**:
```javascript
courses: Array<Course>
selectedCourses: Array<Course>
onSelectCourse: (course) => boolean
onDeselectCourse: (courseId) => void
conflicts: Array<Conflict>
onRegister: () => void
```

**State**:
```javascript
searchTerm: string
filterCredits: string
```

**Sub-components**:
- Search input
- Filter dropdown
- Course list items
- Selected courses summary

---

### ScheduleBuilder.js
**Purpose**: Visual schedule representation
**Features**:
- Display weekly schedule grid (Mon-Fri)
- Show time slots (8 AM - 5 PM)
- Color-coded course blocks
- Display course details in each slot
- List detailed course information
- Remove course option

**Props**:
```javascript
selectedCourses: Array<Course>
onRemoveCourse: (courseId) => void
```

**State**: None (presentational)

**Sub-components**:
- Schedule table (thead, tbody, tr, td)
- Course detail list
- Course info cards

---

### RegistrationManagement.js
**Purpose**: Admin registration approval/rejection
**Features**:
- Table view of all registrations
- Filter by status (Registered, Pending, Rejected)
- Approve/reject buttons for pending registrations
- Registration statistics
- Student and course information

**Props**:
```javascript
registrations: Array<Registration>
courses: Array<Course>
onApprove: (registrationId) => void
onReject: (registrationId) => void
```

**State**:
```javascript
filterStatus: 'all' | 'Registered' | 'Pending' | 'Rejected'
```

**Sub-components**:
- Statistics cards
- Filter dropdown
- Registrations table
- Action buttons

---

### ConflictResolver.js
**Purpose**: Detect and display scheduling conflicts
**Features**:
- Detect all schedule conflicts
- Show conflicting student information
- Display conflicting courses
- Time overlap details
- Mark conflicts as resolved
- Conflict statistics

**Props**:
```javascript
courses: Array<Course>
registrations: Array<Registration>
```

**State**:
```javascript
conflicts: Array<ConflictDetail>
```

**Key Functions**:
- `detectConflicts()` - Analyze all registrations
- `hasTimeConflict()` - Check if two courses overlap
- `timeToMinutes()` - Convert time to minutes
- `resolveConflict()` - Remove conflict from list

**Sub-components**:
- Conflict cards
- Conflict details display
- Statistics panel

---

### ScheduleConflictChecker.js
**Purpose**: Student conflict detection tool
**Features**:
- Check selected courses for conflicts
- Show detailed conflict information
- Display overlap times and days
- Recommendations for resolution
- List of selected courses

**Props**:
```javascript
courses: Array<Course>
conflicts: Array<Conflict>
```

**State**: None (presentational)

**Key Functions**:
- `getConflictDetails()` - Analyze conflicts
- `timeToMinutes()` - Convert time format
- `minutesToTime()` - Convert minutes back to time

**Sub-components**:
- Conflict detail cards
- Course comparison view
- Conflict information panel
- Selected courses list

---

## 🎨 Styling System

### Global Styles (App.css)
- Reset styles (margin, padding, box-sizing)
- Default button styling
- Form element styling
- Card layouts
- Alert boxes
- Badge styles
- Table formatting

### Login.css
- Login container layout
- Login box styling
- Gradient backgrounds
- Form styling
- Demo buttons
- Alert styling

### Navigation.css
- Navbar positioning
- Brand styling
- Menu layout
- Button styling
- User info display

### Dashboard.css
- Dashboard layout
- Tab navigation
- Content area styling
- Statistics cards
- Empty state styling

### Components.css
- Component-specific styles
- Grid layouts
- Card styling
- Form styling
- Table styling
- Modal styling
- Badge variations

---

## 🔄 State Flow Diagram

```
App (Main State)
├── user (authentication)
├── loading (app initialization)
│
├── StudentDashboard
│   ├── activeTab
│   ├── availableCourses
│   ├── selectedCourses
│   └── conflicts
│
└── AdminDashboard
    ├── activeTab
    ├── courses
    └── registrations
```

---

## 🔗 Component Relationships

```
App
├── Navigation
├── Login (or)
├── AdminDashboard
│   ├── CourseManagement
│   ├── RegistrationManagement
│   └── ConflictResolver
└── StudentDashboard
    ├── CourseSelection
    ├── ScheduleBuilder
    └── ScheduleConflictChecker
```

---

## 📝 Component Data Structures

### Course Object
```javascript
{
  id: number,
  code: string,          // 'CS101'
  name: string,          // 'Intro to CS'
  instructor: string,    // 'Dr. Smith'
  schedule: string,      // 'MWF 9:00 AM - 10:00 AM'
  room: string,          // 'Room 101'
  capacity: number,      // 30
  enrolled: number,      // 28
  credits: number,       // 3
  time: {                // For conflict detection
    day: string[],       // ['M', 'W', 'F']
    start: string,       // '09:00'
    end: string          // '10:00'
  }
}
```

### Registration Object
```javascript
{
  id: number,
  studentId: string,
  courseId: number,
  studentName: string,
  courseName: string,
  status: 'Registered' | 'Pending' | 'Rejected',
  registeredDate: string  // 'YYYY-MM-DD'
}
```

### User Object
```javascript
{
  id: number,
  email: string,
  role: 'student' | 'admin',
  name: string
}
```

---

## 🎯 Component Functionality Matrix

| Component | Creates | Reads | Updates | Deletes |
|-----------|---------|-------|---------|---------|
| CourseManagement | ✅ | ✅ | ✅ | ✅ |
| CourseSelection | ❌ | ✅ | ✅ | ❌ |
| ScheduleBuilder | ❌ | ✅ | ❌ | ✅ |
| RegistrationManagement | ❌ | ✅ | ✅ | ❌ |
| ConflictResolver | ❌ | ✅ | ✅ | ❌ |
| ScheduleConflictChecker | ❌ | ✅ | ❌ | ❌ |

---

## 🚀 Performance Considerations

### Current Implementation
- Components use React.useState for local state
- useEffect for initialization
- No memoization (suitable for small-medium app size)

### Optimization Opportunities
1. Use React.memo() for expensive components
2. Implement useCallback() for event handlers
3. Add pagination for large course lists
4. Debounce search functionality
5. Lazy load dashboard tabs
6. Virtualize long lists

---

## 🧪 Testing Guide

### Manual Testing Checklist
- [ ] Login with both student and admin accounts
- [ ] Add course as admin
- [ ] Select courses as student
- [ ] Verify conflict detection works
- [ ] Test all filter/search features
- [ ] Verify schedule visualization
- [ ] Test registration approval/rejection
- [ ] Check responsive design
- [ ] Test on different browsers
- [ ] Verify error handling

---

## 📚 Component Dependencies

```
Navigation (standalone)
App (uses all)
├── Login
├── AdminDashboard
│   ├── CourseManagement (uses courseAPI)
│   ├── RegistrationManagement (uses registrationAPI)
│   └── ConflictResolver (analyzes relationships)
└── StudentDashboard
    ├── CourseSelection (uses courseAPI)
    ├── ScheduleBuilder (visualizes data)
    └── ScheduleConflictChecker (analyzes data)
```

---

## 🔌 API Integration Points

- **CourseManagement**: courseAPI.getAll, create, update, delete
- **CourseSelection**: courseAPI.getAll, registrationAPI.create
- **RegistrationManagement**: registrationAPI.getAll, approve, reject
- **ConflictResolver**: conflictAPI.getAll
- **ScheduleConflictChecker**: No API calls (client-side logic)

---

## 📖 Code Examples

### Adding a Course (Admin)
```javascript
const handleAddCourse = (newCourse) => {
  const courseWithId = {
    ...newCourse,
    id: Math.max(...courses.map(c => c.id), 0) + 1,
    enrolled: 0,
  };
  setCourses([...courses, courseWithId]);
};
```

### Selecting a Course (Student)
```javascript
const handleSelectCourse = (course) => {
  const newConflicts = checkConflicts(course, selectedCourses);
  if (newConflicts.length > 0) {
    setConflicts(newConflicts);
    return false;
  }
  if (!selectedCourses.find((c) => c.id === course.id)) {
    setSelectedCourses([...selectedCourses, course]);
    return true;
  }
  return false;
};
```

---

This documentation provides a complete reference for all React components in the Course Scheduling Platform.
