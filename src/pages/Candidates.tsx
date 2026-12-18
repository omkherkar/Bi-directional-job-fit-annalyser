import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useAppStore } from '@/lib/store';
import { getScoreLabel } from '@/lib/matching-engine';
import { useJobs, useCandidates } from '@/hooks/useApi';
import ScoreCircle from '@/components/ScoreCircle';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CheckCircle2, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Candidates = () => {
  const currentUser = useAppStore(s => s.currentUser);
  const { data: allJobs = [] } = useJobs(currentUser?.id);
  const [selectedJobId, setSelectedJobId] = useState(allJobs[0]?.id || '');

  // Update selectedJobId when jobs load
  const jobId = selectedJobId || allJobs[0]?.id || '';
  const { data: rankedCandidates = [] } = useCandidates(jobId);

  return (
    <DashboardLayout>
      <div className="max-w-4xl">
        <h1 className="font-display text-2xl font-bold text-foreground mb-1">Candidates</h1>
        <p className="text-muted-foreground mb-6">View ranked candidates by resume match score</p>

        {allJobs.length > 0 && (
          <div className="mb-6">
            <Select value={jobId} onValueChange={setSelectedJobId}>
              <SelectTrigger className="w-full max-w-sm">
                <SelectValue placeholder="Select a job" />
              </SelectTrigger>
              <SelectContent>
                {allJobs.map(j => (
                  <SelectItem key={j.id} value={j.id}>{j.title}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {rankedCandidates.length === 0 ? (
          <div className="bg-card rounded-xl p-12 shadow-card text-center">
            <p className="text-muted-foreground">No candidates with uploaded resumes yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {rankedCandidates.map(({ resume, match }, i) => (
              <motion.div
                key={resume.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-card rounded-xl p-5 shadow-card"
              >
                <div className="flex items-center gap-4 mb-4">
                  <ScoreCircle score={match.score} size="md" />
                  <div className="flex-1">
                    <h3 className="font-display font-semibold text-foreground">{resume.userName}</h3>
                    <p className="text-sm text-muted-foreground">{getScoreLabel(match.score)} • {match.matchedSkills.length} skills matched</p>
                  </div>
                  <span className="text-xs text-muted-foreground">#{i + 1} Ranked</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="bg-muted/50 rounded-lg p-3">
                    <h4 className="text-xs font-semibold text-foreground mb-2 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-score-high" /> Matched
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {match.matchedSkills.map(s => (
                        <span key={s} className="px-2 py-0.5 text-xs rounded bg-score-high/10 text-score-high">{s}</span>
                      ))}
                      {match.matchedSkills.length === 0 && <span className="text-xs text-muted-foreground">None</span>}
                    </div>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3">
                    <h4 className="text-xs font-semibold text-foreground mb-2 flex items-center gap-1">
                      <XCircle className="w-3 h-3 text-score-low" /> Missing
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {match.missingSkills.map(s => (
                        <span key={s} className="px-2 py-0.5 text-xs rounded bg-score-low/10 text-score-low">{s}</span>
                      ))}
                      {match.missingSkills.length === 0 && <span className="text-xs text-muted-foreground">All matched!</span>}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Candidates;
