import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Brain } from 'lucide-react';
import { useRegister } from '@/hooks/useApi';
import { toast } from 'sonner';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'student' | 'company'>('student');
  const [company, setCompany] = useState('');
  const registerMutation = useRegister();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerMutation.mutate(
      { name, email, password, role, company: role === 'company' ? company : undefined },
      {
        onSuccess: ({ user }) => {
          toast.success(`Welcome, ${user.name}!`);
          navigate(role === 'company' ? '/company' : '/student');
        },
        onError: (err) => {
          toast.error(err.message || 'Registration failed.');
        },
      }
    );
  };

  return (
    <div className="min-h-screen bg-background flex">
      <div className="hidden lg:flex lg:w-1/2 gradient-hero items-center justify-center p-12">
        <div className="text-center">
          <Brain className="w-16 h-16 text-accent mx-auto mb-6" />
          <h2 className="font-display text-4xl font-bold text-primary-foreground mb-4">Join MatchIQ</h2>
          <p className="text-primary-foreground/70 max-w-sm">Create an account and start matching resumes to jobs with AI</p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg gradient-accent flex items-center justify-center">
              <Brain className="w-5 h-5 text-accent-foreground" />
            </div>
            <span className="font-display font-bold text-xl text-foreground">MatchIQ</span>
          </Link>

          <h1 className="font-display text-3xl font-bold text-foreground mb-2">Create account</h1>
          <p className="text-muted-foreground mb-8">Choose your role and get started</p>

          <div className="flex gap-2 mb-6">
            {(['student', 'company'] as const).map(r => (
              <Button
                key={r}
                variant={role === r ? 'default' : 'outline'}
                className={role === r ? 'gradient-accent text-accent-foreground border-0 flex-1' : 'flex-1'}
                onClick={() => setRole(r)}
              >
                {r === 'student' ? '🎓 Student' : '🏢 Company'}
              </Button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">{role === 'company' ? 'Contact Name' : 'Full Name'}</Label>
              <Input id="name" value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" required className="mt-1" />
            </div>
            {role === 'company' && (
              <div>
                <Label htmlFor="company">Company Name</Label>
                <Input id="company" value={company} onChange={e => setCompany(e.target.value)} placeholder="TechCorp" required className="mt-1" />
              </div>
            )}
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required className="mt-1" />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required className="mt-1" />
            </div>
            <Button type="submit" disabled={registerMutation.isPending} className="w-full gradient-accent text-accent-foreground border-0 hover:opacity-90 h-11">
              {registerMutation.isPending ? 'Creating...' : 'Create Account'}
            </Button>
          </form>

          <p className="mt-6 text-sm text-muted-foreground text-center">
            Already have an account?{' '}
            <Link to="/login" className="text-accent font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
