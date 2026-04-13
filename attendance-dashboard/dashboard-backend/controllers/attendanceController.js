import pool from '../config/db.js';

export const getStatus = async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const result = await pool.query(
      'SELECT * FROM attendance WHERE user_id = $1 AND date = $2',
      [1, today]
    );
    const present = result.rows.length > 0;
    const row = present ? result.rows[0] : null;
    res.json({
      present,
      check_in: row?.arrival || null,
      check_out: row?.departure || null,
      effective_time: row?.effective_time || null,
      status: present ? row.status : 'Absent',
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
    res.json({ present: true, check_in: arrival, check_out: null, effective_time: null, status: 'Present' });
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
        avg_hours: '7h 17mins',
        avg_checkin: '10:33 AM',
        on_time_arrival: '98.56%',
        avg_checkout: '6:45 PM',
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
