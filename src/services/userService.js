import apiClient from '@/lib/axios'

export const userService = {
  getUsers: async (params = {}) => {
    const { data } = await apiClient.get('/api/users', { params })
    return data
  },

  getUser: async (id) => {
    const { data } = await apiClient.get(`/api/users/${id}`)
    return data
  },

  updateUser: async (id, userData) => {
    const { data } = await apiClient.put(`/api/users/${id}`, userData)
    return data
  },

  suspendUser: async (id) => {
    const { data } = await apiClient.patch(`/api/users/${id}/suspend`)
    return data
  },

  deleteUser: async (id) => {
    const { data } = await apiClient.delete(`/api/users/${id}`)
    return data
  },

  assignRole: async (id, role) => {
    const { data } = await apiClient.patch(`/api/users/${id}/role`, { role })
    return data
  },

  uploadAvatar: async (file) => {
    const formData = new FormData()
    formData.append('avatar', file)
    const { data } = await apiClient.post('/api/users/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    return data
  },
}
