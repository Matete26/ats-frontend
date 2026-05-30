'use client'
import { useQuery } from '@tanstack/react-query'
import { analyticsService } from '@/services/analyticsService'
import { mockAnalytics } from '@/services/mockData'

export function useDashboardStats(role) {
  return useQuery({
    queryKey: ['analytics', 'stats', role],
    queryFn: () => analyticsService.getDashboardStats(role).catch(() => ({
      admin: mockAnalytics.adminStats,
      recruiter: mockAnalytics.recruiterStats,
      candidate: mockAnalytics.candidateStats,
    }[role] || mockAnalytics.candidateStats)),
    staleTime: 5 * 60 * 1000,
    enabled: !!role,
  })
}

export function useApplicationsOverTime(params = {}) {
  return useQuery({
    queryKey: ['analytics', 'applications-over-time', params],
    queryFn: () => analyticsService.getApplicationsOverTime(params).catch(() => mockAnalytics.applicationsOverTime),
    staleTime: 10 * 60 * 1000,
  })
}

export function useHiringFunnel(params = {}) {
  return useQuery({
    queryKey: ['analytics', 'hiring-funnel', params],
    queryFn: () => analyticsService.getHiringFunnel(params).catch(() => mockAnalytics.hiringFunnel),
    staleTime: 10 * 60 * 1000,
  })
}

export function useCandidateSources() {
  return useQuery({
    queryKey: ['analytics', 'candidate-sources'],
    queryFn: () => analyticsService.getCandidateSources().catch(() => mockAnalytics.candidateSources),
    staleTime: 10 * 60 * 1000,
  })
}
