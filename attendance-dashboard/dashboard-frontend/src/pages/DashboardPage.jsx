import React from 'react';
import GreetingSection from '../components/GreetingSection.jsx';
import TodayCard from '../components/TodayCard.jsx';
import StatsGrid from '../components/StatsGrid.jsx';
import MyAttendanceCard from '../components/MyAttendanceCard.jsx';
import TeamTable from '../components/TeamTable.jsx';
import WorkingHistory from '../components/WorkingHistory.jsx';

export default function DashboardPage() {
  return (
    <div className="space-y-4">
      <GreetingSection />

      {/* Top row: TodayCard(1) | StatsGrid(2) | MyAttendance(1) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <TodayCard />
        <div className="lg:col-span-2">
          <StatsGrid />
        </div>
        <MyAttendanceCard />
      </div>

      {/* Bottom row: TeamTable | WorkingHistory */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <TeamTable />
        <WorkingHistory />
      </div>
    </div>
  );
}
