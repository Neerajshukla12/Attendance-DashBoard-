import { Router, Request, Response } from 'express';
import { body } from 'express-validator';
import { getDB } from '../db/database.js';
import { validate } from '../middleware/validate.js';
import { randomUUID } from 'crypto';

const router = Router();

// GET /api/leaves — list all leave requests
router.get('/', (req: Request, res: Response) => {
  try {
    const { status, department, employee_id } = req.query;
    let query = 'SELECT * FROM leave_requests WHERE 1=1';
    const params: string[] = [];

    if (status) { query += ' AND status = ?'; params.push(status as string); }
    if (department) { query += ' AND department = ?'; params.push(department as string); }
    if (employee_id) { query += ' AND employee_id = ?'; params.push(employee_id as string); }

    query += ' ORDER BY applied_on DESC';
    const leaves = getDB().prepare(query).all(...params);
    res.json({ success: true, data: leaves, total: leaves.length });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch leave requests' });
  }
});

// GET /api/leaves/summary — dashboard summary stats
router.get('/summary', (_req: Request, res: Response) => {
  try {
    const db = getDB();
    const total = (db.prepare('SELECT COUNT(*) as c FROM leave_requests').get() as { c: number }).c;
    const approved = (db.prepare("SELECT COUNT(*) as c FROM leave_requests WHERE status='Approved'").get() as { c: number }).c;
    const pending = (db.prepare("SELECT COUNT(*) as c FROM leave_requests WHERE status='Pending'").get() as { c: number }).c;
    const rejected = (db.prepare("SELECT COUNT(*) as c FROM leave_requests WHERE status='Rejected'").get() as { c: number }).c;
    res.json({ success: true, data: { total, approved, pending, rejected } });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch summary' });
  }
});

// GET /api/leaves/:id — single leave request
router.get('/:id', (req: Request, res: Response) => {
  try {
    const leave = getDB().prepare('SELECT * FROM leave_requests WHERE id = ?').get(req.params.id);
    if (!leave) {
      res.status(404).json({ success: false, message: 'Leave request not found' });
      return;
    }
    res.json({ success: true, data: leave });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch leave request' });
  }
});

// POST /api/leaves — apply for leave
router.post('/',
  [
    body('employeeId').notEmpty().withMessage('Employee ID is required'),
    body('leaveType').isIn(['Sick Leave', 'Casual Leave', 'Paid Leave', 'Unpaid Leave', 'Maternity Leave', 'Paternity Leave']).withMessage('Invalid leave type'),
    body('fromDate').isDate().withMessage('Valid from date is required'),
    body('toDate').isDate().withMessage('Valid to date is required'),
    body('reason').isLength({ min: 10 }).withMessage('Reason must be at least 10 characters'),
  ],
  validate,
  (req: Request, res: Response) => {
    try {
      const { employeeId, leaveType, fromDate, toDate, reason } = req.body;
      const employee = getDB().prepare('SELECT * FROM employees WHERE id = ?').get(employeeId) as any;
      if (!employee) {
        res.status(404).json({ success: false, message: 'Employee not found' });
        return;
      }
      const days = Math.ceil((new Date(toDate).getTime() - new Date(fromDate).getTime()) / 86400000) + 1;
      if (days <= 0) {
        res.status(400).json({ success: false, message: 'To date must be after from date' });
        return;
      }
      const id = `LR${randomUUID().slice(0, 6).toUpperCase()}`;
      getDB().prepare(`
        INSERT INTO leave_requests (id, employee_id, employee_name, employee_avatar, department, leave_type, from_date, to_date, days, reason, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending')
      `).run(id, employeeId, employee.name, employee.avatar, employee.department, leaveType, fromDate, toDate, days, reason);

      const created = getDB().prepare('SELECT * FROM leave_requests WHERE id = ?').get(id);
      res.status(201).json({ success: true, data: created, message: 'Leave request submitted successfully' });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to submit leave request' });
    }
  }
);

// PATCH /api/leaves/:id/status — approve or reject
router.patch('/:id/status',
  [body('status').isIn(['Approved', 'Rejected']).withMessage('Status must be Approved or Rejected')],
  validate,
  (req: Request, res: Response) => {
    try {
      const { status } = req.body;
      const result = getDB().prepare('UPDATE leave_requests SET status = ? WHERE id = ?').run(status, req.params.id);
      if (result.changes === 0) {
        res.status(404).json({ success: false, message: 'Leave request not found' });
        return;
      }
      const updated = getDB().prepare('SELECT * FROM leave_requests WHERE id = ?').get(req.params.id);
      res.json({ success: true, data: updated, message: `Leave request ${status.toLowerCase()} successfully` });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to update leave status' });
    }
  }
);

// DELETE /api/leaves/:id — delete a leave request
router.delete('/:id', (req: Request, res: Response) => {
  try {
    const result = getDB().prepare('DELETE FROM leave_requests WHERE id = ?').run(req.params.id);
    if (result.changes === 0) {
      res.status(404).json({ success: false, message: 'Leave request not found' });
      return;
    }
    res.json({ success: true, message: 'Leave request deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to delete leave request' });
  }
});

export default router;
