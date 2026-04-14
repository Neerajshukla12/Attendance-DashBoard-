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
      {/* Header row: greeting on left, Apply Leave + time card on right */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <GreetingSection hideTimeCard />
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 text-sm font-semibold bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition"
          >
            + Apply Leave
          </button>
          <TimeCard />
        </div>
      </div>
      {showModal && <ApplyLeaveModal onClose={() => setShowModal(false)} />}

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

    </div>
  );
}
