import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import db from '../db.js';
import { authenticate, signToken, AuthUser } from '../middleware/auth.js';

const router = Router();

router.post('/register', (req: Request, res: Response): void => {
  const { name, email, password, role, company } = req.body;

  if (!name || !email || !password || !role) {
    res.status(400).json({ error: 'Missing required fields' });
    return;
  }
  if (!['student', 'company'].includes(role)) {
    res.status(400).json({ error: 'Invalid role' });
    return;
  }

  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (existing) {
    res.status(409).json({ error: 'Email already registered' });
    return;
  }

  const id = Math.random().toString(36).substr(2, 9);
  const passwordHash = bcrypt.hashSync(password, 10);

  db.prepare(
    'INSERT INTO users (id, name, email, password_hash, role, company) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(id, name, email, passwordHash, role, company || null);

  const user: AuthUser = { id, name, email, role, company };
  const token = signToken(user);
  res.status(201).json({ token, user });
});

router.post('/login', (req: Request, res: Response): void => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ error: 'Email and password required' });
    return;
  }

  const row = db.prepare('SELECT id, name, email, password_hash, role, company FROM users WHERE email = ?').get(email) as
    | (AuthUser & { password_hash: string })
    | undefined;

  if (!row || !bcrypt.compareSync(password, row.password_hash)) {
    res.status(401).json({ error: 'Invalid credentials' });
    return;
  }

  const user: AuthUser = { id: row.id, name: row.name, email: row.email, role: row.role, company: row.company };
  const token = signToken(user);
  res.json({ token, user });
});

router.get('/me', authenticate, (req: Request, res: Response): void => {
  res.json({ user: req.user });
});

export default router;
