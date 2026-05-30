import apiClient from '@/lib/axios'

export const jobService = {
  getJobs: async (params = {}) => {
    const { data } = await apiClient.get('/api/jobs', { params })
    return data
  },

  getJob: async (id) => {
    const { data } = await apiClient.get(`/api/jobs/${id}`)
    return data
  },

  createJob: async (jobData) => {
    const { data } = await apiClient.post('/api/jobs', jobData)
    return data
  },

  updateJob: async (id, jobData) => {
    const { data } = await apiClient.put(`/api/jobs/${id}`, jobData)
    return data
  },

  deleteJob: async (id) => {
    const { data } = await apiClient.delete(`/api/jobs/${id}`)
    return data
  },

  publishJob: async (id) => {
    const { data } = await apiClient.patch(`/api/jobs/${id}/publish`)
    return data
  },

  unpublishJob: async (id) => {
    const { data } = await apiClient.patch(`/api/jobs/${id}/unpublish`)
    return data
  },

  saveJob: async (id) => {
    const { data } = await apiClient.post(`/api/jobs/${id}/save`)
    return data
  },

  getSavedJobs: async () => {
    const { data } = await apiClient.get('/api/jobs/saved')
    return data
  },

  applyForJob: async (id, applicationData) => {
    const formData = new FormData()
    Object.entries(applicationData).forEach(([key, value]) => {
      if (value !== undefined && value !== null) formData.append(key, value)
    })
    const { data } = await apiClient.post(`/api/jobs/${id}/apply`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    return data
  },
}
