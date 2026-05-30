'use client'
import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { jobService } from '@/services/jobService'
import { mockJobs } from '@/services/mockData'

export function useJobs(params = {}) {
  return useQuery({
    queryKey: ['jobs', params],
    queryFn: () => jobService.getJobs(params).catch(() => ({ data: mockJobs, total: mockJobs.length })),
    staleTime: 2 * 60 * 1000,
  })
}

export function useJob(id) {
  return useQuery({
    queryKey: ['jobs', id],
    queryFn: () => jobService.getJob(id).catch(() => mockJobs.find(j => j._id === id) || mockJobs[0]),
    enabled: !!id,
  })
}

export function useCreateJob() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: jobService.createJob,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['jobs'] }); toast.success('Job posted successfully!') },
    onError: (e) => toast.error(e.response?.data?.message || 'Failed to create job'),
  })
}

export function useUpdateJob() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...data }) => jobService.updateJob(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['jobs'] }); toast.success('Job updated!') },
    onError: (e) => toast.error(e.response?.data?.message || 'Failed to update job'),
  })
}

export function useDeleteJob() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: jobService.deleteJob,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['jobs'] }); toast.success('Job deleted') },
    onError: (e) => toast.error(e.response?.data?.message || 'Failed to delete job'),
  })
}

export function useSaveJob() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: jobService.saveJob,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['savedJobs'] }); toast.success('Job saved!') },
  })
}

export function useApplyForJob() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...data }) => jobService.applyForJob(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['applications'] }); toast.success('Application submitted!') },
    onError: (e) => toast.error(e.response?.data?.message || 'Failed to submit application'),
  })
}
