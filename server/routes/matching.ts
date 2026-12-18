import { Router, Request, Response } from 'express';
import db from '../db.js';
import { authenticate, requireRole } from '../middleware/auth.js';
import { matchResumeToJob } from '../matching-engine.js';

const router = Router();

// Student: match their resume against all jobs
router.get('/jobs', authenticate, requireRole('student'), (req: Request, res: Response): void => {
  const user = req.user!;

  const resume = db.prepare('SELECT * FROM resumes WHERE user_id = ?').get(user.id) as any | undefined;
  if (!resume) {
    res.json([]);
    return;
  }

  const jobs = db.prepare('SELECT * FROM jobs ORDER BY posted_at DESC').all() as any[];

  const results = jobs.map(job => {
    const match = matchResumeToJob(resume.text, job.description);
    return {
      job: {
        id: job.id,
        companyId: job.company_id,
        companyName: job.company_name,
        title: job.title,
        description: job.description,
        location: job.location,
        type: job.type,
        skills: JSON.parse(job.skills),
        postedAt: job.posted_at,
      },
      match,
    };
  });

  results.sort((a, b) => b.match.score - a.match.score);
  res.json(results);
});

// Company: match all resumes against a specific job
router.get('/candidates/:jobId', authenticate, requireRole('company', 'admin'), (req: Request, res: Response): void => {
  const { jobId } = req.params;

  const job = db.prepare('SELECT * FROM jobs WHERE id = ?').get(jobId) as any | undefined;
  if (!job) {
    res.status(404).json({ error: 'Job not found' });
    return;
  }

  const resumes = db.prepare('SELECT * FROM resumes').all() as any[];

  const results = resumes.map(resume => {
    const match = matchResumeToJob(resume.text, job.description);
    return {
      resume: {
        id: resume.id,
        userId: resume.user_id,
        userName: resume.user_name,
        text: resume.text,
        fileName: resume.file_name,
        uploadedAt: resume.uploaded_at,
      },
      match,
    };
  });

  results.sort((a, b) => b.match.score - a.match.score);
  res.json(results);
});

export default router;
