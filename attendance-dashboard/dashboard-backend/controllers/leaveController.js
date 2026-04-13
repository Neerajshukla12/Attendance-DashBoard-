import pool from '../config/db.js';

export const getWeeklyPattern = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM weekly_leave_pattern ORDER BY day_order');
    if (result.rows.length === 0) {
      return res.json([
        { day: 'Mon', count: 14 }, { day: 'Tue', count: 8 }, { day: 'Wed', count: 5 },
        { day: 'Thu', count: 22 }, { day: 'Fri', count: 35 }, { day: 'Sat', count: 3 },
        { day: 'Sun', count: 2 },
      ]);
    }
    res.json(result.rows);
  } catch (err) {
    console.error('getWeeklyPattern error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getMonthlyStats = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM monthly_leave_stats ORDER BY month_order');
    if (result.rows.length === 0) {
      return res.json([
        { month: 'Jan', count: 8 }, { month: 'Feb', count: 12 }, { month: 'Mar', count: 5 },
        { month: 'Apr', count: 3 }, { month: 'May', count: 7 }, { month: 'Jun', count: 4 },
        { month: 'Jul', count: 6 }, { month: 'Aug', count: 9 }, { month: 'Sep', count: 8 },
        { month: 'Oct', count: 4 }, { month: 'Nov', count: 2 }, { month: 'Dec', count: 1 },
      ]);
    }
    res.json(result.rows);
  } catch (err) {
    console.error('getMonthlyStats error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getConsumedTypes = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM consumed_leave_types WHERE user_id = $1', [1]);
    if (result.rows.length === 0) {
      return res.json({
        total: 15, outOf: 36,
        types: [
          { code: 'PL', name: 'Privilege Leave', used: 8, total: 12 },
          { code: 'CL', name: 'Casual Leave', used: 2, total: 12 },
          { code: 'SL', name: 'Sick Leave', used: 5, total: 12 },
          { code: 'ML', name: 'Maternity Leave', used: 0, total: 0, na: true },
        ],
      });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('getConsumedTypes error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getMyLeaves = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM leaves WHERE user_id = $1 ORDER BY from_date DESC',
      [1]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('getMyLeaves error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getLeaveRequests = async (req, res) => {
  try {
    const pending = await pool.query(
      "SELECT lr.*, u.name, u.role, u.avatar FROM leave_requests lr JOIN users u ON lr.user_id = u.id WHERE lr.status = 'Pending' ORDER BY lr.from_date DESC"
    );
    const history = await pool.query(
      "SELECT lr.*, u.name, u.role, u.avatar FROM leave_requests lr JOIN users u ON lr.user_id = u.id WHERE lr.status != 'Pending' ORDER BY lr.from_date DESC"
    );
    res.json({ pending: pending.rows, history: history.rows });
  } catch (err) {
    console.error('getLeaveRequests error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const applyLeave = async (req, res) => {
  try {
    const { leaveType, fromDate, toDate, reason } = req.body;
    if (!leaveType || !fromDate || !toDate || !reason) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    const result = await pool.query(
      'INSERT INTO leaves (user_id, leave_type, from_date, to_date, reason, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [1, leaveType, fromDate, toDate, reason, 'Pending']
    );
    res.status(201).json({ message: 'Leave applied successfully', leave: result.rows[0] });
  } catch (err) {
    console.error('applyLeave error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
