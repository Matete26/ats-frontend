import { z } from 'zod'

export const createJobSchema = z.object({
  title: z.string().min(3, 'Job title must be at least 3 characters'),
  department: z.string().min(1, 'Department is required'),
  location: z.string().min(1, 'Location is required'),
  workMode: z.enum(['Remote', 'Hybrid', 'On-site']),
  type: z.enum(['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship', 'Temporary']),
  experienceLevel: z.string().min(1, 'Experience level is required'),
  salaryMin: z.coerce.number().min(0).optional(),
  salaryMax: z.coerce.number().min(0).optional(),
  description: z.string().min(50, 'Description must be at least 50 characters'),
  skills: z.array(z.string()).optional(),
}).refine(data => {
  if (data.salaryMin && data.salaryMax) return data.salaryMax >= data.salaryMin
  return true
}, { message: 'Max salary must be greater than min salary', path: ['salaryMax'] })

export const applyJobSchema = z.object({
  coverLetter: z.string().max(2000, 'Cover letter too long').optional(),
  resume: z.any().optional(),
  portfolioUrl: z.string().url('Enter a valid URL').optional().or(z.literal('')),
})
