import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useMyResume, useUploadResume } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { FileText, Upload, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

const ResumeUpload = () => {
  const { data: userResume, isLoading } = useMyResume();
  const uploadMutation = useUploadResume();
  const [resumeText, setResumeText] = useState('');

  const handleUpload = () => {
    if (!resumeText.trim()) return;
    uploadMutation.mutate(
      { text: resumeText, fileName: 'resume.pdf' },
      {
        onSuccess: () => {
          toast.success('Resume uploaded! Check your job matches.');
          setResumeText('');
        },
        onError: (err) => {
          toast.error(err.message || 'Upload failed.');
        },
      }
    );
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      setResumeText(text);
      toast.info('Text extracted from file. Review and submit.');
    };
    reader.readAsText(file);
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="max-w-3xl">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-3xl">
        <h1 className="font-display text-2xl font-bold text-foreground mb-1">My Resume</h1>
        <p className="text-muted-foreground mb-8">Upload or paste your resume text for AI matching</p>

        {userResume && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card rounded-xl p-5 shadow-card mb-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-score-high/10 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-score-high" />
              </div>
              <div>
                <p className="font-medium text-foreground">Resume uploaded</p>
                <p className="text-sm text-muted-foreground">{userResume.fileName} • {userResume.uploadedAt}</p>
              </div>
            </div>
            <div className="mt-4 p-4 bg-muted/50 rounded-lg max-h-40 overflow-y-auto">
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{userResume.text.slice(0, 500)}...</p>
            </div>
          </motion.div>
        )}

        <div className="bg-card rounded-xl p-6 shadow-card">
          <h2 className="font-display font-semibold text-foreground mb-4">
            {userResume ? 'Update Resume' : 'Upload Resume'}
          </h2>

          <div className="mb-4">
            <Label className="mb-2 block">Upload text file</Label>
            <label className="flex items-center gap-3 px-4 py-8 border-2 border-dashed border-border rounded-xl cursor-pointer hover:border-accent transition-colors">
              <Upload className="w-8 h-8 text-muted-foreground" />
              <div>
                <p className="font-medium text-foreground">Click to upload .txt file</p>
                <p className="text-sm text-muted-foreground">Or paste resume text below</p>
              </div>
              <input type="file" accept=".txt,.text" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>

          <div className="mb-4">
            <Label htmlFor="resume-text">Or paste resume text</Label>
            <Textarea
              id="resume-text"
              value={resumeText}
              onChange={e => setResumeText(e.target.value)}
              placeholder="Paste your complete resume text here including skills, experience, education, projects..."
              rows={12}
              className="mt-1 font-mono text-sm"
            />
          </div>

          <Button
            onClick={handleUpload}
            disabled={!resumeText.trim() || uploadMutation.isPending}
            className="gradient-accent text-accent-foreground border-0 hover:opacity-90"
          >
            <FileText className="w-4 h-4 mr-2" />
            {uploadMutation.isPending ? 'Uploading...' : userResume ? 'Update Resume' : 'Upload Resume'}
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ResumeUpload;
