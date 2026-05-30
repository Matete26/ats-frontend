'use client'
import { cn } from '@/lib/utils'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

export function StatCard({ title, value, icon: Icon, trend, trendValue, color = 'primary', subtitle, className }) {
  const colorMap = {
    primary: { bg: 'bg-primary/10', icon: 'text-primary', border: 'border-primary/20' },
    success: { bg: 'bg-emerald-500/10', icon: 'text-emerald-500', border: 'border-emerald-500/20' },
    warning: { bg: 'bg-yellow-500/10', icon: 'text-yellow-500', border: 'border-yellow-500/20' },
    danger: { bg: 'bg-red-500/10', icon: 'text-red-500', border: 'border-red-500/20' },
    info: { bg: 'bg-blue-500/10', icon: 'text-blue-500', border: 'border-blue-500/20' },
    purple: { bg: 'bg-purple-500/10', icon: 'text-purple-500', border: 'border-purple-500/20' },
  }
  const c = colorMap[color] || colorMap.primary

  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus
  const trendColor = trend === 'up' ? 'text-emerald-500' : trend === 'down' ? 'text-red-500' : 'text-muted-foreground'

  return (
    <div className={cn('rounded-xl border bg-card p-6 space-y-3 transition-all duration-200 hover:shadow-md hover:shadow-primary/5', className)}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        {Icon && (
          <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', c.bg)}>
            <Icon className={cn('w-5 h-5', c.icon)} />
          </div>
        )}
      </div>
      <div className="space-y-1">
        <p className="text-3xl font-bold tracking-tight">{value}</p>
        {(trend || subtitle) && (
          <div className={cn('flex items-center gap-1 text-xs', trendColor)}>
            {trend && <TrendIcon className="w-3.5 h-3.5" />}
            {trendValue && <span className="font-medium">{trendValue}</span>}
            {subtitle && <span className="text-muted-foreground">{subtitle}</span>}
          </div>
        )}
      </div>
    </div>
  )
}
