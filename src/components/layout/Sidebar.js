'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import useAuthStore from '@/store/authStore'
import useUIStore from '@/store/uiStore'
import {
  LayoutDashboard, Briefcase, Users, Calendar, BarChart3,
  Settings, ChevronLeft, ChevronRight, LogOut, FileText,
  BookmarkCheck, UserCircle, Bell, Shield, ClipboardList,
  TrendingUp, PanelLeft, Building2, Zap
} from 'lucide-react'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { useLogout } from '@/hooks/useAuth'
import { Badge } from '@/components/ui/Badge'

const NAV = {
  admin: [
    { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Users', href: '/admin/users', icon: Users },
    { label: 'Reports', href: '/admin/reports', icon: BarChart3 },
    { label: 'Settings', href: '/admin/settings', icon: Settings },
  ],
  recruiter: [
    { label: 'Dashboard', href: '/recruiter/dashboard', icon: LayoutDashboard },
    { label: 'Jobs', href: '/recruiter/jobs', icon: Briefcase },
    { label: 'Candidates', href: '/recruiter/candidates', icon: Users },
    { label: 'Interviews', href: '/recruiter/interviews', icon: Calendar },
    { label: 'Analytics', href: '/recruiter/analytics', icon: TrendingUp },
  ],
  candidate: [
    { label: 'Dashboard', href: '/candidate/dashboard', icon: LayoutDashboard },
    { label: 'Browse Jobs', href: '/candidate/jobs', icon: Briefcase },
    { label: 'Applications', href: '/candidate/applications', icon: ClipboardList },
    { label: 'Profile', href: '/candidate/profile', icon: UserCircle },
    { label: 'Settings', href: '/candidate/settings', icon: Settings },
  ],
}

const ROLE_ICONS = { admin: Shield, recruiter: Building2, candidate: UserCircle }
const ROLE_LABELS = { admin: 'Administrator', recruiter: 'Recruiter', candidate: 'Candidate' }
const ROLE_COLORS = { admin: 'text-red-500', recruiter: 'text-indigo-500', candidate: 'text-emerald-500' }

export function Sidebar() {
  const { user, role } = useAuthStore()
  const { sidebarCollapsed, toggleSidebarCollapse } = useUIStore()
  const pathname = usePathname()
  const logout = useLogout()
  const nav = NAV[role] || NAV.candidate
  const RoleIcon = ROLE_ICONS[role] || UserCircle

  return (
    <aside className={cn(
      'fixed inset-y-0 left-0 z-40 flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300',
      sidebarCollapsed ? 'w-[72px]' : 'w-64'
    )}>
      {/* Logo */}
      <div className={cn('flex items-center h-16 px-4 border-b border-sidebar-border shrink-0', sidebarCollapsed ? 'justify-center' : 'gap-3')}>
        <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shrink-0">
          <Zap className="w-5 h-5 text-white" />
        </div>
        {!sidebarCollapsed && (
          <div>
            <span className="font-bold text-sm tracking-tight">TalentFlow</span>
            <span className="block text-[10px] text-muted-foreground -mt-0.5">ATS Platform</span>
          </div>
        )}
      </div>

      {/* Role badge */}
      {!sidebarCollapsed && (
        <div className="mx-3 mt-3 px-3 py-2 rounded-lg bg-muted/50">
          <div className="flex items-center gap-2">
            <RoleIcon className={cn('w-4 h-4', ROLE_COLORS[role])} />
            <span className="text-xs font-medium text-muted-foreground">{ROLE_LABELS[role]}</span>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {nav.map(({ label, href, icon: Icon, badge }) => {
          const active = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link key={href} href={href} className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 group relative',
              active
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
              sidebarCollapsed && 'justify-center px-2'
            )}>
              <Icon className={cn('shrink-0', sidebarCollapsed ? 'w-5 h-5' : 'w-4 h-4')} />
              {!sidebarCollapsed && <span className="flex-1">{label}</span>}
              {!sidebarCollapsed && badge && <Badge size="sm" variant="secondary">{badge}</Badge>}
              {sidebarCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 rounded-md bg-popover border border-border text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
                  {label}
                </div>
              )}
            </Link>
          )
        })}
      </nav>

      {/* User section */}
      <div className="p-3 border-t border-sidebar-border space-y-1">
        <button
          onClick={logout}
          className={cn(
            'w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors',
            sidebarCollapsed && 'justify-center'
          )}
        >
          <LogOut className={cn('shrink-0', sidebarCollapsed ? 'w-5 h-5' : 'w-4 h-4')} />
          {!sidebarCollapsed && 'Log out'}
        </button>

        <div className={cn('flex items-center gap-3 rounded-lg px-3 py-2.5', sidebarCollapsed && 'justify-center px-2')}>
          <Avatar src={user?.avatar} name={user?.name} size="sm" />
          {!sidebarCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user?.name || 'User'}</p>
              <p className="text-[11px] text-muted-foreground truncate">{user?.email || ''}</p>
            </div>
          )}
        </div>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={toggleSidebarCollapse}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full border border-border bg-background shadow-sm flex items-center justify-center hover:bg-accent transition-colors z-10"
      >
        {sidebarCollapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>
    </aside>
  )
}
