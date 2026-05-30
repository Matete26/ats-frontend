'use client'
import { useState } from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { EmptyState } from '@/components/ui/EmptyState'
import { useApplications } from '@/hooks/useApplications'
import { formatDate, timeAgo } from '@/lib/utils'
import { ClipboardList, Calendar, MapPin, Building2, ChevronRight, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import { motion } from 'framer-motion'

const STAGES = ['applied', 'screening', 'interview', 'assessment', 'offer', 'hired', 'rejected']
const STAGE_ICONS = { applied: Clock, screening: AlertCircle, interview: Calendar, assessment: ClipboardList, offer: CheckCircle, hired: CheckCircle, rejected: XCircle }

function KanbanColumn({ stage, applications }) {
  const Icon = STAGE_ICONS[stage] || Clock
  return (
    <div className="flex-1 min-w-[240px]">
      <div className="flex items-center gap-2 mb-3 px-1">
        <Badge status={stage} size="sm">{stage}</Badge>
        <span className="text-xs text-muted-foreground ml-auto">{applications.length}</span>
      </div>
      <div className="space-y-3">
        {applications.map(app => (
          <motion.div key={app._id} layout className="p-4 rounded-xl border border-border bg-card hover:shadow-md transition-all cursor-pointer">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Building2 className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{app.job?.title || 'Software Engineer'}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{app.job?.department || 'Engineering'}</p>
              </div>
            </div>
            {app.job?.workMode && (
              <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                <MapPin className="w-3 h-3" />{app.job.workMode}
              </div>
            )}
            <div className="text-xs text-muted-foreground mt-2">{timeAgo(app.appliedAt)}</div>
          </motion.div>
        ))}
        {applications.length === 0 && (
          <div className="border-2 border-dashed border-border rounded-xl p-6 text-center">
            <p className="text-xs text-muted-foreground">No applications</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default function ApplicationsPage() {
  const [view, setView] = useState('kanban')
  const { data, isLoading } = useApplications()
  const applications = data?.data || []

  const byStage = STAGES.reduce((acc, s) => {
    acc[s] = applications.filter(a => a.status === s)
    return acc
  }, {})

  return (
    <DashboardLayout requiredRole="candidate">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">My Applications</h1>
            <p className="text-muted-foreground text-sm mt-1">{applications.length} total applications</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant={view === 'kanban' ? 'default' : 'outline'} size="sm" onClick={() => setView('kanban')}>Kanban</Button>
            <Button variant={view === 'list' ? 'default' : 'outline'} size="sm" onClick={() => setView('list')}>List</Button>
          </div>
        </div>

        {/* Stage summary */}
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {STAGES.map(stage => (
            <div key={stage} className="text-center p-3 rounded-xl border border-border bg-card">
              <p className="text-lg font-bold">{byStage[stage].length}</p>
              <p className="text-xs text-muted-foreground capitalize mt-0.5">{stage}</p>
            </div>
          ))}
        </div>

        {applications.length === 0 ? (
          <EmptyState icon={ClipboardList} title="No applications yet" description="Start applying to jobs to track your progress here." />
        ) : view === 'kanban' ? (
          <div className="overflow-x-auto pb-4">
            <div className="flex gap-4 min-w-max">
              {STAGES.filter(s => s !== 'rejected').map(stage => (
                <KanbanColumn key={stage} stage={stage} applications={byStage[stage]} />
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {applications.map(app => (
              <Card key={app._id} className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Building2 className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium">{app.job?.title || 'Software Engineer'}</h3>
                    <p className="text-sm text-muted-foreground">{app.job?.department} · {app.job?.workMode}</p>
                  </div>
                  <div className="text-right">
                    <Badge status={app.status} size="sm">{app.status}</Badge>
                    <p className="text-xs text-muted-foreground mt-1">{timeAgo(app.appliedAt)}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
