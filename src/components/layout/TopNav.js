'use client'
import { usePathname } from 'next/navigation'
import { Bell, Search, Moon, Sun, Menu, Command, ChevronRight, Home } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import useAuthStore from '@/store/authStore'
import useUIStore from '@/store/uiStore'
import { cn } from '@/lib/utils'
import Link from 'next/link'

function getBreadcrumbs(pathname) {
  const segments = pathname.split('/').filter(Boolean)
  return segments.map((seg, i) => ({
    label: seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, ' '),
    href: '/' + segments.slice(0, i + 1).join('/'),
    isLast: i === segments.length - 1,
  }))
}

export function TopNav() {
  const { user } = useAuthStore()
  const { toggleSidebar, openCommandPalette, notifications } = useUIStore()
  const { theme, setTheme } = useTheme()
  const pathname = usePathname()
  const breadcrumbs = getBreadcrumbs(pathname)
  const unread = notifications.filter(n => !n.read).length

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-border bg-background/80 backdrop-blur-sm flex items-center gap-4 px-4 lg:px-6">
      <Button variant="ghost" size="icon-sm" className="lg:hidden" onClick={toggleSidebar}>
        <Menu className="w-5 h-5" />
      </Button>

      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1 text-sm text-muted-foreground flex-1 min-w-0">
        <Link href="/" className="hover:text-foreground transition-colors">
          <Home className="w-4 h-4" />
        </Link>
        {breadcrumbs.map(({ label, href, isLast }) => (
          <span key={href} className="flex items-center gap-1">
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            {isLast ? (
              <span className="font-medium text-foreground truncate max-w-[120px]">{label}</span>
            ) : (
              <Link href={href} className="hover:text-foreground transition-colors truncate max-w-[120px]">{label}</Link>
            )}
          </span>
        ))}
      </nav>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" className="hidden md:flex items-center gap-2 text-muted-foreground" onClick={openCommandPalette}>
          <Search className="w-4 h-4" />
          <span className="text-xs">Search...</span>
          <kbd className="hidden lg:inline-flex items-center gap-0.5 rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-mono">
            <Command className="w-3 h-3" />K
          </kbd>
        </Button>

        <Button variant="ghost" size="icon-sm" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          <Sun className="w-4 h-4 hidden dark:block" />
          <Moon className="w-4 h-4 dark:hidden" />
        </Button>

        <Button variant="ghost" size="icon-sm" className="relative">
          <Bell className="w-4 h-4" />
          {unread > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
          )}
        </Button>

        <Avatar src={user?.avatar} name={user?.name} size="sm" className="cursor-pointer" />
      </div>
    </header>
  )
}
