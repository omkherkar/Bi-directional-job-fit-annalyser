import { Router, Request, Response } from 'express';
import db from '../db.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const router = Router();

router.get('/', authenticate, requireRole('admin'), (_req: Request, res: Response): void => {
  const users = db.prepare('SELECT id, name, email, role, company, created_at FROM users').all();
  res.json(users);
});

router.delete('/:id', authenticate, requireRole('admin'), (req: Request, res: Response): void => {
  const { id } = req.params;
  const result = db.prepare('DELETE FROM users WHERE id = ?').run(id);
  if (result.changes === 0) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  res.json({ success: true });
});

export default router;
