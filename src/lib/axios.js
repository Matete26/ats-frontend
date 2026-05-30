import axios from 'axios'
import Cookies from 'js-cookie'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://recruitmentandjobapplicationtrackingsyst.onrender.com'

export const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
})

// Request interceptor — attach JWT
apiClient.interceptors.request.use(
  (config) => {
    const token = Cookies.get('access_token') || (typeof window !== 'undefined' ? localStorage.getItem('access_token') : null)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor — handle 401, refresh token
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true
      const refreshToken = Cookies.get('refresh_token') || localStorage.getItem('refresh_token')

      if (refreshToken) {
        try {
          const { data } = await axios.post(`${API_URL}/api/auth/refresh`, { refresh_token: refreshToken })
          const newToken = data.access_token || data.token
          Cookies.set('access_token', newToken, { expires: 1, secure: true, sameSite: 'strict' })
          localStorage.setItem('access_token', newToken)
          originalRequest.headers.Authorization = `Bearer ${newToken}`
          return apiClient(originalRequest)
        } catch {
          Cookies.remove('access_token')
          Cookies.remove('refresh_token')
          localStorage.clear()
          if (typeof window !== 'undefined') window.location.href = '/auth/login'
        }
      } else {
        if (typeof window !== 'undefined') window.location.href = '/auth/login'
      }
    }

    return Promise.reject(error)
  }
)

export default apiClient
