'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import useAuthStore from '@/store/authStore'
import useUIStore from '@/store/uiStore'
import { Sidebar } from './Sidebar'
import { TopNav } from './TopNav'
import { cn } from '@/lib/utils'

export function DashboardLayout({ children, requiredRole }) {
  const { isAuthenticated, role, isTokenExpired } = useAuthStore()
  const { sidebarCollapsed } = useUIStore()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated || isTokenExpired()) {
      router.push('/auth/login')
      return
    }
    if (requiredRole && role !== requiredRole && role !== 'admin') {
      router.push('/auth/login')
    }
  }, [isAuthenticated, role, requiredRole])

  if (!isAuthenticated) return null

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className={cn('transition-all duration-300', sidebarCollapsed ? 'lg:pl-[72px]' : 'lg:pl-64')}>
        <TopNav />
        <main className="p-4 lg:p-6 max-w-[1600px]">
          {children}
        </main>
      </div>
    </div>
  )
}
