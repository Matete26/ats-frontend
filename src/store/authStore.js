import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import Cookies from 'js-cookie'
import { jwtDecode } from 'jwt-decode'

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      role: null,
      isAuthenticated: false,
      isLoading: false,

      setAuth: (user, token, refreshToken) => {
        Cookies.set('access_token', token, { expires: 1, secure: true, sameSite: 'strict' })
        if (refreshToken) Cookies.set('refresh_token', refreshToken, { expires: 7, secure: true, sameSite: 'strict' })
        localStorage.setItem('access_token', token)
        if (refreshToken) localStorage.setItem('refresh_token', refreshToken)
        set({ user, token, role: user?.role, isAuthenticated: true, isLoading: false })
      },

      updateUser: (userData) => set((state) => ({
        user: { ...state.user, ...userData }
      })),

      logout: () => {
        Cookies.remove('access_token')
        Cookies.remove('refresh_token')
        localStorage.clear()
        set({ user: null, token: null, role: null, isAuthenticated: false, isLoading: false })
      },

      setLoading: (isLoading) => set({ isLoading }),

      getDashboardPath: () => {
        const { role } = get()
        const paths = { admin: '/admin/dashboard', recruiter: '/recruiter/dashboard', candidate: '/candidate/dashboard' }
        return paths[role] || '/candidate/dashboard'
      },

      isTokenExpired: () => {
        const { token } = get()
        if (!token) return true
        try {
          const decoded = jwtDecode(token)
          return decoded.exp * 1000 < Date.now()
        } catch { return true }
      },
    }),
    {
      name: 'ats-auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user, token: state.token, role: state.role, isAuthenticated: state.isAuthenticated }),
    }
  )
)

export default useAuthStore
