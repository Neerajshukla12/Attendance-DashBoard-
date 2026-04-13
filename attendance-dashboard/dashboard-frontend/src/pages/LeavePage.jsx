import React, { useState } from 'react';
import GreetingSection, { TimeCard } from '../components/GreetingSection.jsx';
import WeeklyLeaveChart from '../components/WeeklyLeaveChart.jsx';
import MonthlyLeaveChart from '../components/MonthlyLeaveChart.jsx';
import ConsumedLeaveTypes from '../components/ConsumedLeaveTypes.jsx';
import MyLeaves from '../components/MyLeaves.jsx';
import LeaveRequests from '../components/LeaveRequests.jsx';
import ApplyLeaveModal from '../components/ApplyLeaveModal.jsx';

export default function LeavePage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="space-y-4">
      {/* Header row: greeting on left, time card + button on right corner */}
      <div className="flex items-start justify-between">
        <GreetingSection hideTimeCard />
        <div className="flex flex-col items-end gap-2 shrink-0">
          <TimeCard />
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 text-sm font-semibold bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-sm"
          >
            + Apply Leave
          </button>
        </div>
      </div>

      {/* Top row: WeeklyChart | MonthlyChart | ConsumedTypes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <WeeklyLeaveChart />
        <MonthlyLeaveChart />
        <ConsumedLeaveTypes />
      </div>

      {/* Bottom row: MyLeaves | LeaveRequests */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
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
