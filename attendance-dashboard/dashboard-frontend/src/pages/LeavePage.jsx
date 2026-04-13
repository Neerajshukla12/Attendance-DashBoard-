import React from 'react';
import GreetingSection, { TimeCard } from '../components/GreetingSection.jsx';
import WeeklyLeaveChart from '../components/WeeklyLeaveChart.jsx';
import MonthlyLeaveChart from '../components/MonthlyLeaveChart.jsx';
import ConsumedLeaveTypes from '../components/ConsumedLeaveTypes.jsx';
import MyLeaves from '../components/MyLeaves.jsx';
import LeaveRequests from '../components/LeaveRequests.jsx';

export default function LeavePage() {
  return (
    <div className="space-y-4">
      {/* Header row: greeting on left, time card on right corner */}
      <div className="flex items-start justify-between">
        <GreetingSection hideTimeCard />
        <div className="shrink-0">
          <TimeCard />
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

    </div>
  );
}
