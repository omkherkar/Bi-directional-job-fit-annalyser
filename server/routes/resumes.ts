import { Router, Request, Response } from 'express';
import db from '../db.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const router = Router();

router.get('/', authenticate, (req: Request, res: Response): void => {
  const user = req.user!;
  let rows;
  if (user.role === 'student') {
    rows = db.prepare('SELECT * FROM resumes WHERE user_id = ?').all(user.id);
  } else {
    rows = db.prepare('SELECT * FROM resumes').all();
  }
  const parsed = (rows as any[]).map(r => ({
    id: r.id,
    userId: r.user_id,
    userName: r.user_name,
    text: r.text,
    fileName: r.file_name,
    uploadedAt: r.uploaded_at,
  }));
  res.json(parsed);
});

router.get('/mine', authenticate, requireRole('student'), (req: Request, res: Response): void => {
  const user = req.user!;
  const row = db.prepare('SELECT * FROM resumes WHERE user_id = ?').get(user.id) as any | undefined;
  if (!row) {
    res.json(null);
    return;
  }
  res.json({
    id: row.id,
    userId: row.user_id,
    userName: row.user_name,
    text: row.text,
    fileName: row.file_name,
    uploadedAt: row.uploaded_at,
  });
});

router.post('/', authenticate, requireRole('student'), (req: Request, res: Response): void => {
  const { text, fileName } = req.body;
  const user = req.user!;

  if (!text || !fileName) {
    res.status(400).json({ error: 'Missing required fields' });
    return;
  }

  // Upsert: delete existing resume for this user, then insert
  db.prepare('DELETE FROM resumes WHERE user_id = ?').run(user.id);

  const id = Math.random().toString(36).substr(2, 9);
  const uploadedAt = new Date().toISOString().split('T')[0];

  db.prepare(
    'INSERT INTO resumes (id, user_id, user_name, text, file_name, uploaded_at) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(id, user.id, user.name, text, fileName, uploadedAt);

  res.status(201).json({
    id, userId: user.id, userName: user.name, text, fileName, uploadedAt,
  });
});

export default router;
