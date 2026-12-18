import DashboardLayout from '@/components/DashboardLayout';
import { useAppStore } from '@/lib/store';
import { useJobs, useResumes } from '@/hooks/useApi';
import { Briefcase, Users, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const CompanyDashboard = () => {
  const currentUser = useAppStore(s => s.currentUser);
  const { data: companyJobs = [] } = useJobs(currentUser?.id);
  const { data: resumes = [] } = useResumes();

  return (
    <DashboardLayout>
      <div className="max-w-5xl">
        <h1 className="font-display text-2xl font-bold text-foreground mb-1">
          Company Dashboard
        </h1>
        <p className="text-muted-foreground mb-8">{currentUser?.company || 'Your company'}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Active Jobs', value: companyJobs.length, icon: Briefcase, color: 'text-accent' },
            { label: 'Total Candidates', value: resumes.length, icon: Users, color: 'text-score-medium' },
            { label: 'Resumes Available', value: resumes.length, icon: FileText, color: 'text-score-high' },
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

        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-semibold text-foreground">Your Job Postings</h2>
          <Link to="/company/post-job">
            <Button className="gradient-accent text-accent-foreground border-0">+ Post Job</Button>
          </Link>
        </div>

        {companyJobs.length === 0 ? (
          <div className="bg-card rounded-xl p-12 shadow-card text-center">
            <Briefcase className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">No jobs posted yet</h3>
            <p className="text-muted-foreground mb-4">Post your first job description to find matching candidates</p>
            <Link to="/company/post-job">
              <Button className="gradient-accent text-accent-foreground border-0">Post a Job</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {companyJobs.map((job, i) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-card rounded-xl p-5 shadow-card"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-semibold text-foreground">{job.title}</h3>
                    <p className="text-sm text-muted-foreground">{job.location} • {job.type} • Posted {job.postedAt}</p>
                  </div>
                  <Link to="/company/candidates">
                    <Button variant="outline" size="sm">View Candidates</Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default CompanyDashboard;
