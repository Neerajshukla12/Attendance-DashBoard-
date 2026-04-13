import pool from '../config/db.js';

export const getUser = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [1]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('getUser error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
