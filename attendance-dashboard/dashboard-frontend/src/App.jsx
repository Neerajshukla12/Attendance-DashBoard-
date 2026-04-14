import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './context/UserContext.jsx';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import Layout from './components/Layout.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import LeavePage from './pages/LeavePage.jsx';
import AttendancePage from './pages/AttendancePage.jsx';
import PerformancePage from './pages/PerformancePage.jsx';
import OrgPage from './pages/OrgPage.jsx';
import CalendarPage from './pages/CalendarPage.jsx';
import ParkingPage from './pages/ParkingPage.jsx';
import RecruitPage from './pages/RecruitPage.jsx';
import MessagesPage from './pages/MessagesPage.jsx';

function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function PublicRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to="/" replace /> : children;
}

export default function App() {
  return (
    <AuthProvider>
      <UserProvider>
        <BrowserRouter>
          <Routes>
            {/* Public */}
            <Route path="/login"  element={<PublicRoute><LoginPage /></PublicRoute>} />
            <Route path="/signup" element={<PublicRoute><SignupPage /></PublicRoute>} />

            {/* Protected */}
            <Route element={<PrivateRoute><Layout /></PrivateRoute>}>
              <Route index element={<DashboardPage />} />
              <Route path="leave"       element={<LeavePage />} />
              <Route path="attendance"  element={<AttendancePage />} />
              <Route path="performance" element={<PerformancePage />} />
              <Route path="org"         element={<OrgPage />} />
              <Route path="calendar"    element={<CalendarPage />} />
              <Route path="parking"     element={<ParkingPage />} />
              <Route path="recruit"     element={<RecruitPage />} />
              <Route path="messages"    element={<MessagesPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </UserProvider>
    </AuthProvider>
  );
}
