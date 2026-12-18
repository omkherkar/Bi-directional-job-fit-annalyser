import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { usePostJob } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const PostJob = () => {
  const postJobMutation = usePostJob();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState<'Full-time' | 'Part-time' | 'Internship' | 'Contract'>('Full-time');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    postJobMutation.mutate(
      { title, description, location, type, skills: [] },
      {
        onSuccess: () => {
          toast.success('Job posted successfully!');
          navigate('/company');
        },
        onError: (err) => {
          toast.error(err.message || 'Failed to post job.');
        },
      }
    );
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl">
        <h1 className="font-display text-2xl font-bold text-foreground mb-1">Post a Job</h1>
        <p className="text-muted-foreground mb-8">Create a job description to find matching candidates</p>

        <form onSubmit={handleSubmit} className="bg-card rounded-xl p-6 shadow-card space-y-5">
          <div>
            <Label htmlFor="title">Job Title</Label>
            <Input id="title" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Full Stack Developer" required className="mt-1" />
          </div>
          <div>
            <Label htmlFor="location">Location</Label>
            <Input id="location" value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. Bangalore, India or Remote" required className="mt-1" />
          </div>
          <div>
            <Label>Job Type</Label>
            <Select value={type} onValueChange={(v) => setType(v as typeof type)}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Full-time">Full-time</SelectItem>
                <SelectItem value="Part-time">Part-time</SelectItem>
                <SelectItem value="Internship">Internship</SelectItem>
                <SelectItem value="Contract">Contract</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="description">Job Description</Label>
            <p className="text-xs text-muted-foreground mb-1">Include required skills, experience, and responsibilities for best matching</p>
            <Textarea
              id="description"
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Describe the role, required skills (e.g. React, Python, SQL), experience level, and responsibilities..."
              rows={10}
              required
              className="mt-1"
            />
          </div>
          <Button type="submit" disabled={postJobMutation.isPending} className="gradient-accent text-accent-foreground border-0 hover:opacity-90">
            {postJobMutation.isPending ? 'Posting...' : 'Post Job'}
          </Button>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default PostJob;
