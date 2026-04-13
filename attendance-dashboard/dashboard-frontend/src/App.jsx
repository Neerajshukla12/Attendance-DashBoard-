import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import LeavePage from './pages/LeavePage.jsx';
import { fetchUser } from './api.js';

function Placeholder({ title }) {
  return (
    <div className="flex items-center justify-center h-64">
      <p className="text-gray-400 text-sm">{title} — coming soon</p>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUser()
      .then(setUser)
      .catch(() => setUser({ name: 'Atul Sharma', pending_leaves: 2, avatar: 'AS' }));
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout user={user} />}>
          <Route index element={<DashboardPage />} />
          <Route path="leave" element={<LeavePage />} />
          <Route path="attendance" element={<Placeholder title="Attendance" />} />
          <Route path="performance" element={<Placeholder title="Performance" />} />
          <Route path="org" element={<Placeholder title="Organisation" />} />
          <Route path="calendar" element={<Placeholder title="Calendar" />} />
          <Route path="parking" element={<Placeholder title="Parkings" />} />
          <Route path="recruit" element={<Placeholder title="Recruit" />} />
          <Route path="messages" element={<Placeholder title="Messages" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
