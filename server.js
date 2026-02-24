const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data store (replace with database in production)
let courses = [];
let registrations = [];
let students = [];

// ==================== COURSES ====================

// Get all courses
app.get('/api/courses', (req, res) => {
  res.json(courses);
});

// Get single course
app.get('/api/courses/:id', (req, res) => {
  const course = courses.find(c => c.id === parseInt(req.params.id));
  if (!course) return res.status(404).json({ message: 'Course not found' });
  res.json(course);
});

// Create course (Admin)
app.post('/api/courses', (req, res) => {
  const { code, name, instructor, schedule, room, capacity, credits } = req.body;
  
  const newCourse = {
    id: courses.length > 0 ? Math.max(...courses.map(c => c.id)) + 1 : 1,
    code,
    name,
    instructor,
    schedule,
    room,
    capacity,
    credits,
    enrolled: 0,
    time: parseSchedule(schedule)
  };
  
  courses.push(newCourse);
  res.status(201).json(newCourse);
});

// Update course (Admin)
app.put('/api/courses/:id', (req, res) => {
  const course = courses.find(c => c.id === parseInt(req.params.id));
  if (!course) return res.status(404).json({ message: 'Course not found' });
  
  Object.assign(course, req.body);
  res.json(course);
});

// Delete course (Admin)
app.delete('/api/courses/:id', (req, res) => {
  const index = courses.findIndex(c => c.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Course not found' });
  
  courses.splice(index, 1);
  res.json({ message: 'Course deleted' });
});

// ==================== REGISTRATIONS ====================

// Get all registrations
app.get('/api/registrations', (req, res) => {
  res.json(registrations);
});

// Get registrations for a student
app.get('/api/registrations/student/:studentId', (req, res) => {
  const studentRegs = registrations.filter(r => r.studentId === req.params.studentId);
  res.json(studentRegs);
});

// Create registration
app.post('/api/registrations', (req, res) => {
  const { studentId, courseId, studentName, courseName } = req.body;
  
  const existing = registrations.find(
    r => r.studentId === studentId && r.courseId === courseId
  );
  if (existing) {
    return res.status(400).json({ message: 'Already registered for this course' });
  }
  
  const conflicts = checkConflicts(studentId, courseId);
  if (conflicts.length > 0) {
    return res.status(400).json({ message: 'Schedule conflict detected', conflicts });
  }
  
  const newReg = {
    id: registrations.length > 0 ? Math.max(...registrations.map(r => r.id)) + 1 : 1,
    studentId,
    courseId,
    studentName,
    courseName,
    status: 'Pending',
    registeredDate: new Date().toISOString().split('T')[0]
  };
  
  registrations.push(newReg);
  res.status(201).json(newReg);
});

// Approve registration (Admin)
app.put('/api/registrations/:id/approve', (req, res) => {
  const reg = registrations.find(r => r.id === parseInt(req.params.id));
  if (!reg) return res.status(404).json({ message: 'Registration not found' });
  
  reg.status = 'Registered';
  
  const course = courses.find(c => c.id === reg.courseId);
  if (course) course.enrolled++;
  
  res.json(reg);
});

// Reject registration (Admin)
app.put('/api/registrations/:id/reject', (req, res) => {
  const reg = registrations.find(r => r.id === parseInt(req.params.id));
  if (!reg) return res.status(404).json({ message: 'Registration not found' });
  
  reg.status = 'Rejected';
  res.json(reg);
});

// ==================== CONFLICT DETECTION ====================

app.get('/api/conflicts', (req, res) => {
  const conflicts = detectAllConflicts();
  res.json(conflicts);
});

function checkConflicts(studentId, newCourseId) {
  const conflicts = [];
  const studentCourses = registrations
    .filter(r => r.studentId === studentId && r.status === 'Registered')
    .map(r => courses.find(c => c.id === r.courseId))
    .filter(Boolean);
  
  const newCourse = courses.find(c => c.id === newCourseId);
  if (!newCourse || !newCourse.time) return conflicts;
  
  studentCourses.forEach(course => {
    if (!course.time) return;
    
    const days1 = newCourse.time.day || [];
    const days2 = course.time.day || [];
    const hasOverlappingDays = days1.some(day => days2.includes(day));
    
    if (hasOverlappingDays) {
      const start1 = timeToMinutes(newCourse.time.start);
      const end1 = timeToMinutes(newCourse.time.end);
      const start2 = timeToMinutes(course.time.start);
      const end2 = timeToMinutes(course.time.end);
      
      const hasTimeConflict = 
        (start1 >= start2 && start1 < end2) ||
        (end1 > start2 && end1 <= end2) ||
        (start1 <= start2 && end1 >= end2);
      
      if (hasTimeConflict) {
        conflicts.push({
          courseId: course.id,
          courseName: course.name,
          reason: `Conflicts with ${newCourse.code}`
        });
      }
    }
  });
  
  return conflicts;
}

function detectAllConflicts() {
  return [];
}

function timeToMinutes(time) {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

function parseSchedule(schedule) {
  const dayMatch = schedule.match(/([MWFTh]+)/);
  const timeMatch = schedule.match(/(\d{1,2}):(\d{2})\s*(AM|PM).*?(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  
  if (!dayMatch || !timeMatch) return null;
  
  const daysStr = dayMatch[1];
  const days = [];
  
  if (daysStr.includes('M')) days.push('M');
  if (daysStr.includes('T') && !daysStr.includes('Th')) days.push('T');
  if (daysStr.includes('Th')) days.push('Th');
  if (daysStr.includes('W')) days.push('W');
  if (daysStr.includes('F')) days.push('F');
  
  let startHour = parseInt(timeMatch[1]);
  const startMin = timeMatch[2];
  const startPeriod = timeMatch[3].toUpperCase();
  
  if (startPeriod === 'PM' && startHour !== 12) startHour += 12;
  if (startPeriod === 'AM' && startHour === 12) startHour = 0;
  
  let endHour = parseInt(timeMatch[4]);
  const endMin = timeMatch[5];
  const endPeriod = timeMatch[6].toUpperCase();
  
  if (endPeriod === 'PM' && endHour !== 12) endHour += 12;
  if (endPeriod === 'AM' && endHour === 12) endHour = 0;
  
  return {
    day: days,
    start: `${String(startHour).padStart(2, '0')}:${startMin}`,
    end: `${String(endHour).padStart(2, '0')}:${endMin}`
  };
}

// ==================== HEALTH CHECK ====================

app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Open http://localhost:${PORT}`);
});