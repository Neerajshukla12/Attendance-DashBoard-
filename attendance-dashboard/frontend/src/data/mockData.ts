import { LeaveRequest, MonthlyLeaveData, Employee } from '../types';

export const employees: Employee[] = [
  { id: '1', name: 'Sarah Johnson', email: 'sarah@company.com', department: 'Engineering', avatar: 'SJ', role: 'Admin', position: 'HR Manager' },
  { id: '2', name: 'Michael Chen', email: 'michael@company.com', department: 'Engineering', avatar: 'MC', role: 'Employee', position: 'Senior Developer' },
  { id: '3', name: 'Emily Rodriguez', email: 'emily@company.com', department: 'Design', avatar: 'ER', role: 'Employee', position: 'UI/UX Designer' },
  { id: '4', name: 'James Wilson', email: 'james@company.com', department: 'Marketing', avatar: 'JW', role: 'Employee', position: 'Marketing Lead' },
  { id: '5', name: 'Priya Sharma', email: 'priya@company.com', department: 'HR', avatar: 'PS', role: 'Employee', position: 'HR Specialist' },
  { id: '6', name: 'David Kim', email: 'david@company.com', department: 'Engineering', avatar: 'DK', role: 'Employee', position: 'Backend Developer' },
  { id: '7', name: 'Aisha Patel', email: 'aisha@company.com', department: 'Finance', avatar: 'AP', role: 'Employee', position: 'Finance Analyst' },
  { id: '8', name: 'Lucas Brown', email: 'lucas@company.com', department: 'Sales', avatar: 'LB', role: 'Employee', position: 'Sales Manager' },
  { id: '9', name: 'Olivia Martinez', email: 'olivia@company.com', department: 'Design', avatar: 'OM', role: 'Employee', position: 'Graphic Designer' },
  { id: '10', name: 'Noah Thompson', email: 'noah@company.com', department: 'Engineering', avatar: 'NT', role: 'Employee', position: 'DevOps Engineer' },
  { id: '11', name: 'Chloe Davis', email: 'chloe@company.com', department: 'Marketing', avatar: 'CD', role: 'Employee', position: 'Content Strategist' },
  { id: '12', name: 'Ethan White', email: 'ethan@company.com', department: 'Sales', avatar: 'EW', role: 'Employee', position: 'Account Executive' },
];

export const leaveRequests: LeaveRequest[] = [
  { id: 'LR001', employeeId: '2', employeeName: 'Michael Chen', employeeAvatar: 'MC', department: 'Engineering', leaveType: 'Sick Leave', fromDate: '2024-04-01', toDate: '2024-04-03', days: 3, reason: 'Flu and fever, doctor recommended rest.', status: 'Approved', appliedOn: '2024-03-30' },
  { id: 'LR002', employeeId: '3', employeeName: 'Emily Rodriguez', employeeAvatar: 'ER', department: 'Design', leaveType: 'Casual Leave', fromDate: '2024-04-05', toDate: '2024-04-05', days: 1, reason: 'Personal errand.', status: 'Pending', appliedOn: '2024-04-01' },
  { id: 'LR003', employeeId: '4', employeeName: 'James Wilson', employeeAvatar: 'JW', department: 'Marketing', leaveType: 'Paid Leave', fromDate: '2024-04-10', toDate: '2024-04-14', days: 5, reason: 'Family vacation planned in advance.', status: 'Approved', appliedOn: '2024-03-25' },
  { id: 'LR004', employeeId: '5', employeeName: 'Priya Sharma', employeeAvatar: 'PS', department: 'HR', leaveType: 'Sick Leave', fromDate: '2024-03-28', toDate: '2024-03-29', days: 2, reason: 'Migraine and medical appointment.', status: 'Rejected', appliedOn: '2024-03-27' },
  { id: 'LR005', employeeId: '6', employeeName: 'David Kim', employeeAvatar: 'DK', department: 'Engineering', leaveType: 'Casual Leave', fromDate: '2024-04-15', toDate: '2024-04-16', days: 2, reason: 'Home repairs and maintenance.', status: 'Pending', appliedOn: '2024-04-08' },
  { id: 'LR006', employeeId: '7', employeeName: 'Aisha Patel', employeeAvatar: 'AP', department: 'Finance', leaveType: 'Maternity Leave', fromDate: '2024-05-01', toDate: '2024-07-31', days: 90, reason: 'Maternity leave.', status: 'Approved', appliedOn: '2024-04-01' },
  { id: 'LR007', employeeId: '8', employeeName: 'Lucas Brown', employeeAvatar: 'LB', department: 'Sales', leaveType: 'Paid Leave', fromDate: '2024-04-20', toDate: '2024-04-22', days: 3, reason: "Attending cousin's wedding.", status: 'Pending', appliedOn: '2024-04-10' },
  { id: 'LR008', employeeId: '9', employeeName: 'Olivia Martinez', employeeAvatar: 'OM', department: 'Design', leaveType: 'Unpaid Leave', fromDate: '2024-03-15', toDate: '2024-03-18', days: 4, reason: 'Volunteering at community event.', status: 'Rejected', appliedOn: '2024-03-10' },
  { id: 'LR009', employeeId: '10', employeeName: 'Noah Thompson', employeeAvatar: 'NT', department: 'Engineering', leaveType: 'Sick Leave', fromDate: '2024-04-08', toDate: '2024-04-09', days: 2, reason: 'Food poisoning.', status: 'Approved', appliedOn: '2024-04-07' },
  { id: 'LR010', employeeId: '11', employeeName: 'Chloe Davis', employeeAvatar: 'CD', department: 'Marketing', leaveType: 'Casual Leave', fromDate: '2024-04-25', toDate: '2024-04-25', days: 1, reason: 'Personal appointment.', status: 'Pending', appliedOn: '2024-04-15' },
  { id: 'LR011', employeeId: '12', employeeName: 'Ethan White', employeeAvatar: 'EW', department: 'Sales', leaveType: 'Paid Leave', fromDate: '2024-03-20', toDate: '2024-03-22', days: 3, reason: 'Short trip with family.', status: 'Approved', appliedOn: '2024-03-15' },
  { id: 'LR012', employeeId: '2', employeeName: 'Michael Chen', employeeAvatar: 'MC', department: 'Engineering', leaveType: 'Paternity Leave', fromDate: '2024-06-01', toDate: '2024-06-14', days: 14, reason: 'Paternity leave.', status: 'Approved', appliedOn: '2024-05-20' },
];

export const monthlyLeaveData: MonthlyLeaveData[] = [
  { month: 'Jan', approved: 12, pending: 3, rejected: 2 },
  { month: 'Feb', approved: 18, pending: 5, rejected: 3 },
  { month: 'Mar', approved: 15, pending: 4, rejected: 6 },
  { month: 'Apr', approved: 22, pending: 8, rejected: 4 },
  { month: 'May', approved: 19, pending: 6, rejected: 3 },
  { month: 'Jun', approved: 25, pending: 7, rejected: 5 },
  { month: 'Jul', approved: 30, pending: 9, rejected: 2 },
  { month: 'Aug', approved: 28, pending: 5, rejected: 4 },
  { month: 'Sep', approved: 20, pending: 6, rejected: 3 },
  { month: 'Oct', approved: 17, pending: 4, rejected: 5 },
  { month: 'Nov', approved: 14, pending: 3, rejected: 2 },
  { month: 'Dec', approved: 10, pending: 2, rejected: 1 },
];

export const currentUser: Employee = employees[0];
