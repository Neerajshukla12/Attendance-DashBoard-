export type LeaveStatus = 'Approved' | 'Pending' | 'Rejected';
export type LeaveType = 'Sick Leave' | 'Casual Leave' | 'Paid Leave' | 'Unpaid Leave' | 'Maternity Leave' | 'Paternity Leave';
export type UserRole = 'Admin' | 'Employee';

export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  avatar: string;
  role: UserRole;
  position: string;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeAvatar: string;
  department: string;
  leaveType: LeaveType;
  fromDate: string;
  toDate: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  appliedOn: string;
}

export interface MonthlyLeaveData {
  month: string;
  approved: number;
  pending: number;
  rejected: number;
}

export interface ApplyLeaveFormData {
  employeeName: string;
  leaveType: LeaveType;
  fromDate: string;
  toDate: string;
  reason: string;
}
