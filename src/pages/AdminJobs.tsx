import DashboardLayout from '@/components/DashboardLayout';
import { useJobs, useDeleteJob } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const AdminJobs = () => {
  const { data: jobs = [] } = useJobs();
  const deleteJobMutation = useDeleteJob();

  const handleDelete = (jobId: string) => {
    deleteJobMutation.mutate(jobId, {
      onSuccess: () => toast.success('Job deleted'),
      onError: (err) => toast.error(err.message || 'Failed to delete job'),
    });
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl">
        <h1 className="font-display text-2xl font-bold text-foreground mb-6">Manage Jobs</h1>
        <div className="bg-card rounded-xl shadow-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Title</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Company</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Type</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Posted</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody>
              {jobs.map(job => (
                <tr key={job.id} className="border-b border-border last:border-0">
                  <td className="p-4 text-sm font-medium text-foreground">{job.title}</td>
                  <td className="p-4 text-sm text-muted-foreground">{job.companyName}</td>
                  <td className="p-4 text-sm text-muted-foreground">{job.type}</td>
                  <td className="p-4 text-sm text-muted-foreground">{job.postedAt}</td>
                  <td className="p-4 text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(job.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminJobs;
