import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Brain } from 'lucide-react';
import { useLogin } from '@/hooks/useApi';
import { toast } from 'sonner';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const loginMutation = useLogin();
  const navigate = useNavigate();

  const doLogin = (loginEmail: string, loginPassword: string) => {
    loginMutation.mutate({ email: loginEmail, password: loginPassword }, {
      onSuccess: ({ user }) => {
        toast.success(`Welcome back, ${user.name}!`);
        navigate(user.role === 'admin' ? '/admin' : user.role === 'company' ? '/company' : '/student');
      },
      onError: (err) => {
        toast.error(err.message || 'Invalid credentials. Try a demo account.');
      },
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    doLogin(email, password);
  };

  return (
    <div className="min-h-screen bg-background flex">
      <div className="hidden lg:flex lg:w-1/2 gradient-hero items-center justify-center p-12">
        <div className="text-center">
          <Brain className="w-16 h-16 text-accent mx-auto mb-6" />
          <h2 className="font-display text-4xl font-bold text-primary-foreground mb-4">MatchIQ</h2>
          <p className="text-primary-foreground/70 max-w-sm">AI-powered resume matching using TF-IDF & cosine similarity</p>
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

          <h1 className="font-display text-3xl font-bold text-foreground mb-2">Welcome back</h1>
          <p className="text-muted-foreground mb-8">Sign in to your account</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required className="mt-1" />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required className="mt-1" />
            </div>
            <Button type="submit" disabled={loginMutation.isPending} className="w-full gradient-accent text-accent-foreground border-0 hover:opacity-90 h-11">
              {loginMutation.isPending ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-8">
            <p className="text-sm text-muted-foreground mb-3">Quick demo access:</p>
            <div className="grid gap-2">
              {[
                { label: 'Student Demo', email: 'student@demo.com' },
                { label: 'Company Demo', email: 'company@demo.com' },
                { label: 'Admin Demo', email: 'admin@demo.com' },
              ].map(d => (
                <Button key={d.email} variant="outline" size="sm" onClick={() => doLogin(d.email, 'demo')} disabled={loginMutation.isPending} className="justify-start">
                  {d.label} <span className="ml-auto text-xs text-muted-foreground">{d.email}</span>
                </Button>
              ))}
            </div>
          </div>

          <p className="mt-6 text-sm text-muted-foreground text-center">
            Don't have an account?{' '}
            <Link to="/register" className="text-accent font-medium hover:underline">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
