import axios from 'axios';

const BASE = import.meta.env.VITE_API_URL || '/api';
const api = axios.create({ baseURL: BASE });

// Attach JWT token to every request if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const authLogin    = (email, password)             => api.post('/auth/login',    { email, password }).then(r => r.data);
export const authRegister = (name, email, password, role) => api.post('/auth/register', { name, email, password, role }).then(r => r.data);

// User
export const fetchUser = () => api.get('/user').then(r => r.data);

// Attendance
export const fetchAttendanceStatus = () => api.get('/attendance/status').then(r => r.data);
export const markPresent = () => api.post('/attendance/mark-present').then(r => r.data);
export const checkOut    = () => api.post('/attendance/check-out').then(r => r.data);
export const fetchAttendanceStats = () => api.get('/attendance/stats').then(r => r.data);
export const fetchMyAttendance = () => api.get('/attendance/my-attendance').then(r => r.data);
export const fetchTeam = () => api.get('/attendance/team').then(r => r.data);
export const fetchWorkingHistory = (filter = 'all') =>
  api.get(`/attendance/working-history?filter=${filter}`).then(r => r.data);

// Attendance page
export const fetchMonthlySummary = (month, year) =>
  api.get(`/attendance/monthly-summary?month=${month}&year=${year}`).then(r => r.data);
export const fetchAttendanceCalendar = (month, year) =>
  api.get(`/attendance/calendar?month=${month}&year=${year}`).then(r => r.data);

// Performance
export const fetchPerformanceScore   = () => api.get('/performance/score').then(r => r.data);
export const fetchPerformanceGoals      = ()             => api.get('/performance/goals').then(r => r.data);
export const updatePerformanceGoal      = (id, progress) => api.patch(`/performance/goals/${id}`, { progress }).then(r => r.data);
export const fetchPerformanceReviews = () => api.get('/performance/reviews').then(r => r.data);

// Org
export const fetchOrgEmployees = (params = {}) => {
  const q = new URLSearchParams(params).toString();
  return api.get(`/org/employees${q ? '?' + q : ''}`).then(r => r.data);
};
export const fetchOrgDepartments = () => api.get('/org/departments').then(r => r.data);

// Messages
export const fetchContacts    = ()           => api.get('/messages/contacts').then(r => r.data);
export const fetchThread      = (contactId)  => api.get(`/messages/thread/${contactId}`).then(r => r.data);
export const sendMessage      = (toId, text) => api.post('/messages/send', { toId, text }).then(r => r.data);

// Recruit
export const fetchRecruitJobs     = (status) => api.get(`/recruit/jobs${status && status !== 'All' ? '?status=' + status : ''}`).then(r => r.data);
export const fetchRecruitPipeline = (jobId)  => api.get(`/recruit/pipeline${jobId ? '?jobId=' + jobId : ''}`).then(r => r.data);

// Parking
export const fetchParkingSlots  = () => api.get('/parking/slots').then(r => r.data);
export const reserveParkingSlot = (slotId) => api.post('/parking/reserve', { slotId }).then(r => r.data);
export const releaseParkingSlot = () => api.post('/parking/release').then(r => r.data);

// Calendar
export const fetchCalendarEvents = (month, year) =>
  api.get(`/calendar/events?month=${month}&year=${year}`).then(r => r.data);

// Leave
export const fetchWeeklyPattern = () => api.get('/leave/weekly-pattern').then(r => r.data);
export const fetchMonthlyStats = () => api.get('/leave/monthly-stats').then(r => r.data);
export const fetchConsumedTypes = () => api.get('/leave/consumed-types').then(r => r.data);
export const fetchMyLeaves = () => api.get('/leave/my-leaves').then(r => r.data);
export const fetchLeaveRequests = () => api.get('/leave/requests').then(r => r.data);
export const applyLeave = (data) => api.post('/leave/apply', data).then(r => r.data);
