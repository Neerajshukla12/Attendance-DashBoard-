-- LexCorp Dashboard - PostgreSQL Schema + Seed Data
-- Run: psql -U postgres -d lexcorp_dashboard -f schema.sql

-- Create database (run separately if needed)
-- CREATE DATABASE lexcorp_dashboard;

-- Users
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  role VARCHAR(100),
  avatar VARCHAR(10),
  department VARCHAR(100),
  pending_leaves INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Attendance records
CREATE TABLE IF NOT EXISTS attendance (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  date DATE NOT NULL,
  status VARCHAR(50) DEFAULT 'Present',
  arrival VARCHAR(20),
  departure VARCHAR(20),
  effective_time VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, date)
);

-- Attendance stats (summary)
CREATE TABLE IF NOT EXISTS attendance_stats (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  avg_hours VARCHAR(20) DEFAULT '7h 17mins',
  avg_checkin VARCHAR(20) DEFAULT '10:33 AM',
  on_time_arrival VARCHAR(20) DEFAULT '98.56%',
  avg_checkout VARCHAR(20) DEFAULT '6:45 PM'
);

-- My attendance summary
CREATE TABLE IF NOT EXISTS my_attendance_summary (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  on_time INTEGER DEFAULT 1031,
  work_from_home INTEGER DEFAULT 191,
  late_attendance INTEGER DEFAULT 212,
  absent INTEGER DEFAULT 66,
  total INTEGER DEFAULT 1434,
  out_of INTEGER DEFAULT 1500,
  better_than VARCHAR(20) DEFAULT '91.3%'
);

-- Team members
CREATE TABLE IF NOT EXISTS team_members (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  role VARCHAR(100),
  avatar VARCHAR(10),
  today_status VARCHAR(50),
  today_time VARCHAR(20),
  day1 VARCHAR(20),
  day1_time VARCHAR(20),
  day2 VARCHAR(20),
  day2_time VARCHAR(20),
  day3 VARCHAR(20),
  day3_time VARCHAR(20)
);

-- Working history
CREATE TABLE IF NOT EXISTS working_history (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  date DATE NOT NULL,
  day_number INTEGER,
  arrival VARCHAR(20),
  departure VARCHAR(20),
  effective_time VARCHAR(20),
  hours_target VARCHAR(20) DEFAULT '9 hours',
  criteria VARCHAR(50) DEFAULT 'meeting'
);

-- Weekly leave pattern
CREATE TABLE IF NOT EXISTS weekly_leave_pattern (
  id SERIAL PRIMARY KEY,
  day VARCHAR(10),
  day_order INTEGER,
  count INTEGER DEFAULT 0
);

-- Monthly leave stats
CREATE TABLE IF NOT EXISTS monthly_leave_stats (
  id SERIAL PRIMARY KEY,
  month VARCHAR(10),
  month_order INTEGER,
  count INTEGER DEFAULT 0
);

-- Consumed leave types
CREATE TABLE IF NOT EXISTS consumed_leave_types (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  total INTEGER DEFAULT 15,
  out_of INTEGER DEFAULT 36,
  types JSONB
);

-- Leaves (user's own leaves)
CREATE TABLE IF NOT EXISTS leaves (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  leave_type VARCHAR(50),
  from_date DATE,
  to_date DATE,
  reason TEXT,
  status VARCHAR(50) DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Leave requests (team's leave requests)
CREATE TABLE IF NOT EXISTS leave_requests (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  from_date DATE,
  to_date DATE,
  days INTEGER,
  reason TEXT,
  status VARCHAR(50) DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT NOW()
);

-- ============ SEED DATA ============

INSERT INTO users (name, email, role, avatar, department, pending_leaves)
VALUES
  ('Atul Nagar', 'atul@lexcorp.com', 'Senior React Developer', 'AN', 'Engineering', 2),
  ('Divyansh', 'divyansh@lexcorp.com', 'Senior React Developer', 'D', 'Engineering', 1),
  ('Shashank Shukla', 'shashank@lexcorp.com', 'Assistant React Developer', 'SS', 'Engineering', 0),
  ('Neha', 'neha@lexcorp.com', 'Assistant Backend Developer', 'N', 'Engineering', 0),
  ('Harsh Bhardwaj', 'harsh@lexcorp.com', 'Senior Backend Developer', 'HB', 'Engineering', 0),
  ('Gaurang Binani', 'gaurang@lexcorp.com', 'Dev-Ops', 'GB', 'Engineering', 0),
  ('Nehal Garg', 'nehal@lexcorp.com', 'Ux Designer', 'NG', 'Design', 0),
  ('Supreme Commander', 'supreme@lexcorp.com', 'Senior React Developer', 'SC', 'Engineering', 0)
ON CONFLICT DO NOTHING;

INSERT INTO attendance_stats (user_id, avg_hours, avg_checkin, on_time_arrival, avg_checkout)
VALUES (1, '7h 17mins', '10:33 AM', '98.56%', '6:45 PM')
ON CONFLICT DO NOTHING;

INSERT INTO my_attendance_summary (user_id, on_time, work_from_home, late_attendance, absent, total, out_of, better_than)
VALUES (1, 1031, 191, 212, 66, 1434, 1500, '91.3%')
ON CONFLICT DO NOTHING;

INSERT INTO team_members (name, role, avatar, today_status, today_time, day1, day1_time, day2, day2_time, day3, day3_time)
VALUES
  ('Shashank Shukla', 'Assistant React Developer', 'SS', 'leave', '', 'present', '12:45 AM', 'present', '10:44 AM', 'weekend', ''),
  ('Divyansh', 'Senior React Developer', 'D', 'present', '11:56 AM', 'present', '12:45 AM', 'present', '10:44 AM', 'weekend', ''),
  ('Neha', 'Assistant Backend Developer', 'N', 'absent', '', 'present', '12:45 AM', 'present', '10:44 AM', 'weekend', ''),
  ('Harsh Bhardwaj', 'Senior Backend Developer', 'HB', 'wfh', '11:56 AM', 'present', '12:45 AM', 'present', '10:44 AM', 'weekend', ''),
  ('Gaurang Binani', 'Dev-Ops', 'GB', 'present', '11:56 AM', 'present', '12:45 AM', 'present', '10:44 AM', 'weekend', '');

INSERT INTO working_history (user_id, date, day_number, arrival, departure, effective_time, hours_target, criteria)
VALUES
  (1, CURRENT_DATE - INTERVAL '0 days', 25, '11:12 AM', '9:53 PM', '10:41', '9 hours', 'meeting'),
  (1, CURRENT_DATE - INTERVAL '1 day', 24, '11:13 AM', '6:01 PM', '6:48', '9 hours', 'unmet'),
  (1, CURRENT_DATE - INTERVAL '2 days', 23, '11:14 AM', '2:03 PM', '2:49', '9 hours', 'action'),
  (1, CURRENT_DATE - INTERVAL '3 days', 22, '10:05 AM', '7:15 PM', '9:10', '9 hours', 'meeting'),
  (1, CURRENT_DATE - INTERVAL '4 days', 21, '9:58 AM', '7:20 PM', '9:22', '9 hours', 'meeting'),
  (1, CURRENT_DATE - INTERVAL '7 days', 20, '11:00 AM', '6:30 PM', '7:30', '9 hours', 'unmet'),
  (1, CURRENT_DATE - INTERVAL '8 days', 19, '10:30 AM', '7:00 PM', '8:30', '9 hours', 'meeting');

INSERT INTO weekly_leave_pattern (day, day_order, count)
VALUES
  ('Mon', 1, 14), ('Tue', 2, 8), ('Wed', 3, 5),
  ('Thu', 4, 22), ('Fri', 5, 35), ('Sat', 6, 3), ('Sun', 7, 2)
ON CONFLICT DO NOTHING;

INSERT INTO monthly_leave_stats (month, month_order, count)
VALUES
  ('Jan', 1, 8), ('Feb', 2, 12), ('Mar', 3, 5), ('Apr', 4, 3),
  ('May', 5, 7), ('Jun', 6, 4), ('Jul', 7, 6), ('Aug', 8, 9),
  ('Sep', 9, 8), ('Oct', 10, 4), ('Nov', 11, 2), ('Dec', 12, 1)
ON CONFLICT DO NOTHING;

INSERT INTO consumed_leave_types (user_id, total, out_of, types)
VALUES (1, 15, 36, '[{"code":"PL","name":"Privilege Leave","used":8,"total":12},{"code":"CL","name":"Casual Leave","used":2,"total":12},{"code":"SL","name":"Sick Leave","used":5,"total":12},{"code":"ML","name":"Maternity Leave","used":0,"total":0,"na":true}]')
ON CONFLICT DO NOTHING;

INSERT INTO leaves (user_id, leave_type, from_date, to_date, reason, status)
VALUES
  (1, 'CL', '2024-09-29', '2024-09-30', 'Leaving for Dussehra', 'Pending'),
  (1, 'PL', '2024-09-05', '2024-09-05', 'Teacher''s day speaking at my old high school', 'Approved'),
  (1, 'PL', '2024-09-04', '2024-09-04', 'Travelling for teacher''s day at high school', 'Rejected'),
  (1, 'CL', '2024-08-24', '2024-08-26', 'Rakshabandhan Leave', 'Approved'),
  (1, 'PL', '2024-08-10', '2024-08-10', 'Birthday!', 'Approved'),
  (1, 'PL', '2024-07-05', '2024-07-07', 'Short trip', 'Approved');

INSERT INTO leave_requests (user_id, from_date, to_date, days, reason, status)
VALUES
  (2, '2024-08-10', '2024-08-10', 1, 'Birthday!', 'Pending'),
  (3, '2024-08-26', '2024-08-29', 3, 'Rakshabandhan Leave', 'Pending'),
  (7, '2024-07-20', '2024-07-22', 3, 'EDM', 'Approved'),
  (8, '2024-08-24', '2024-09-05', 12, 'Himalay''s Trip', 'Rejected');
