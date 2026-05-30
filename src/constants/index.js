export const APP_NAME = 'TalentFlow ATS'
export const APP_VERSION = '1.0.0'
export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://recruitmentandjobapplicationtrackingsyst.onrender.com'

export const ROLES = {
  ADMIN: 'admin',
  RECRUITER: 'recruiter',
  CANDIDATE: 'candidate',
}

export const APPLICATION_STAGES = [
  { key: 'applied',    label: 'Applied',    color: '#6366f1' },
  { key: 'screening',  label: 'Screening',  color: '#f59e0b' },
  { key: 'interview',  label: 'Interview',  color: '#8b5cf6' },
  { key: 'assessment', label: 'Assessment', color: '#f97316' },
  { key: 'offer',      label: 'Offer',      color: '#3b82f6' },
  { key: 'hired',      label: 'Hired',      color: '#10b981' },
  { key: 'rejected',   label: 'Rejected',   color: '#ef4444' },
]

export const WORK_MODES = ['Remote', 'Hybrid', 'On-site']
export const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship', 'Temporary']
export const EXPERIENCE_LEVELS = ['Entry Level', 'Junior', 'Mid-Level', 'Senior', 'Lead', 'Manager', 'Director', 'VP', 'C-Level']
export const DEPARTMENTS = [
  'Engineering', 'Product', 'Design', 'Marketing', 'Sales',
  'Finance', 'Operations', 'HR', 'Legal', 'Customer Success',
  'Data', 'DevOps', 'Security', 'Research',
]

export const SALARY_RANGES = [
  { label: 'Any', min: 0, max: null },
  { label: '$0 – $50k', min: 0, max: 50000 },
  { label: '$50k – $100k', min: 50000, max: 100000 },
  { label: '$100k – $150k', min: 100000, max: 150000 },
  { label: '$150k – $200k', min: 150000, max: 200000 },
  { label: '$200k+', min: 200000, max: null },
]

export const ROUTES = {
  HOME: '/',
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  FORGOT_PASSWORD: '/auth/forgot-password',
  CANDIDATE_DASHBOARD: '/candidate/dashboard',
  CANDIDATE_JOBS: '/candidate/jobs',
  CANDIDATE_APPLICATIONS: '/candidate/applications',
  CANDIDATE_PROFILE: '/candidate/profile',
  CANDIDATE_SETTINGS: '/candidate/settings',
  RECRUITER_DASHBOARD: '/recruiter/dashboard',
  RECRUITER_JOBS: '/recruiter/jobs',
  RECRUITER_CANDIDATES: '/recruiter/candidates',
  RECRUITER_INTERVIEWS: '/recruiter/interviews',
  RECRUITER_ANALYTICS: '/recruiter/analytics',
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_USERS: '/admin/users',
  ADMIN_REPORTS: '/admin/reports',
  ADMIN_SETTINGS: '/admin/settings',
}
