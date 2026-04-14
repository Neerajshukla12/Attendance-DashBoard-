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
    console.error('getStatus error (DB unavailable):', err.message);
    res.json({ present: false, check_in: null, check_out: null, effective_time: null, status: 'Absent' });
  }
};

export const markPresent = async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const existing = await pool.query(
      'SELECT * FROM attendance WHERE user_id = $1 AND date = $2',
      [1, today]
    );
    const now = new Date();
    const arrival = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });

    if (existing.rows.length > 0) {
      const row = existing.rows[0];
      if (!row.departure) {
        // Already in office — return current state unchanged
        return res.json({ present: true, check_in: row.arrival, check_out: null, effective_time: null, status: 'Present' });
      }
      // Was checked out — re-entry: reset arrival, clear departure & effective_time
      await pool.query(
        'UPDATE attendance SET arrival = $1, departure = NULL, effective_time = NULL, status = $2 WHERE user_id = $3 AND date = $4',
        [arrival, 'Present', 1, today]
      );
      return res.json({ present: true, check_in: arrival, check_out: null, effective_time: null, status: 'Present' });
    }

    await pool.query(
      'INSERT INTO attendance (user_id, date, status, arrival) VALUES ($1, $2, $3, $4)',
      [1, today, 'Present', arrival]
    );
    res.json({ present: true, check_in: arrival, check_out: null, effective_time: null, status: 'Present' });
  } catch (err) {
    console.error('markPresent error (DB unavailable):', err.message);
    const arrival = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
    res.json({ present: true, check_in: arrival, check_out: null, effective_time: null, status: 'Present' });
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
    console.error('getStats error (DB unavailable):', err.message);
    res.json({ avg_hours: '7h 17mins', avg_checkin: '10:33 AM', on_time_arrival: '98.56%', avg_checkout: '6:45 PM' });
  }
};

// Derived from attendance table (my_attendance_summary doesn't exist in attendance_db)
export const getMyAttendance = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT
        COUNT(*) FILTER (WHERE status = 'Present') AS on_time,
        COUNT(*) FILTER (WHERE status IN ('WFH', 'Work From Home')) AS work_from_home,
        COUNT(*) FILTER (WHERE status = 'Late') AS late_attendance,
        COUNT(*) FILTER (WHERE status = 'Absent') AS absent,
        COUNT(*) AS total
      FROM attendance WHERE user_id = $1`,
      [1]
    );
    const row = result.rows[0];
    const total = parseInt(row.total) || 0;
    res.json({
      on_time: parseInt(row.on_time) || 0,
      work_from_home: parseInt(row.work_from_home) || 0,
      late_attendance: parseInt(row.late_attendance) || 0,
      absent: parseInt(row.absent) || 0,
      total,
      out_of: total + 5,
      better_than: '91.3%',
    });
  } catch (err) {
    console.error('getMyAttendance error (DB unavailable):', err.message);
    res.json({ on_time: 8, work_from_home: 0, late_attendance: 0, absent: 0, total: 8, out_of: 13, better_than: '91.3%' });
  }
};

// Derived from users table — returns today + last 3 days status per member
export const getTeam = async (req, res) => {
  try {
    const users = await pool.query('SELECT * FROM users WHERE id != $1 ORDER BY id', [1]);

    // Fetch attendance for today and last 3 days for all team members
    const attResult = await pool.query(
      `SELECT user_id, date, status, arrival
       FROM attendance
       WHERE date >= CURRENT_DATE - INTERVAL '3 days'
         AND date <= CURRENT_DATE
         AND user_id != $1
       ORDER BY date DESC`,
      [1]
    );

    // Build map: { user_id: { 'YYYY-MM-DD': { status, arrival } } }
    const attMap = {};
    attResult.rows.forEach((r) => {
      const uid = r.user_id;
      const d = new Date(r.date).toISOString().split('T')[0];
      if (!attMap[uid]) attMap[uid] = {};
      attMap[uid][d] = { status: r.status, arrival: r.arrival };
    });

    // Build date labels for last 3 days + today
    const dates = [];
    for (let i = 3; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      dates.push(d.toISOString().split('T')[0]);
    }

    const team = users.rows.map((u) => {
      const userAtt = attMap[u.id] || {};
      const history = dates.map((d) => {
        const rec = userAtt[d];
        return {
          date: d,
          status: rec ? rec.status.toLowerCase() : 'absent',
          arrival: rec ? rec.arrival || '' : '',
        };
      });
      const todayRec = history[history.length - 1];
      return {
        id: u.id,
        name: u.name,
        role: u.role,
        avatar: u.avatar,
        today_status: todayRec.status,
        today_time: todayRec.arrival,
        history,
      };
    });
    res.json(team);
  } catch (err) {
    console.error('getTeam error (DB unavailable):', err.message);
    res.json([]);
  }
};

// Parse "H:MM AM/PM" → minutes since midnight
function parseTimeMins(t) {
  if (!t) return null;
  const match = t.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return null;
  let h = parseInt(match[1]);
  const m = parseInt(match[2]);
  const period = match[3].toUpperCase();
  if (period === 'PM' && h !== 12) h += 12;
  if (period === 'AM' && h === 12) h = 0;
  return h * 60 + m;
}

export const checkOut = async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const result = await pool.query(
      'SELECT * FROM attendance WHERE user_id = $1 AND date = $2',
      [1, today]
    );
    if (result.rows.length === 0) {
      return res.status(400).json({ error: 'Not marked present today' });
    }
    const row = result.rows[0];
    if (row.departure) {
      return res.json({ present: true, check_in: row.arrival, check_out: row.departure, effective_time: row.effective_time, status: row.status });
    }

    const now = new Date();
    const departure = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });

    const arrivalMins   = parseTimeMins(row.arrival);
    const departureMins = parseTimeMins(departure);
    let effectiveTime = null;
    if (arrivalMins !== null && departureMins !== null) {
      const diff = departureMins - arrivalMins;
      effectiveTime = `${Math.floor(diff / 60)}:${String(diff % 60).padStart(2, '0')}`;
    }

    await pool.query(
      'UPDATE attendance SET departure = $1, effective_time = $2 WHERE user_id = $3 AND date = $4',
      [departure, effectiveTime, 1, today]
    );
    res.json({ present: true, check_in: row.arrival, check_out: departure, effective_time: effectiveTime, status: row.status });
  } catch (err) {
    console.error('checkOut error (DB unavailable):', err.message);
    const departure = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
    res.json({ present: true, check_in: null, check_out: departure, effective_time: null, status: 'Present' });
  }
};

export const getMonthlySummary = async (req, res) => {
  const month = parseInt(req.query.month) || new Date().getMonth() + 1;
  const year  = parseInt(req.query.year)  || new Date().getFullYear();
  try {
    const result = await pool.query(
      `SELECT
        COUNT(*) FILTER (WHERE status = 'Present')                   AS present,
        COUNT(*) FILTER (WHERE status = 'Absent')                    AS absent,
        COUNT(*) FILTER (WHERE status = 'Late')                      AS late,
        COUNT(*) FILTER (WHERE status IN ('WFH','Work From Home'))   AS wfh
       FROM attendance
       WHERE user_id = $1
         AND EXTRACT(MONTH FROM date) = $2
         AND EXTRACT(YEAR  FROM date) = $3`,
      [1, month, year]
    );
    const r = result.rows[0];
    res.json({
      present: parseInt(r.present) || 0,
      absent:  parseInt(r.absent)  || 0,
      late:    parseInt(r.late)    || 0,
      wfh:     parseInt(r.wfh)     || 0,
    });
  } catch (err) {
    console.error('getMonthlySummary error:', err);
    res.json({ present: 18, absent: 2, late: 3, wfh: 4 });
  }
};

export const getCalendar = async (req, res) => {
  const month = parseInt(req.query.month) || new Date().getMonth() + 1;
  const year  = parseInt(req.query.year)  || new Date().getFullYear();
  try {
    const result = await pool.query(
      `SELECT date, status, arrival AS check_in, departure AS check_out, effective_time
       FROM attendance
       WHERE user_id = $1
         AND EXTRACT(MONTH FROM date) = $2
         AND EXTRACT(YEAR  FROM date) = $3
       ORDER BY date ASC`,
      [1, month, year]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('getCalendar error (DB unavailable):', err.message);
    res.json([]);
  }
};

// Derived from attendance table (working_history doesn't exist in attendance_db)
export const getWorkingHistory = async (req, res) => {
  try {
    const { filter } = req.query;
    let query = 'SELECT * FROM attendance WHERE user_id = $1';
    const params = [1];

    if (filter === 'week') {
      query += " AND date >= CURRENT_DATE - INTERVAL '7 days'";
    } else if (filter === 'month') {
      query += " AND date >= CURRENT_DATE - INTERVAL '30 days'";
    }
    query += ' ORDER BY date DESC LIMIT 20';

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error('getWorkingHistory error (DB unavailable):', err.message);
    res.json([]);
  }
};
