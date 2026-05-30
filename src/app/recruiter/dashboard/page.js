'use client'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { StatCard } from '@/components/ui/StatCard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { SkeletonStats } from '@/components/ui/Skeleton'
import { useDashboardStats } from '@/hooks/useAnalytics'
import { useApplications } from '@/hooks/useApplications'
import { useJobs } from '@/hooks/useJobs'
import { useApplicationsOverTime, useHiringFunnel } from '@/hooks/useAnalytics'
import useAuthStore from '@/store/authStore'
import { timeAgo, formatDate } from '@/lib/utils'
import { Briefcase, Users, Calendar, TrendingUp, Plus, ArrowRight, CheckCircle, Clock, XCircle, BarChart3 } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, FunnelChart, Funnel, LabelList, Cell
} from 'recharts'
import { mockAnalytics } from '@/services/mockData'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-border bg-card px-3 py-2 text-xs shadow-lg">
      <p className="font-semibold mb-1">{label}</p>
      {payload.map(p => <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}</p>)}
    </div>
  )
}

function RecentActivity({ apps }) {
  return (
    <div className="space-y-3">
      {(apps || []).slice(0, 6).map((app, i) => (
        <div key={app._id || i} className="flex items-center gap-3 py-2.5 border-b border-border last:border-0">
          <Avatar name={app.candidate?.name || `Candidate ${i + 1}`} size="sm" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{app.candidate?.name || `Candidate ${i + 1}`}</p>
            <p className="text-xs text-muted-foreground truncate">Applied for {app.job?.title || 'Software Engineer'}</p>
          </div>
          <div className="text-right shrink-0">
            <Badge status={app.status} size="sm">{app.status}</Badge>
            <p className="text-[10px] text-muted-foreground mt-0.5">{timeAgo(app.appliedAt)}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function RecruiterDashboard() {
  const { user } = useAuthStore()
  const { data: stats, isLoading } = useDashboardStats('recruiter')
  const { data: appsData } = useApplications({ limit: 6 })
  const { data: appsTrend } = useApplicationsOverTime()
  const { data: funnel } = useHiringFunnel()

  const s = stats || mockAnalytics.recruiterStats
  const trendData = appsTrend || mockAnalytics.applicationsOverTime
  const funnelData = funnel || mockAnalytics.hiringFunnel

  return (
    <DashboardLayout requiredRole="recruiter">
      <div className="space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">Recruiter Dashboard</h1>
              <p className="text-muted-foreground text-sm mt-1">Welcome back, {user?.name?.split(' ')[0]}. Here's your hiring overview.</p>
            </div>
            <Button asChild><Link href="/recruiter/jobs"><Plus className="w-4 h-4" /> Post a Job</Link></Button>
          </div>
        </motion.div>

        {/* Stats */}
        {isLoading ? <SkeletonStats /> : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Open Positions" value={s.openJobs || 8} icon={Briefcase} color="primary" trend="up" trendValue="+2 this month" />
            <StatCard title="Total Applicants" value={s.totalApplicants || 342} icon={Users} color="info" trend="up" trendValue="+47 this week" />
            <StatCard title="Interviews Scheduled" value={s.interviewsScheduled || 24} icon={Calendar} color="warning" />
            <StatCard title="Hired This Month" value={s.hired || 3} icon={CheckCircle} color="success" trend="up" trendValue="on target" />
          </motion.div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Applications over time */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Applications Trend</CardTitle>
                  <Badge variant="secondary">Last 8 months</Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={trendData}>
                    <defs>
                      <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(238 75% 63%)" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="hsl(238 75% 63%)" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorHired" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="applications" stroke="hsl(238 75% 63%)" fill="url(#colorApps)" strokeWidth={2} name="Applications" />
                    <Area type="monotone" dataKey="hired" stroke="#10b981" fill="url(#colorHired)" strokeWidth={2} name="Hired" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Recent activity */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Recent Applications</CardTitle>
                  <Button variant="ghost" size="sm" asChild><Link href="/recruiter/candidates">View all <ArrowRight className="w-4 h-4" /></Link></Button>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <RecentActivity apps={appsData?.data || []} />
              </CardContent>
            </Card>
          </div>

          {/* Right side */}
          <div className="space-y-6">
            {/* Hiring funnel */}
            <Card>
              <CardHeader><CardTitle>Hiring Funnel</CardTitle></CardHeader>
              <CardContent className="pt-0 space-y-2">
                {funnelData.map(({ stage, count, color }, i) => {
                  const max = funnelData[0]?.count || 1
                  return (
                    <div key={stage || i}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-muted-foreground capitalize">{stage}</span>
                        <span className="font-medium">{count}</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="h-2 rounded-full transition-all" style={{ width: `${(count / max) * 100}%`, background: color || 'hsl(238 75% 63%)' }} />
                      </div>
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            {/* Quick actions */}
            <Card className="p-4 space-y-2">
              <h3 className="font-semibold text-sm mb-3">Quick Actions</h3>
              {[
                { label: 'Post new job', href: '/recruiter/jobs', icon: Plus, color: 'text-primary' },
                { label: 'View candidates', href: '/recruiter/candidates', icon: Users, color: 'text-blue-500' },
                { label: 'Schedule interview', href: '/recruiter/interviews', icon: Calendar, color: 'text-purple-500' },
                { label: 'View analytics', href: '/recruiter/analytics', icon: BarChart3, color: 'text-emerald-500' },
              ].map(({ label, href, icon: Icon, color }) => (
                <Link key={href} href={href} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-accent transition-colors">
                  <Icon className={`w-4 h-4 ${color}`} />
                  <span className="text-sm font-medium">{label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground ml-auto" />
                </Link>
              ))}
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
