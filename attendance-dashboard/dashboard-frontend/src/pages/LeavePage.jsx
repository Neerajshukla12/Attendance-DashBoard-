import React, { useState, useEffect } from 'react';
import GreetingSection from '../components/GreetingSection.jsx';
import WeeklyLeaveChart from '../components/WeeklyLeaveChart.jsx';
import MonthlyLeaveChart from '../components/MonthlyLeaveChart.jsx';
import ConsumedLeaveTypes from '../components/ConsumedLeaveTypes.jsx';
import MyLeaves from '../components/MyLeaves.jsx';
import LeaveRequests from '../components/LeaveRequests.jsx';
import ApplyLeaveModal from '../components/ApplyLeaveModal.jsx';
import { fetchUser } from '../api.js';

export default function LeavePage() {
  const [user, setUser] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchUser()
      .then(setUser)
      .catch(() => setUser({ name: 'Atul Sharma', pending_leaves: 2, avatar: 'AS' }));
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <GreetingSection user={user} />
      </div>

      <div className="flex justify-end">
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 text-sm font-semibold bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-sm"
        >
          + Apply Leave
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <WeeklyLeaveChart />
        <MonthlyLeaveChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <ConsumedLeaveTypes />
        <MyLeaves />
        <LeaveRequests />
      </div>

      {showModal && (
        <ApplyLeaveModal
          onClose={() => setShowModal(false)}
          onSuccess={() => {}}
        />
      )}
    </div>
  );
}
