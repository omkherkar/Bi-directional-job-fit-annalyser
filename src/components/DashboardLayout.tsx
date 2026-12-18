import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Brain, LogOut, LayoutDashboard, FileText, Briefcase, Users, Settings } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { clearToken } from '@/lib/api';
import { useQueryClient } from '@tanstack/react-query';

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const currentUser = useAppStore(s => s.currentUser);
  const logout = useAppStore(s => s.logout);
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();

  if (!currentUser) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    clearToken();
    logout();
    queryClient.clear();
    navigate('/');
  };

  const navItems = currentUser.role === 'student'
    ? [
        { href: '/student', icon: LayoutDashboard, label: 'Dashboard' },
        { href: '/student/jobs', icon: Briefcase, label: 'Browse Jobs' },
        { href: '/student/resume', icon: FileText, label: 'My Resume' },
      ]
    : currentUser.role === 'company'
    ? [
        { href: '/company', icon: LayoutDashboard, label: 'Dashboard' },
        { href: '/company/post-job', icon: Briefcase, label: 'Post Job' },
        { href: '/company/candidates', icon: Users, label: 'Candidates' },
      ]
    : [
        { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
        { href: '/admin/users', icon: Users, label: 'Users' },
        { href: '/admin/jobs', icon: Briefcase, label: 'Jobs' },
      ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 gradient-hero border-r border-sidebar-border hidden md:flex flex-col">
        <div className="p-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-accent flex items-center justify-center">
              <Brain className="w-5 h-5 text-accent-foreground" />
            </div>
            <span className="font-display font-bold text-xl text-primary-foreground">MatchIQ</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {navItems.map(item => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                    : 'text-primary-foreground/70 hover:text-primary-foreground hover:bg-sidebar-accent/50'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3 px-4 py-2 mb-2">
            <div className="w-8 h-8 rounded-full gradient-accent flex items-center justify-center text-accent-foreground text-xs font-bold">
              {currentUser.name[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-primary-foreground truncate">{currentUser.name}</p>
              <p className="text-xs text-primary-foreground/60 capitalize">{currentUser.role}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={handleLogout} className="w-full justify-start text-primary-foreground/70 hover:text-primary-foreground hover:bg-sidebar-accent/50">
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="flex-1 flex flex-col">
        <header className="md:hidden h-14 border-b border-border flex items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-accent" />
            <span className="font-display font-bold text-foreground">MatchIQ</span>
          </Link>
          <div className="flex items-center gap-2">
            {navItems.map(item => (
              <Link key={item.href} to={item.href}>
                <Button variant={location.pathname === item.href ? 'secondary' : 'ghost'} size="icon" className="w-9 h-9">
                  <item.icon className="w-4 h-4" />
                </Button>
              </Link>
            ))}
            <Button variant="ghost" size="icon" className="w-9 h-9" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
