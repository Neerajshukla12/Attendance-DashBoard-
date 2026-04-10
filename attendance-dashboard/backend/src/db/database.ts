import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, '../../data.db');

let db: Database.Database;

export function getDB(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
  }
  return db;
}

export function initDB(): void {
  const db = getDB();

  // Employees table
  db.exec(`
    CREATE TABLE IF NOT EXISTS employees (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      department TEXT NOT NULL,
      position TEXT NOT NULL,
      avatar TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'Employee',
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);

  // Leave requests table
  db.exec(`
    CREATE TABLE IF NOT EXISTS leave_requests (
      id TEXT PRIMARY KEY,
      employee_id TEXT NOT NULL,
      employee_name TEXT NOT NULL,
      employee_avatar TEXT NOT NULL,
      department TEXT NOT NULL,
      leave_type TEXT NOT NULL,
      from_date TEXT NOT NULL,
      to_date TEXT NOT NULL,
      days INTEGER NOT NULL,
      reason TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Pending',
      applied_on TEXT DEFAULT (date('now')),
      FOREIGN KEY (employee_id) REFERENCES employees(id)
    );
  `);

  // Seed data if empty
  const count = (db.prepare('SELECT COUNT(*) as c FROM employees').get() as { c: number }).c;
  if (count === 0) seedData(db);
}

function seedData(db: Database.Database): void {
  const employees = [
    { id: '1', name: 'Sarah Johnson', email: 'sarah@company.com', department: 'Engineering', position: 'HR Manager', avatar: 'SJ', role: 'Admin' },
    { id: '2', name: 'Michael Chen', email: 'michael@company.com', department: 'Engineering', position: 'Senior Developer', avatar: 'MC', role: 'Employee' },
    { id: '3', name: 'Emily Rodriguez', email: 'emily@company.com', department: 'Design', position: 'UI/UX Designer', avatar: 'ER', role: 'Employee' },
    { id: '4', name: 'James Wilson', email: 'james@company.com', department: 'Marketing', position: 'Marketing Lead', avatar: 'JW', role: 'Employee' },
    { id: '5', name: 'Priya Sharma', email: 'priya@company.com', department: 'HR', position: 'HR Specialist', avatar: 'PS', role: 'Employee' },
    { id: '6', name: 'David Kim', email: 'david@company.com', department: 'Engineering', position: 'Backend Developer', avatar: 'DK', role: 'Employee' },
    { id: '7', name: 'Aisha Patel', email: 'aisha@company.com', department: 'Finance', position: 'Finance Analyst', avatar: 'AP', role: 'Employee' },
    { id: '8', name: 'Lucas Brown', email: 'lucas@company.com', department: 'Sales', position: 'Sales Manager', avatar: 'LB', role: 'Employee' },
  ];

  const insertEmp = db.prepare(`INSERT OR IGNORE INTO employees (id,name,email,department,position,avatar,role) VALUES (?,?,?,?,?,?,?)`);
  employees.forEach(e => insertEmp.run(e.id, e.name, e.email, e.department, e.position, e.avatar, e.role));

  const leaves = [
    { id: 'LR001', eid: '2', ename: 'Michael Chen', eavatar: 'MC', dept: 'Engineering', type: 'Sick Leave', from: '2024-04-01', to: '2024-04-03', days: 3, reason: 'Flu and fever', status: 'Approved', applied: '2024-03-30' },
    { id: 'LR002', eid: '3', ename: 'Emily Rodriguez', eavatar: 'ER', dept: 'Design', type: 'Casual Leave', from: '2024-04-05', to: '2024-04-05', days: 1, reason: 'Personal errand', status: 'Pending', applied: '2024-04-01' },
    { id: 'LR003', eid: '4', ename: 'James Wilson', eavatar: 'JW', dept: 'Marketing', type: 'Paid Leave', from: '2024-04-10', to: '2024-04-14', days: 5, reason: 'Family vacation', status: 'Approved', applied: '2024-03-25' },
    { id: 'LR004', eid: '5', ename: 'Priya Sharma', eavatar: 'PS', dept: 'HR', type: 'Sick Leave', from: '2024-03-28', to: '2024-03-29', days: 2, reason: 'Migraine', status: 'Rejected', applied: '2024-03-27' },
    { id: 'LR005', eid: '6', ename: 'David Kim', eavatar: 'DK', dept: 'Engineering', type: 'Casual Leave', from: '2024-04-15', to: '2024-04-16', days: 2, reason: 'Home repairs', status: 'Pending', applied: '2024-04-08' },
    { id: 'LR006', eid: '7', ename: 'Aisha Patel', eavatar: 'AP', dept: 'Finance', type: 'Maternity Leave', from: '2024-05-01', to: '2024-07-31', days: 90, reason: 'Maternity leave', status: 'Approved', applied: '2024-04-01' },
  ];

  const insertLeave = db.prepare(`INSERT OR IGNORE INTO leave_requests (id,employee_id,employee_name,employee_avatar,department,leave_type,from_date,to_date,days,reason,status,applied_on) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`);
  leaves.forEach(l => insertLeave.run(l.id, l.eid, l.ename, l.eavatar, l.dept, l.type, l.from, l.to, l.days, l.reason, l.status, l.applied));

  console.log('Database seeded successfully');
}
