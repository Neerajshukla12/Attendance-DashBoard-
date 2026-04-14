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

      {/* Top row: TodayCard(30%) | StatsGrid(20%+20%) | MyAttendance(30%) */}
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-4">
        <div className="lg:col-span-3 flex"><TodayCard /></div>
        <div className="lg:col-span-4 flex"><StatsGrid /></div>
        <div className="lg:col-span-3 flex"><MyAttendanceCard /></div>
      </div>

      {/* Bottom row: TeamTable | WorkingHistory */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <TeamTable />
        <WorkingHistory />
      </div>
    </div>
  );
}
