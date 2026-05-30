import apiClient from '@/lib/axios'

export const applicationService = {
  getApplications: async (params = {}) => {
    const { data } = await apiClient.get('/api/applications', { params })
    return data
  },

  getApplication: async (id) => {
    const { data } = await apiClient.get(`/api/applications/${id}`)
    return data
  },

  updateApplicationStatus: async (id, status, notes = '') => {
    const { data } = await apiClient.patch(`/api/applications/${id}/status`, { status, notes })
    return data
  },

  addNote: async (id, note) => {
    const { data } = await apiClient.post(`/api/applications/${id}/notes`, { note })
    return data
  },

  getApplicationTimeline: async (id) => {
    const { data } = await apiClient.get(`/api/applications/${id}/timeline`)
    return data
  },

  scheduleInterview: async (applicationId, interviewData) => {
    const { data } = await apiClient.post(`/api/applications/${applicationId}/interviews`, interviewData)
    return data
  },
}
