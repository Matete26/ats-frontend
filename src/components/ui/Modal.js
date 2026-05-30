'use client'
import { useEffect } from 'react'
import { cn } from '@/lib/utils'
import { X } from 'lucide-react'
import { Button } from './Button'

export function Modal({ open, onClose, title, description, children, size = 'md', className }) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
      const handler = (e) => { if (e.key === 'Escape') onClose?.() }
      document.addEventListener('keydown', handler)
      return () => { document.removeEventListener('keydown', handler); document.body.style.overflow = '' }
    }
    document.body.style.overflow = ''
  }, [open, onClose])

  if (!open) return null

  const sizes = { sm: 'max-w-md', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl', full: 'max-w-[95vw]' }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className={cn(
        'relative z-50 w-full rounded-2xl border border-border bg-card shadow-2xl animate-slide-up',
        sizes[size], className
      )}>
        {(title || onClose) && (
          <div className="flex items-start justify-between p-6 pb-0">
            <div>
              {title && <h2 className="text-lg font-semibold">{title}</h2>}
              {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
            </div>
            {onClose && (
              <Button variant="ghost" size="icon-sm" onClick={onClose} className="shrink-0 ml-4">
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        )}
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}
