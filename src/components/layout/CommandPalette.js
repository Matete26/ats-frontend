'use client'
import { useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Briefcase, Users, LayoutDashboard, Settings, FileText, BarChart3, X, ArrowRight } from 'lucide-react'
import useUIStore from '@/store/uiStore'
import useAuthStore from '@/store/authStore'
import { cn } from '@/lib/utils'

const COMMANDS = {
  admin: [
    { id: 'admin-dash', label: 'Admin Dashboard', href: '/admin/dashboard', icon: LayoutDashboard, category: 'Navigate' },
    { id: 'admin-users', label: 'Manage Users', href: '/admin/users', icon: Users, category: 'Navigate' },
    { id: 'admin-reports', label: 'Reports & Audit', href: '/admin/reports', icon: BarChart3, category: 'Navigate' },
    { id: 'admin-settings', label: 'Platform Settings', href: '/admin/settings', icon: Settings, category: 'Navigate' },
  ],
  recruiter: [
    { id: 'rec-dash', label: 'Recruiter Dashboard', href: '/recruiter/dashboard', icon: LayoutDashboard, category: 'Navigate' },
    { id: 'rec-jobs', label: 'Job Postings', href: '/recruiter/jobs', icon: Briefcase, category: 'Navigate' },
    { id: 'rec-candidates', label: 'Candidates', href: '/recruiter/candidates', icon: Users, category: 'Navigate' },
    { id: 'rec-interviews', label: 'Interviews', href: '/recruiter/interviews', icon: FileText, category: 'Navigate' },
    { id: 'rec-analytics', label: 'Analytics', href: '/recruiter/analytics', icon: BarChart3, category: 'Navigate' },
  ],
  candidate: [
    { id: 'cand-dash', label: 'My Dashboard', href: '/candidate/dashboard', icon: LayoutDashboard, category: 'Navigate' },
    { id: 'cand-jobs', label: 'Browse Jobs', href: '/candidate/jobs', icon: Briefcase, category: 'Navigate' },
    { id: 'cand-apps', label: 'My Applications', href: '/candidate/applications', icon: FileText, category: 'Navigate' },
    { id: 'cand-profile', label: 'My Profile', href: '/candidate/profile', icon: Users, category: 'Navigate' },
    { id: 'cand-settings', label: 'Settings', href: '/candidate/settings', icon: Settings, category: 'Navigate' },
  ],
}

export function CommandPalette() {
  const { commandPaletteOpen, closeCommandPalette } = useUIStore()
  const { role } = useAuthStore()
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const router = useRouter()

  const commands = COMMANDS[role] || COMMANDS.candidate
  const filtered = query
    ? commands.filter(c => c.label.toLowerCase().includes(query.toLowerCase()))
    : commands

  const execute = useCallback((cmd) => {
    router.push(cmd.href)
    closeCommandPalette()
    setQuery('')
    setSelected(0)
  }, [router, closeCommandPalette])

  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        commandPaletteOpen ? closeCommandPalette() : useUIStore.getState().openCommandPalette()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [commandPaletteOpen, closeCommandPalette])

  useEffect(() => {
    if (!commandPaletteOpen) { setQuery(''); setSelected(0) }
  }, [commandPaletteOpen])

  useEffect(() => {
    const handler = (e) => {
      if (!commandPaletteOpen) return
      if (e.key === 'ArrowDown') { e.preventDefault(); setSelected(s => Math.min(s + 1, filtered.length - 1)) }
      if (e.key === 'ArrowUp') { e.preventDefault(); setSelected(s => Math.max(s - 1, 0)) }
      if (e.key === 'Enter' && filtered[selected]) execute(filtered[selected])
      if (e.key === 'Escape') closeCommandPalette()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [commandPaletteOpen, filtered, selected, execute, closeCommandPalette])

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={closeCommandPalette} />
          <motion.div initial={{ opacity: 0, scale: 0.96, y: -10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
            className="relative z-10 w-full max-w-xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden">
            {/* Search input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border">
              <Search className="w-5 h-5 text-muted-foreground shrink-0" />
              <input
                autoFocus value={query} onChange={e => { setQuery(e.target.value); setSelected(0) }}
                placeholder="Search pages, actions…"
                className="flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
              />
              {query && <button onClick={() => setQuery('')} className="text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>}
              <kbd className="hidden sm:flex items-center gap-0.5 rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground">ESC</kbd>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="text-center text-sm text-muted-foreground py-8">No results for "{query}"</p>
              ) : (
                <div className="space-y-0.5">
                  {filtered.map((cmd, i) => {
                    const Icon = cmd.icon
                    return (
                      <button key={cmd.id} onClick={() => execute(cmd)} onMouseEnter={() => setSelected(i)}
                        className={cn('w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-left transition-colors',
                          selected === i ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'
                        )}>
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="flex-1 font-medium">{cmd.label}</span>
                        <span className={cn('text-xs', selected === i ? 'text-primary-foreground/60' : 'text-muted-foreground')}>{cmd.category}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            <div className="border-t border-border px-4 py-2.5 flex items-center gap-4 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1"><kbd className="px-1 rounded border border-border bg-muted font-mono">↑↓</kbd> navigate</span>
              <span className="flex items-center gap-1"><kbd className="px-1 rounded border border-border bg-muted font-mono">↵</kbd> open</span>
              <span className="flex items-center gap-1"><kbd className="px-1 rounded border border-border bg-muted font-mono">ESC</kbd> close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
