import DashboardLayout from '@/components/DashboardLayout';
import { useAdminUsers, useJobs, useResumes } from '@/hooks/useApi';
import { Users, Briefcase, FileText, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const { data: users = [] } = useAdminUsers();
  const { data: jobs = [] } = useJobs();
  const { data: resumes = [] } = useResumes();

  const stats = [
    { label: 'Total Users', value: users.length, icon: Users, color: 'text-accent' },
    { label: 'Active Jobs', value: jobs.length, icon: Briefcase, color: 'text-score-medium' },
    { label: 'Resumes', value: resumes.length, icon: FileText, color: 'text-score-high' },
    { label: 'Students', value: users.filter(u => u.role === 'student').length, icon: Shield, color: 'text-foreground' },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-5xl">
        <h1 className="font-display text-2xl font-bold text-foreground mb-1">Admin Dashboard</h1>
        <p className="text-muted-foreground mb-8">Platform overview and management</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-xl p-5 shadow-card"
            >
              <stat.icon className={`w-6 h-6 ${stat.color} mb-2`} />
              <p className={`text-2xl font-display font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <Link to="/admin/users" className="bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-shadow">
            <Users className="w-8 h-8 text-accent mb-3" />
            <h3 className="font-display font-semibold text-foreground">Manage Users</h3>
            <p className="text-sm text-muted-foreground">View and manage all users</p>
          </Link>
          <Link to="/admin/jobs" className="bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-shadow">
            <Briefcase className="w-8 h-8 text-accent mb-3" />
            <h3 className="font-display font-semibold text-foreground">Manage Jobs</h3>
            <p className="text-sm text-muted-foreground">View and manage job postings</p>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
