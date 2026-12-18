import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, 'matchiq.db');

const db = new Database(dbPath);

// Enable WAL mode and foreign keys
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL CHECK(role IN ('student','company','admin')),
    company TEXT,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS resumes (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    user_name TEXT NOT NULL,
    text TEXT NOT NULL,
    file_name TEXT NOT NULL,
    uploaded_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS jobs (
    id TEXT PRIMARY KEY,
    company_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    company_name TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    location TEXT NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('Full-time','Part-time','Internship','Contract')),
    skills TEXT DEFAULT '[]',
    posted_at TEXT NOT NULL
  );
`);

// Seed demo data if empty
const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get() as { count: number };

if (userCount.count === 0) {
  const hash = bcrypt.hashSync('demo', 10);

  const insertUser = db.prepare(
    'INSERT INTO users (id, name, email, password_hash, role, company) VALUES (?, ?, ?, ?, ?, ?)'
  );
  insertUser.run('1', 'Alex Student', 'student@demo.com', hash, 'student', null);
  insertUser.run('2', 'TechCorp HR', 'company@demo.com', hash, 'company', 'TechCorp');
  insertUser.run('3', 'Admin', 'admin@demo.com', hash, 'admin', null);

  const insertJob = db.prepare(
    'INSERT INTO jobs (id, company_id, company_name, title, description, location, type, skills, posted_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
  );
  insertJob.run(
    'j1', '2', 'TechCorp', 'Full Stack Developer',
    'We are looking for a Full Stack Developer with experience in React, Node.js, TypeScript, and PostgreSQL. You should have strong knowledge of REST APIs, Git, Docker, and CI/CD pipelines. Experience with AWS or cloud platforms is a plus. Good communication and teamwork skills required. Agile methodology experience preferred.',
    'Bangalore, India', 'Full-time',
    JSON.stringify(['react', 'node.js', 'typescript', 'postgresql', 'docker', 'aws', 'git', 'agile']),
    '2026-02-20'
  );
  insertJob.run(
    'j2', '2', 'TechCorp', 'ML Engineer Intern',
    'Looking for an ML Engineer Intern with Python, machine learning, deep learning, NLP, and data science skills. Experience with TensorFlow or PyTorch required. Knowledge of pandas, numpy, and scikit-learn preferred. SQL knowledge for data analysis. Good problem solving and communication skills needed.',
    'Remote', 'Internship',
    JSON.stringify(['python', 'machine learning', 'deep learning', 'nlp', 'tensorflow', 'pytorch', 'pandas', 'numpy', 'sql']),
    '2026-02-18'
  );
  insertJob.run(
    'j3', '2', 'TechCorp', 'Frontend Developer',
    'Seeking a Frontend Developer skilled in React, TypeScript, JavaScript, HTML, CSS, Tailwind, and testing. Experience with Figma and UI/UX design is valued. Knowledge of Git, REST APIs, and performance optimization. Strong communication and presentation skills.',
    'Hyderabad, India', 'Full-time',
    JSON.stringify(['react', 'typescript', 'javascript', 'html', 'css', 'tailwind', 'testing', 'figma', 'git']),
    '2026-02-15'
  );

  const insertResume = db.prepare(
    'INSERT INTO resumes (id, user_id, user_name, text, file_name, uploaded_at) VALUES (?, ?, ?, ?, ?, ?)'
  );
  insertResume.run(
    'r1', '1', 'Alex Student',
    'Alex Student - Software Developer\n\nSkills: JavaScript, TypeScript, React, Node.js, Python, HTML, CSS, Git, MongoDB, REST APIs, Express, Docker\n\nExperience:\n- Built a full-stack e-commerce application using React and Node.js\n- Developed REST APIs with Express.js and MongoDB\n- Implemented CI/CD pipeline using GitHub Actions\n- Participated in Agile development sprints\n\nEducation: B.Tech Computer Science, 2026\n\nProjects:\n- Chat Application using WebSocket and React\n- Portfolio website with React and Tailwind CSS\n- Weather dashboard with API integration\n\nCertifications: AWS Cloud Practitioner, Meta Front-End Developer',
    'alex_resume.pdf', '2026-02-19'
  );

  console.log('Database seeded with demo data.');
}

export default db;
