import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { getScoreLabel } from '@/lib/matching-engine';
import { useJobMatches, useJobs } from '@/hooks/useApi';
import ScoreCircle from '@/components/ScoreCircle';
import { MapPin, Clock, ChevronDown, ChevronUp, CheckCircle2, XCircle, Lightbulb } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const BrowseJobs = () => {
  const { data: jobMatches = [] } = useJobMatches();
  const { data: allJobs = [] } = useJobs();
  const [expandedJob, setExpandedJob] = useState<string | null>(null);

  // If we have matches (resume uploaded), use matched data; otherwise show raw jobs
  const hasMatches = jobMatches.length > 0;
  const displayJobs = hasMatches
    ? jobMatches.map(jm => ({ job: jm.job, match: jm.match }))
    : allJobs.map(j => ({ job: j, match: null }));

  return (
    <DashboardLayout>
      <div className="max-w-4xl">
        <h1 className="font-display text-2xl font-bold text-foreground mb-1">Browse Jobs</h1>
        <p className="text-muted-foreground mb-8">
          {hasMatches ? `${displayJobs.length} jobs ranked by your resume match` : 'Upload a resume to see match scores'}
        </p>

        <div className="space-y-4">
          {displayJobs.map(({ job, match }, i) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-card rounded-xl shadow-card overflow-hidden"
            >
              <button
                onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)}
                className="w-full p-5 text-left"
              >
                <div className="flex items-center gap-4">
                  {match && <ScoreCircle score={match.score} size="sm" />}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold text-foreground">{job.title}</h3>
                    <p className="text-sm text-muted-foreground">{job.companyName}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{job.type}</span>
                    </div>
                  </div>
                  {match && (
                    <div className="text-right hidden sm:block">
                      <p className="text-sm font-medium text-foreground">{getScoreLabel(match.score)}</p>
                    </div>
                  )}
                  {expandedJob === job.id ? <ChevronUp className="w-5 h-5 text-muted-foreground" /> : <ChevronDown className="w-5 h-5 text-muted-foreground" />}
                </div>
              </button>

              <AnimatePresence>
                {expandedJob === job.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 border-t border-border pt-4">
                      <p className="text-sm text-muted-foreground mb-4">{job.description}</p>

                      {match && (
                        <div className="grid md:grid-cols-3 gap-4">
                          <div className="bg-muted/50 rounded-lg p-4">
                            <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-score-high" /> Matched Skills
                            </h4>
                            <div className="flex flex-wrap gap-1.5">
                              {match.matchedSkills.length > 0 ? match.matchedSkills.map(s => (
                                <span key={s} className="px-2 py-1 text-xs rounded-md bg-score-high/10 text-score-high font-medium">{s}</span>
                              )) : <span className="text-xs text-muted-foreground">None detected</span>}
                            </div>
                          </div>

                          <div className="bg-muted/50 rounded-lg p-4">
                            <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                              <XCircle className="w-4 h-4 text-score-low" /> Missing Skills
                            </h4>
                            <div className="flex flex-wrap gap-1.5">
                              {match.missingSkills.length > 0 ? match.missingSkills.map(s => (
                                <span key={s} className="px-2 py-1 text-xs rounded-md bg-score-low/10 text-score-low font-medium">{s}</span>
                              )) : <span className="text-xs text-muted-foreground">All matched! 🎉</span>}
                            </div>
                          </div>

                          <div className="bg-muted/50 rounded-lg p-4">
                            <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                              <Lightbulb className="w-4 h-4 text-score-medium" /> Suggestions
                            </h4>
                            <ul className="space-y-2">
                              {match.suggestions.length > 0 ? match.suggestions.slice(0, 3).map((s, idx) => (
                                <li key={idx} className="text-xs text-muted-foreground leading-relaxed">{s.replace(/\*\*/g, '')}</li>
                              )) : <li className="text-xs text-muted-foreground">Great profile! Keep learning.</li>}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default BrowseJobs;
