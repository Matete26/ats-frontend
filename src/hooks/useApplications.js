'use client'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { applicationService } from '@/services/applicationService'
import { mockApplications } from '@/services/mockData'

export function useApplications(params = {}) {
  return useQuery({
    queryKey: ['applications', params],
    queryFn: () => applicationService.getApplications(params).catch(() => ({ data: mockApplications, total: mockApplications.length })),
    staleTime: 60 * 1000,
  })
}

export function useUpdateApplicationStatus() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status, notes }) => applicationService.updateApplicationStatus(id, status, notes),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['applications'] }); toast.success('Status updated!') },
    onError: (e) => toast.error(e.response?.data?.message || 'Failed to update status'),
  })
}

export function useScheduleInterview() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ applicationId, ...data }) => applicationService.scheduleInterview(applicationId, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['applications'] }); toast.success('Interview scheduled!') },
    onError: (e) => toast.error(e.response?.data?.message || 'Failed to schedule interview'),
  })
}
