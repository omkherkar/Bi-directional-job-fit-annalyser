import DashboardLayout from '@/components/DashboardLayout';
import { useAppStore } from '@/lib/store';
import { getScoreLabel } from '@/lib/matching-engine';
import { useJobMatches } from '@/hooks/useApi';
import ScoreCircle from '@/components/ScoreCircle';
import { Button } from '@/components/ui/button';
import { Briefcase, FileText, TrendingUp, MapPin, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const StudentDashboard = () => {
  const currentUser = useAppStore(s => s.currentUser);
  const { data: matchedJobs = [], isLoading } = useJobMatches();

  const topScore = matchedJobs[0]?.match.score ?? 0;
  const avgScore = matchedJobs.length > 0
    ? Math.round(matchedJobs.reduce((acc, m) => acc + m.match.score, 0) / matchedJobs.length)
    : 0;
  const hasResume = matchedJobs.length > 0;

  return (
    <DashboardLayout>
      <div className="max-w-5xl">
        <h1 className="font-display text-2xl font-bold text-foreground mb-1">
          Welcome, {currentUser?.name} 👋
        </h1>
        <p className="text-muted-foreground mb-8">Your resume matching dashboard</p>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Available Jobs', value: matchedJobs.length, icon: Briefcase, color: 'text-accent' },
            { label: 'Best Match', value: `${topScore}%`, icon: TrendingUp, color: 'text-score-high' },
            { label: 'Avg Match', value: `${avgScore}%`, icon: FileText, color: 'text-score-medium' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-xl p-5 shadow-card"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className={`text-2xl font-display font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <stat.icon className={`w-8 h-8 ${stat.color} opacity-20`} />
              </div>
            </motion.div>
          ))}
        </div>

        {isLoading ? (
          <div className="bg-card rounded-xl p-12 shadow-card text-center">
            <p className="text-muted-foreground">Loading matches...</p>
          </div>
        ) : !hasResume ? (
          <div className="bg-card rounded-xl p-12 shadow-card text-center">
            <FileText className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">Upload Your Resume</h3>
            <p className="text-muted-foreground mb-4">Upload your resume to see job match scores</p>
            <Link to="/student/resume">
              <Button className="gradient-accent text-accent-foreground border-0">Upload Resume</Button>
            </Link>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold text-foreground">Job Matches</h2>
              <Link to="/student/jobs">
                <Button variant="ghost" size="sm">View All <ChevronRight className="w-4 h-4 ml-1" /></Button>
              </Link>
            </div>
            <div className="space-y-3">
              {matchedJobs.slice(0, 5).map(({ job, match }, i) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-card rounded-xl p-5 shadow-card hover:shadow-card-hover transition-shadow"
                >
                  <div className="flex items-center gap-4">
                    <ScoreCircle score={match.score} size="sm" />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-semibold text-foreground">{job.title}</h3>
                      <p className="text-sm text-muted-foreground">{job.companyName}</p>
                      <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{job.type}</span>
                      </div>
                    </div>
                    <div className="text-right hidden sm:block">
                      <p className="text-xs text-muted-foreground">{getScoreLabel(match.score)}</p>
                      <p className="text-xs text-muted-foreground mt-1">{match.matchedSkills.length} skills matched</p>
                    </div>
                    <Link to="/student/jobs">
                      <Button variant="outline" size="sm">Details</Button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;
