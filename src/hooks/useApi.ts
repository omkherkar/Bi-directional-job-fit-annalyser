import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, setToken, clearToken } from '@/lib/api';
import { useAppStore, User } from '@/lib/store';
import { useNavigate } from 'react-router-dom';

interface AuthResponse {
  token: string;
  user: User;
}

interface MeResponse {
  user: User;
}

export interface Resume {
  id: string;
  userId: string;
  userName: string;
  text: string;
  fileName: string;
  uploadedAt: string;
}

export interface Job {
  id: string;
  companyId: string;
  companyName: string;
  title: string;
  description: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Internship' | 'Contract';
  skills: string[];
  postedAt: string;
}

export interface MatchResult {
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  suggestions: string[];
}

export interface JobMatch {
  job: Job;
  match: MatchResult;
}

export interface CandidateMatch {
  resume: Resume;
  match: MatchResult;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  company: string | null;
  created_at: string;
}

// Auth hooks
export function useLogin() {
  const setAuth = useAppStore(s => s.setAuth);

  return useMutation({
    mutationFn: (data: { email: string; password: string }) =>
      api.post<AuthResponse>('/api/auth/login', data),
    onSuccess: ({ token, user }) => {
      setToken(token);
      setAuth(user, token);
    },
  });
}

export function useRegister() {
  const setAuth = useAppStore(s => s.setAuth);

  return useMutation({
    mutationFn: (data: { name: string; email: string; password: string; role: 'student' | 'company'; company?: string }) =>
      api.post<AuthResponse>('/api/auth/register', data),
    onSuccess: ({ token, user }) => {
      setToken(token);
      setAuth(user, token);
    },
  });
}

export function useRestoreSession() {
  const setAuth = useAppStore(s => s.setAuth);
  const logout = useAppStore(s => s.logout);

  return useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      try {
        const { user } = await api.get<MeResponse>('/api/auth/me');
        setAuth(user, '');
        return user;
      } catch {
        clearToken();
        logout();
        return null;
      }
    },
    retry: false,
    staleTime: Infinity,
  });
}

export function useLogout() {
  const logout = useAppStore(s => s.logout);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return () => {
    clearToken();
    logout();
    queryClient.clear();
    navigate('/login');
  };
}

// Jobs hooks
export function useJobs(companyId?: string) {
  const params = companyId ? `?companyId=${companyId}` : '';
  return useQuery({
    queryKey: ['jobs', companyId || 'all'],
    queryFn: () => api.get<Job[]>(`/api/jobs${params}`),
  });
}

export function usePostJob() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { title: string; description: string; location: string; type: string; skills: string[] }) =>
      api.post<Job>('/api/jobs', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
    },
  });
}

export function useDeleteJob() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (jobId: string) => api.delete(`/api/jobs/${jobId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
    },
  });
}

// Resumes hooks
export function useMyResume() {
  return useQuery({
    queryKey: ['resumes', 'mine'],
    queryFn: () => api.get<Resume | null>('/api/resumes/mine'),
  });
}

export function useResumes() {
  return useQuery({
    queryKey: ['resumes'],
    queryFn: () => api.get<Resume[]>('/api/resumes'),
  });
}

export function useUploadResume() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { text: string; fileName: string }) =>
      api.post<Resume>('/api/resumes', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
      queryClient.invalidateQueries({ queryKey: ['match'] });
    },
  });
}

// Matching hooks
export function useJobMatches() {
  return useQuery({
    queryKey: ['match', 'jobs'],
    queryFn: () => api.get<JobMatch[]>('/api/match/jobs'),
  });
}

export function useCandidates(jobId: string) {
  return useQuery({
    queryKey: ['match', 'candidates', jobId],
    queryFn: () => api.get<CandidateMatch[]>(`/api/match/candidates/${jobId}`),
    enabled: !!jobId,
  });
}

// Admin hooks
export function useAdminUsers() {
  return useQuery({
    queryKey: ['admin', 'users'],
    queryFn: () => api.get<AdminUser[]>('/api/users'),
  });
}

export function useDeleteUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (userId: string) => api.delete(`/api/users/${userId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
    },
  });
}
