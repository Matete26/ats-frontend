// Mock data for development/fallback when API is unavailable
export const mockJobs = [
  { _id: '1', title: 'Senior Frontend Engineer', department: 'Engineering', location: 'San Francisco, CA', workMode: 'Hybrid', type: 'Full-time', experienceLevel: 'Senior', salaryMin: 140000, salaryMax: 180000, status: 'active', applicantsCount: 47, postedAt: new Date(Date.now() - 3 * 86400000), description: 'We are looking for a Senior Frontend Engineer to join our growing team. You will work on cutting-edge web applications using React, Next.js, and TypeScript...', skills: ['React', 'TypeScript', 'Next.js', 'GraphQL', 'CSS'], recruiter: { name: 'Sarah Chen', avatar: null } },
  { _id: '2', title: 'Product Designer', department: 'Design', location: 'Remote', workMode: 'Remote', type: 'Full-time', experienceLevel: 'Mid-Level', salaryMin: 110000, salaryMax: 140000, status: 'active', applicantsCount: 89, postedAt: new Date(Date.now() - 7 * 86400000), description: 'Join our design team to create beautiful and intuitive user experiences...', skills: ['Figma', 'Prototyping', 'User Research', 'Design Systems'], recruiter: { name: 'Mike Rodriguez', avatar: null } },
  { _id: '3', title: 'Backend Engineer', department: 'Engineering', location: 'New York, NY', workMode: 'On-site', type: 'Full-time', experienceLevel: 'Senior', salaryMin: 150000, salaryMax: 190000, status: 'active', applicantsCount: 34, postedAt: new Date(Date.now() - 1 * 86400000), description: 'Build scalable backend services and APIs...', skills: ['Node.js', 'Python', 'PostgreSQL', 'AWS', 'Docker'], recruiter: { name: 'Alex Kim', avatar: null } },
  { _id: '4', title: 'Data Scientist', department: 'Data', location: 'Austin, TX', workMode: 'Hybrid', type: 'Full-time', experienceLevel: 'Mid-Level', salaryMin: 120000, salaryMax: 160000, status: 'active', applicantsCount: 56, postedAt: new Date(Date.now() - 5 * 86400000), description: 'Drive data-driven insights and build ML models...', skills: ['Python', 'ML', 'TensorFlow', 'SQL', 'Statistics'], recruiter: { name: 'Emily Johnson', avatar: null } },
  { _id: '5', title: 'DevOps Engineer', department: 'DevOps', location: 'Remote', workMode: 'Remote', type: 'Full-time', experienceLevel: 'Senior', salaryMin: 130000, salaryMax: 170000, status: 'active', applicantsCount: 23, postedAt: new Date(Date.now() - 10 * 86400000), description: 'Manage and improve our cloud infrastructure...', skills: ['AWS', 'Kubernetes', 'Terraform', 'CI/CD', 'Linux'], recruiter: { name: 'David Park', avatar: null } },
  { _id: '6', title: 'Marketing Manager', department: 'Marketing', location: 'Los Angeles, CA', workMode: 'Hybrid', type: 'Full-time', experienceLevel: 'Manager', salaryMin: 90000, salaryMax: 120000, status: 'active', applicantsCount: 71, postedAt: new Date(Date.now() - 2 * 86400000), description: 'Lead our marketing initiatives and grow brand awareness...', skills: ['SEO', 'Content Strategy', 'Analytics', 'Paid Media'], recruiter: { name: 'Sarah Chen', avatar: null } },
]

export const mockApplications = [
  { _id: 'a1', job: mockJobs[0], status: 'interview', appliedAt: new Date(Date.now() - 5 * 86400000), updatedAt: new Date(Date.now() - 1 * 86400000), notes: '', interviewDate: new Date(Date.now() + 2 * 86400000) },
  { _id: 'a2', job: mockJobs[1], status: 'screening', appliedAt: new Date(Date.now() - 10 * 86400000), updatedAt: new Date(Date.now() - 3 * 86400000), notes: '' },
  { _id: 'a3', job: mockJobs[2], status: 'applied', appliedAt: new Date(Date.now() - 1 * 86400000), updatedAt: new Date(Date.now() - 1 * 86400000), notes: '' },
  { _id: 'a4', job: mockJobs[3], status: 'rejected', appliedAt: new Date(Date.now() - 20 * 86400000), updatedAt: new Date(Date.now() - 15 * 86400000), notes: 'Not a good fit for the role at this time' },
]

export const mockUsers = [
  { _id: 'u1', name: 'Alice Johnson', email: 'alice@example.com', role: 'candidate', status: 'active', joinedAt: new Date(Date.now() - 30 * 86400000), avatar: null },
  { _id: 'u2', name: 'Bob Smith', email: 'bob@example.com', role: 'recruiter', status: 'active', joinedAt: new Date(Date.now() - 60 * 86400000), avatar: null },
  { _id: 'u3', name: 'Carol White', email: 'carol@example.com', role: 'candidate', status: 'suspended', joinedAt: new Date(Date.now() - 90 * 86400000), avatar: null },
  { _id: 'u4', name: 'David Brown', email: 'david@example.com', role: 'recruiter', status: 'active', joinedAt: new Date(Date.now() - 45 * 86400000), avatar: null },
]

export const mockAnalytics = {
  adminStats: { totalUsers: 2847, activeRecruiters: 143, totalApplications: 18492, openJobs: 234, conversionRate: 12.4, avgTimeToHire: 28 },
  recruiterStats: { openJobs: 8, totalApplicants: 342, interviewsScheduled: 24, offersExtended: 6, hired: 3, rejectionRate: 68 },
  candidateStats: { totalApplications: 7, interviews: 2, savedJobs: 12, profileViews: 84, responseRate: 43 },
  applicationsOverTime: [
    { month: 'Jan', applications: 245, hired: 12 },
    { month: 'Feb', applications: 312, hired: 18 },
    { month: 'Mar', applications: 287, hired: 15 },
    { month: 'Apr', applications: 421, hired: 24 },
    { month: 'May', applications: 398, hired: 21 },
    { month: 'Jun', applications: 467, hired: 29 },
    { month: 'Jul', applications: 523, hired: 33 },
    { month: 'Aug', applications: 612, hired: 38 },
  ],
  hiringFunnel: [
    { stage: 'Applied', count: 1247, color: '#6366f1' },
    { stage: 'Screening', count: 423, color: '#8b5cf6' },
    { stage: 'Interview', count: 187, color: '#a855f7' },
    { stage: 'Assessment', count: 89, color: '#d946ef' },
    { stage: 'Offer', count: 42, color: '#ec4899' },
    { stage: 'Hired', count: 31, color: '#10b981' },
  ],
  candidateSources: [
    { name: 'LinkedIn', value: 38, color: '#0077b5' },
    { name: 'Direct', value: 24, color: '#6366f1' },
    { name: 'Indeed', value: 18, color: '#2557a7' },
    { name: 'Referral', value: 12, color: '#10b981' },
    { name: 'Other', value: 8, color: '#6b7280' },
  ],
}
