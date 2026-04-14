import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { UserProvider } from './context/UserContext.jsx';
import Layout from './components/Layout.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import LeavePage from './pages/LeavePage.jsx';
import AttendancePage from './pages/AttendancePage.jsx';
import PerformancePage from './pages/PerformancePage.jsx';
import OrgPage from './pages/OrgPage.jsx';
import CalendarPage from './pages/CalendarPage.jsx';
import ParkingPage from './pages/ParkingPage.jsx';
import RecruitPage from './pages/RecruitPage.jsx';
import MessagesPage from './pages/MessagesPage.jsx';

function Placeholder({ title }) {
  return (
    <div className="flex items-center justify-center h-64">
      <p className="text-gray-400 text-sm">{title} — coming soon</p>
    </div>
  );
}

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<DashboardPage />} />
            <Route path="leave" element={<LeavePage />} />
            <Route path="attendance" element={<AttendancePage />} />
            <Route path="performance" element={<PerformancePage />} />
            <Route path="org" element={<OrgPage />} />
            <Route path="calendar" element={<CalendarPage />} />
            <Route path="parking" element={<ParkingPage />} />
            <Route path="recruit" element={<RecruitPage />} />
            <Route path="messages" element={<MessagesPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}
