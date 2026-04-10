import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { LeaveRequest, UserRole } from '../types';
import { leaveRequests as initialLeaveRequests, currentUser } from '../data/mockData';

interface AppContextType {
  darkMode: boolean;
  toggleDarkMode: () => void;
  role: UserRole;
  toggleRole: () => void;
  leaveRequests: LeaveRequest[];
  approveLeave: (id: string) => void;
  rejectLeave: (id: string) => void;
  addLeaveRequest: (request: Omit<LeaveRequest, 'id' | 'employeeId' | 'employeeAvatar' | 'status' | 'appliedOn' | 'days' | 'department'>) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');
  const [role, setRole] = useState<UserRole>('Admin');
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(initialLeaveRequests);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);
  const toggleRole = () => setRole(prev => prev === 'Admin' ? 'Employee' : 'Admin');

  const approveLeave = (id: string) =>
    setLeaveRequests(prev => prev.map(req => req.id === id ? { ...req, status: 'Approved' } : req));

  const rejectLeave = (id: string) =>
    setLeaveRequests(prev => prev.map(req => req.id === id ? { ...req, status: 'Rejected' } : req));

  const addLeaveRequest = (data: Omit<LeaveRequest, 'id' | 'employeeId' | 'employeeAvatar' | 'status' | 'appliedOn' | 'days' | 'department'>) => {
    const from = new Date(data.fromDate);
    const to = new Date(data.toDate);
    const days = Math.ceil((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    const newRequest: LeaveRequest = {
      ...data, id: `LR${String(leaveRequests.length + 1).padStart(3, '0')}`,
      employeeId: currentUser.id, employeeAvatar: currentUser.avatar,
      department: currentUser.department, status: 'Pending',
      appliedOn: new Date().toISOString().split('T')[0], days,
    };
    setLeaveRequests(prev => [newRequest, ...prev]);
  };

  return (
    <AppContext.Provider value={{ darkMode, toggleDarkMode, role, toggleRole, leaveRequests, approveLeave, rejectLeave, addLeaveRequest, sidebarOpen, setSidebarOpen }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
