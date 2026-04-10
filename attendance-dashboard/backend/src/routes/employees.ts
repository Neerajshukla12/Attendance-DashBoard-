import { Router, Request, Response } from 'express';
import { getDB } from '../db/database.js';

const router = Router();

// GET /api/employees — list all employees
router.get('/', (_req: Request, res: Response) => {
  try {
    const employees = getDB().prepare('SELECT * FROM employees ORDER BY name').all();
    res.json({ success: true, data: employees });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch employees' });
  }
});

// GET /api/employees/:id — get single employee
router.get('/:id', (req: Request, res: Response) => {
  try {
    const employee = getDB().prepare('SELECT * FROM employees WHERE id = ?').get(req.params.id);
    if (!employee) {
      res.status(404).json({ success: false, message: 'Employee not found' });
      return;
    }
    res.json({ success: true, data: employee });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch employee' });
  }
});

// GET /api/employees/:id/leaves — get employee's leave history
router.get('/:id/leaves', (req: Request, res: Response) => {
  try {
    const leaves = getDB()
      .prepare('SELECT * FROM leave_requests WHERE employee_id = ? ORDER BY applied_on DESC')
      .all(req.params.id);
    res.json({ success: true, data: leaves });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch leave history' });
  }
});

export default router;
