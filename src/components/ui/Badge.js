import { cn, getStatusColor } from '@/lib/utils'

const variants = {
  default: 'bg-primary/10 text-primary border-primary/20',
  secondary: 'bg-secondary text-secondary-foreground border-border',
  destructive: 'bg-destructive/10 text-destructive border-destructive/20',
  success: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  warning: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20',
  outline: 'border border-border text-foreground bg-transparent',
}

export function Badge({ children, variant = 'default', status, size = 'default', className, ...props }) {
  const colorCls = status ? `${getStatusColor(status).bg} ${getStatusColor(status).text} ${getStatusColor(status).dark}` : variants[variant]
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 rounded-full border font-medium tracking-wide',
      size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs',
      colorCls, className
    )} {...props}>
      {status && <span className={cn('w-1.5 h-1.5 rounded-full', getStatusColor(status).dot)} />}
      {children}
    </span>
  )
}
