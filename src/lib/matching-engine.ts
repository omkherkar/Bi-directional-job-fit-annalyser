// TF-IDF + Cosine Similarity matching engine (client-side)

export interface MatchResult {
  score: number; // 0-100
  matchedSkills: string[];
  missingSkills: string[];
  suggestions: string[];
}

// Common stopwords to filter
const STOPWORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
  'of', 'with', 'by', 'from', 'is', 'are', 'was', 'were', 'be', 'been',
  'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
  'could', 'should', 'may', 'might', 'can', 'shall', 'it', 'its', 'this',
  'that', 'these', 'those', 'i', 'me', 'my', 'we', 'our', 'you', 'your',
  'he', 'she', 'they', 'them', 'their', 'not', 'no', 'nor', 'as', 'if',
  'then', 'than', 'so', 'up', 'out', 'about', 'into', 'over', 'after',
  'above', 'below', 'between', 'under', 'again', 'further', 'once',
  'here', 'there', 'when', 'where', 'why', 'how', 'all', 'each', 'every',
  'both', 'few', 'more', 'most', 'other', 'some', 'such', 'only', 'own',
  'same', 'also', 'just', 'because', 'until', 'while', 'during', 'before',
  'after', 'what', 'which', 'who', 'whom', 'very', 'too', 'etc', 'per',
]);

// Common tech skills dictionary for extraction
const SKILL_PATTERNS: string[] = [
  'javascript', 'typescript', 'python', 'java', 'c\\+\\+', 'c#', 'ruby', 'go', 'rust', 'swift',
  'kotlin', 'php', 'scala', 'r', 'matlab', 'sql', 'nosql', 'html', 'css', 'sass', 'less',
  'react', 'angular', 'vue', 'svelte', 'next\\.?js', 'nuxt', 'node\\.?js', 'express',
  'django', 'flask', 'spring', 'fastapi', 'rails', 'laravel', 'asp\\.net',
  'mongodb', 'postgresql', 'mysql', 'redis', 'elasticsearch', 'dynamodb', 'firebase',
  'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'terraform', 'jenkins', 'ci/cd',
  'git', 'github', 'gitlab', 'bitbucket', 'jira', 'agile', 'scrum',
  'machine learning', 'deep learning', 'nlp', 'natural language processing',
  'computer vision', 'tensorflow', 'pytorch', 'scikit-learn', 'keras', 'pandas', 'numpy',
  'data science', 'data analysis', 'data engineering', 'etl', 'spark', 'hadoop',
  'rest', 'graphql', 'grpc', 'microservices', 'api', 'oauth', 'jwt',
  'linux', 'bash', 'powershell', 'networking', 'security', 'encryption',
  'figma', 'sketch', 'adobe', 'photoshop', 'illustrator', 'ui/ux', 'ux design',
  'tailwind', 'bootstrap', 'material ui', 'styled components',
  'testing', 'jest', 'cypress', 'selenium', 'unit testing', 'integration testing',
  'communication', 'leadership', 'teamwork', 'problem solving', 'critical thinking',
  'project management', 'time management', 'presentation',
  'excel', 'power bi', 'tableau', 'looker',
  'blockchain', 'web3', 'solidity', 'smart contracts',
  'devops', 'sre', 'monitoring', 'logging', 'observability',
  'mobile', 'android', 'ios', 'react native', 'flutter', 'xamarin',
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#./\s-]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 1 && !STOPWORDS.has(word));
}

function extractSkills(text: string): string[] {
  const lowerText = text.toLowerCase();
  const found: string[] = [];
  
  for (const pattern of SKILL_PATTERNS) {
    const regex = new RegExp(`\\b${pattern}\\b`, 'i');
    if (regex.test(lowerText)) {
      const match = lowerText.match(regex);
      if (match) {
        found.push(match[0].replace(/\\./, '.'));
      }
    }
  }
  
  return [...new Set(found)];
}

function computeTFIDF(docs: string[][]): Map<string, number[]> {
  const N = docs.length;
  const allTerms = new Set<string>();
  docs.forEach(doc => doc.forEach(term => allTerms.add(term)));
  
  const tfidf = new Map<string, number[]>();
  
  for (const term of allTerms) {
    const df = docs.filter(doc => doc.includes(term)).length;
    const idf = Math.log(N / df);
    
    const scores = docs.map(doc => {
      const tf = doc.filter(t => t === term).length / doc.length;
      return tf * idf;
    });
    
    tfidf.set(term, scores);
  }
  
  return tfidf;
}

function cosineSimilarity(vecA: number[], vecB: number[]): number {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += (vecA[i] || 0) * (vecB[i] || 0);
    normA += (vecA[i] || 0) ** 2;
    normB += (vecB[i] || 0) ** 2;
  }
  
  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

const SKILL_SUGGESTIONS: Record<string, string> = {
  'react': 'Take a React course on Udemy or build projects on Frontend Mentor',
  'python': 'Practice Python on LeetCode and build automation scripts',
  'javascript': 'Complete JavaScript30 challenge by Wes Bos',
  'typescript': 'Convert an existing JS project to TypeScript',
  'node.js': 'Build REST APIs with Express.js tutorials',
  'sql': 'Practice SQL on HackerRank and SQLZoo',
  'docker': 'Containerize your existing projects with Docker',
  'aws': 'Get AWS Cloud Practitioner certification',
  'machine learning': 'Complete Andrew Ng\'s ML course on Coursera',
  'git': 'Contribute to open-source projects on GitHub',
  'testing': 'Add unit tests to your existing projects',
  'agile': 'Get Scrum Master certification or join an Agile team',
  'ci/cd': 'Set up GitHub Actions for your projects',
  'kubernetes': 'Learn K8s basics with Minikube tutorials',
  'graphql': 'Build a GraphQL API with Apollo Server',
  'mongodb': 'Build a CRUD app with MongoDB Atlas',
  'redis': 'Add caching to an existing project with Redis',
  'data science': 'Complete IBM Data Science Professional Certificate',
  'deep learning': 'Take fast.ai deep learning course',
  'flutter': 'Build a cross-platform mobile app with Flutter',
};

function getSuggestion(skill: string): string {
  const lower = skill.toLowerCase();
  return SKILL_SUGGESTIONS[lower] || `Learn ${skill} through online courses and hands-on projects`;
}

export function matchResumeToJob(resumeText: string, jobDescription: string): MatchResult {
  const resumeTokens = tokenize(resumeText);
  const jdTokens = tokenize(jobDescription);
  
  // TF-IDF + Cosine Similarity
  const tfidf = computeTFIDF([resumeTokens, jdTokens]);
  const resumeVec: number[] = [];
  const jdVec: number[] = [];
  
  for (const [, scores] of tfidf) {
    resumeVec.push(scores[0]);
    jdVec.push(scores[1]);
  }
  
  const similarity = cosineSimilarity(resumeVec, jdVec);
  
  // Skill-based analysis
  const resumeSkills = extractSkills(resumeText);
  const jdSkills = extractSkills(jobDescription);
  
  const matchedSkills = resumeSkills.filter(s => 
    jdSkills.some(js => js.toLowerCase() === s.toLowerCase())
  );
  const missingSkills = jdSkills.filter(s => 
    !resumeSkills.some(rs => rs.toLowerCase() === s.toLowerCase())
  );
  
  // Weighted score: 60% TF-IDF similarity + 40% skill match
  const skillMatchRatio = jdSkills.length > 0 ? matchedSkills.length / jdSkills.length : 0;
  const rawScore = (similarity * 0.6 + skillMatchRatio * 0.4) * 100;
  const score = Math.min(Math.round(rawScore * 1.2), 100); // slight boost for display
  
  const suggestions = missingSkills.slice(0, 5).map(skill => 
    `**${skill}**: ${getSuggestion(skill)}`
  );
  
  return {
    score,
    matchedSkills,
    missingSkills,
    suggestions,
  };
}

export function getScoreColor(score: number): 'high' | 'medium' | 'low' {
  if (score >= 70) return 'high';
  if (score >= 40) return 'medium';
  return 'low';
}

export function getScoreLabel(score: number): string {
  if (score >= 80) return 'Excellent Match';
  if (score >= 60) return 'Good Match';
  if (score >= 40) return 'Fair Match';
  return 'Needs Improvement';
}
