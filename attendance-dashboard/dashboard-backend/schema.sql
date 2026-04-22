-- LexCorp Dashboard - PostgreSQL Schema for mydb
-- Run: psql -U postgres -d mydb -f schema.sql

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

-- Attendance stats summary
CREATE TABLE IF NOT EXISTS attendance_stats (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  avg_hours VARCHAR(20) DEFAULT '7h 17mins',
  avg_checkin VARCHAR(20) DEFAULT '10:33 AM',
  on_time_arrival VARCHAR(20) DEFAULT '98.56%',
  avg_checkout VARCHAR(20) DEFAULT '6:45 PM'
);

-- Leave types (e.g. PL, CL, SL, ML)
CREATE TABLE IF NOT EXISTS leave_types (
  id SERIAL PRIMARY KEY,
  code VARCHAR(10) NOT NULL,
  name VARCHAR(100) NOT NULL,
  total_days INTEGER DEFAULT 12
);

-- Leave balances per user per leave type
CREATE TABLE IF NOT EXISTS leave_balances (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  leave_type_id INTEGER REFERENCES leave_types(id),
  used_days INTEGER DEFAULT 0,
  total_days INTEGER DEFAULT 12
);

-- Leave requests (both user's own leaves and team requests)
CREATE TABLE IF NOT EXISTS leave_requests (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  leave_type VARCHAR(50),
  from_date DATE,
  to_date DATE,
  days INTEGER DEFAULT 1,
  reason TEXT,
  status VARCHAR(50) DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Weekly leave pattern (for chart)
CREATE TABLE IF NOT EXISTS weekly_leave_pattern (
  id SERIAL PRIMARY KEY,
  day VARCHAR(10),
  day_order INTEGER,
  count INTEGER DEFAULT 0
);

-- Monthly leave stats (for chart)
CREATE TABLE IF NOT EXISTS monthly_leave_stats (
  id SERIAL PRIMARY KEY,
  month VARCHAR(10),
  month_order INTEGER,
  count INTEGER DEFAULT 0
);

-- ============ SEED DATA ============

INSERT INTO users (name, email, role, avatar, department, pending_leaves)
VALUES
  ('Neeraj Shukla', 'neeraj@lexcorp.com', 'Senior React Developer', 'AN', 'Engineering', 2),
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

INSERT INTO leave_types (code, name, total_days)
VALUES
  ('PL', 'Privilege Leave', 12),
  ('CL', 'Casual Leave', 12),
  ('SL', 'Sick Leave', 12),
  ('ML', 'Maternity Leave', 90)
ON CONFLICT DO NOTHING;

INSERT INTO leave_balances (user_id, leave_type_id, used_days, total_days)
VALUES
  (1, 1, 8, 12),
  (1, 2, 2, 12),
  (1, 3, 5, 12),
  (1, 4, 0, 90)
ON CONFLICT DO NOTHING;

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

INSERT INTO leave_requests (user_id, leave_type, from_date, to_date, days, reason, status)
VALUES
  (1, 'CL', '2024-09-29', '2024-09-30', 2, 'Leaving for Dussehra', 'Pending'),
  (1, 'PL', '2024-09-05', '2024-09-05', 1, 'Teacher''s day speaking at high school', 'Approved'),
  (1, 'PL', '2024-09-04', '2024-09-04', 1, 'Travelling for teacher''s day', 'Rejected'),
  (1, 'CL', '2024-08-24', '2024-08-26', 3, 'Rakshabandhan Leave', 'Approved'),
  (1, 'PL', '2024-08-10', '2024-08-10', 1, 'Birthday!', 'Approved'),
  (2, 'PL', '2024-08-10', '2024-08-10', 1, 'Birthday!', 'Pending'),
  (3, 'CL', '2024-08-26', '2024-08-29', 3, 'Rakshabandhan Leave', 'Pending'),
  (7, 'PL', '2024-07-20', '2024-07-22', 3, 'EDM', 'Approved'),
  (8, 'PL', '2024-08-24', '2024-09-05', 12, 'Himalay''s Trip', 'Rejected')
ON CONFLICT DO NOTHING;

INSERT INTO attendance (user_id, date, status, arrival, departure, effective_time)
VALUES
  -- User 1 (Atul Nagar) - history
  (1, CURRENT_DATE - INTERVAL '0 days', 'Present', '11:12 AM', '9:53 PM', '10:41'),
  (1, CURRENT_DATE - INTERVAL '1 day',  'Present', '11:13 AM', '6:01 PM', '6:48'),
  (1, CURRENT_DATE - INTERVAL '2 days', 'Present', '11:14 AM', '2:03 PM', '2:49'),
  (1, CURRENT_DATE - INTERVAL '3 days', 'Present', '10:05 AM', '7:15 PM', '9:10'),
  (1, CURRENT_DATE - INTERVAL '4 days', 'Present', '9:58 AM',  '7:20 PM', '9:22'),
  (1, CURRENT_DATE - INTERVAL '7 days', 'Present', '11:00 AM', '6:30 PM', '7:30'),
  (1, CURRENT_DATE - INTERVAL '8 days', 'Present', '10:30 AM', '7:00 PM', '8:30'),
  -- User 2 (Divyansh)
  (2, CURRENT_DATE, 'Present', '10:05 AM', '7:00 PM', '8:55'),
  (2, CURRENT_DATE - INTERVAL '1 day',  'Present', '10:12 AM', '6:45 PM', '8:33'),
  (2, CURRENT_DATE - INTERVAL '2 days', 'WFH',     '9:58 AM',  '6:30 PM', '8:32'),
  (2, CURRENT_DATE - INTERVAL '3 days', 'Present', '10:30 AM', '7:15 PM', '8:45'),
  -- User 3 (Shashank Shukla)
  (3, CURRENT_DATE, 'Leave',   NULL,       NULL,       NULL),
  (3, CURRENT_DATE - INTERVAL '1 day',  'Present', '10:45 AM', '6:55 PM', '8:10'),
  (3, CURRENT_DATE - INTERVAL '2 days', 'Present', '11:00 AM', '7:00 PM', '8:00'),
  (3, CURRENT_DATE - INTERVAL '3 days', 'Absent',   NULL,       NULL,       NULL),
  -- User 4 (Neha)
  (4, CURRENT_DATE, 'Absent',  NULL,       NULL,       NULL),
  (4, CURRENT_DATE - INTERVAL '1 day',  'Present', '10:20 AM', '6:30 PM', '8:10'),
  (4, CURRENT_DATE - INTERVAL '2 days', 'WFH',     '9:50 AM',  '6:00 PM', '8:10'),
  (4, CURRENT_DATE - INTERVAL '3 days', 'Present', '10:10 AM', '7:00 PM', '8:50'),
  -- User 5 (Harsh Bhardwaj)
  (5, CURRENT_DATE, 'WFH',     '10:15 AM', '7:30 PM', '9:15'),
  (5, CURRENT_DATE - INTERVAL '1 day',  'Present', '10:00 AM', '7:00 PM', '9:00'),
  (5, CURRENT_DATE - INTERVAL '2 days', 'Present', '9:55 AM',  '7:10 PM', '9:15'),
  (5, CURRENT_DATE - INTERVAL '3 days', 'WFH',     '10:05 AM', '6:45 PM', '8:40'),
  -- User 6 (Gaurang Binani)
  (6, CURRENT_DATE, 'Present', '9:50 AM',  '6:45 PM', '8:55'),
  (6, CURRENT_DATE - INTERVAL '1 day',  'Present', '10:00 AM', '7:00 PM', '9:00'),
  (6, CURRENT_DATE - INTERVAL '2 days', 'Absent',   NULL,       NULL,       NULL),
  (6, CURRENT_DATE - INTERVAL '3 days', 'Present', '10:20 AM', '7:15 PM', '8:55')
ON CONFLICT DO NOTHING;
