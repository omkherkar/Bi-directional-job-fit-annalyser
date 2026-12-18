import { Router, Request, Response } from 'express';
import db from '../db.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const router = Router();

router.get('/', authenticate, (req: Request, res: Response): void => {
  const { companyId } = req.query;
  let jobs;
  if (companyId) {
    jobs = db.prepare('SELECT * FROM jobs WHERE company_id = ? ORDER BY posted_at DESC').all(companyId);
  } else {
    jobs = db.prepare('SELECT * FROM jobs ORDER BY posted_at DESC').all();
  }
  // Parse skills JSON
  const parsed = (jobs as any[]).map(j => ({
    id: j.id,
    companyId: j.company_id,
    companyName: j.company_name,
    title: j.title,
    description: j.description,
    location: j.location,
    type: j.type,
    skills: JSON.parse(j.skills),
    postedAt: j.posted_at,
  }));
  res.json(parsed);
});

router.post('/', authenticate, requireRole('company'), (req: Request, res: Response): void => {
  const { title, description, location, type, skills } = req.body;
  const user = req.user!;

  if (!title || !description || !location || !type) {
    res.status(400).json({ error: 'Missing required fields' });
    return;
  }

  const id = Math.random().toString(36).substr(2, 9);
  const postedAt = new Date().toISOString().split('T')[0];

  db.prepare(
    'INSERT INTO jobs (id, company_id, company_name, title, description, location, type, skills, posted_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
  ).run(id, user.id, user.company || user.name, title, description, location, type, JSON.stringify(skills || []), postedAt);

  res.status(201).json({
    id, companyId: user.id, companyName: user.company || user.name,
    title, description, location, type, skills: skills || [], postedAt,
  });
});

router.delete('/:id', authenticate, (req: Request, res: Response): void => {
  const { id } = req.params;
  const user = req.user!;

  const job = db.prepare('SELECT company_id FROM jobs WHERE id = ?').get(id) as { company_id: string } | undefined;
  if (!job) {
    res.status(404).json({ error: 'Job not found' });
    return;
  }
  if (user.role !== 'admin' && job.company_id !== user.id) {
    res.status(403).json({ error: 'Forbidden' });
    return;
  }

  db.prepare('DELETE FROM jobs WHERE id = ?').run(id);
  res.json({ success: true });
});

export default router;
