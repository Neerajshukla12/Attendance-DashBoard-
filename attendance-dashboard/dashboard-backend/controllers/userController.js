import pool from '../config/db.js';

const FALLBACK_USER = {
  id: 1,
  name: 'Neeraj',
  email: 'neeraj@neecorp.io',
  role: 'Senior React Developer',
  avatar: 'NR',
  pending_leaves: 2,
};

export const getUser = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [1]);
    if (result.rows.length === 0) return res.json(FALLBACK_USER);
    res.json(result.rows[0]);
  } catch (err) {
    console.error('getUser error (DB unavailable, using fallback):', err.message);
    res.json(FALLBACK_USER);
  }
};
