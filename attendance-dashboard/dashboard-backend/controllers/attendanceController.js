import pool from '../config/db.js';

export const getStatus = async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const result = await pool.query(
      'SELECT * FROM attendance WHERE user_id = $1 AND date = $2',
      [1, today]
    );
    const marked = result.rows.length > 0;
    const now = new Date();
    const deadline = new Date();
    deadline.setHours(10, 0, 0, 0);
    const timeLeftMs = Math.max(0, deadline - now);
    const mins = Math.floor(timeLeftMs / 60000);
    const secs = Math.floor((timeLeftMs % 60000) / 1000);
    res.json({
      marked,
      status: marked ? result.rows[0].status : 'Absent',
      timeLeft: `${mins}m ${secs}s`,
      percentage: marked ? 78 : 33,
      label: marked ? 'GOOD' : 'BAD',
    });
  } catch (err) {
    console.error('getStatus error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const markPresent = async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const existing = await pool.query(
      'SELECT * FROM attendance WHERE user_id = $1 AND date = $2',
      [1, today]
    );
    if (existing.rows.length > 0) {
      return res.json({ message: 'Already marked present', status: 'Present' });
    }
    const now = new Date();
    const arrival = now.toTimeString().slice(0, 5);
    await pool.query(
      'INSERT INTO attendance (user_id, date, status, arrival, departure, effective_time) VALUES ($1, $2, $3, $4, $5, $6)',
      [1, today, 'Present', arrival, null, null]
    );
    res.json({ message: 'Marked present successfully', status: 'Present' });
  } catch (err) {
    console.error('markPresent error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getStats = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM attendance_stats WHERE user_id = $1', [1]);
    if (result.rows.length === 0) {
      return res.json({
        avgHours: '7h 17mins',
        avgCheckin: '10:33 AM',
        onTimeArrival: '98.56%',
        avgCheckout: '10:33 AM',
      });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('getStats error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getMyAttendance = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM my_attendance_summary WHERE user_id = $1', [1]);
    if (result.rows.length === 0) {
      return res.json({
        onTime: 1031, workFromHome: 191, lateAttendance: 212, absent: 66,
        total: 1434, outOf: 1500, betterThan: '91.3%',
      });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('getMyAttendance error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getTeam = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM team_members ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    console.error('getTeam error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getWorkingHistory = async (req, res) => {
  try {
    const { filter } = req.query;
    let query = 'SELECT * FROM working_history WHERE user_id = $1';
    const params = [1];

    if (filter === 'week') {
      query += ' AND date >= CURRENT_DATE - INTERVAL \'7 days\'';
    } else if (filter === 'month') {
      query += ' AND date >= CURRENT_DATE - INTERVAL \'30 days\'';
    }
    query += ' ORDER BY date DESC LIMIT 20';

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error('getWorkingHistory error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
