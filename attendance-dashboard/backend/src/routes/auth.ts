import { Router, Request, Response } from 'express';
import { body } from 'express-validator';
import { getDB } from '../db/database.js';
import { validate } from '../middleware/validate.js';

const router = Router();

// POST /api/auth/login — simple email-based login (no password for now)
router.post('/login',
  [body('email').isEmail().withMessage('Valid email is required')],
  validate,
  (req: Request, res: Response) => {
    try {
      const { email } = req.body;
      const employee = getDB().prepare('SELECT * FROM employees WHERE email = ?').get(email) as any;
      if (!employee) {
        res.status(401).json({ success: false, message: 'Employee not found' });
        return;
      }
      res.json({
        success: true,
        data: {
          id: employee.id,
          name: employee.name,
          email: employee.email,
          role: employee.role,
          department: employee.department,
          avatar: employee.avatar,
        },
        message: 'Login successful',
      });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Login failed' });
    }
  }
);

// GET /api/auth/me/:id — get current user profile
router.get('/me/:id', (req: Request, res: Response) => {
  try {
    const employee = getDB().prepare('SELECT id,name,email,role,department,position,avatar FROM employees WHERE id = ?').get(req.params.id);
    if (!employee) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }
    res.json({ success: true, data: employee });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch profile' });
  }
});

export default router;
