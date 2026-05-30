import apiClient from '@/lib/axios'

export const analyticsService = {
  getDashboardStats: async (role) => {
    const { data } = await apiClient.get(`/api/analytics/${role}/stats`)
    return data
  },

  getApplicationsOverTime: async (params = {}) => {
    const { data } = await apiClient.get('/api/analytics/applications/over-time', { params })
    return data
  },

  getHiringFunnel: async (params = {}) => {
    const { data } = await apiClient.get('/api/analytics/hiring-funnel', { params })
    return data
  },

  getCandidateSources: async () => {
    const { data } = await apiClient.get('/api/analytics/candidate-sources')
    return data
  },

  getRecruiterPerformance: async () => {
    const { data } = await apiClient.get('/api/analytics/recruiter-performance')
    return data
  },

  getJobPerformance: async (params = {}) => {
    const { data } = await apiClient.get('/api/analytics/job-performance', { params })
    return data
  },
}
