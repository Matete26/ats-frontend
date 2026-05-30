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
import useAuthStore from '@/store/authStore'
import { formatDate, formatSalary, truncate, timeAgo } from '@/lib/utils'
import { FileText, Briefcase, Eye, Star, Calendar, ArrowRight, TrendingUp, CheckCircle, Clock, XCircle, MapPin, Building2 } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { mockAnalytics } from '@/services/mockData'

const activityData = mockAnalytics.applicationsOverTime.slice(-5).map((d, i) => ({
  month: d.month,
  views: Math.floor(Math.random() * 50) + 10,
  applications: i + 1,
}))

function ApplicationRow({ app }) {
  const statusColors = { applied: 'default', screening: 'warning', interview: 'success', offer: 'success', rejected: 'destructive', hired: 'success' }
  return (
    <div className="flex items-center gap-4 py-3 border-b border-border last:border-0">
      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
        <Building2 className="w-5 h-5 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm truncate">{app.job?.title || 'Software Engineer'}</p>
        <p className="text-xs text-muted-foreground">{timeAgo(app.appliedAt)}</p>
      </div>
      <Badge status={app.status} size="sm">{app.status}</Badge>
    </div>
  )
}

export default function CandidateDashboard() {
  const { user } = useAuthStore()
  const { data: stats, isLoading: statsLoading } = useDashboardStats('candidate')
  const { data: appsData } = useApplications({ limit: 5 })
  const { data: jobsData } = useJobs({ limit: 6, status: 'active' })

  const applications = appsData?.data || []
  const jobs = jobsData?.data || []
  const s = stats || {}

  return (
    <DashboardLayout requiredRole="candidate">
      <div className="space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">Good morning, {user?.name?.split(' ')[0] || 'there'} 👋</h1>
              <p className="text-muted-foreground text-sm mt-1">Here's what's happening with your job search</p>
            </div>
            <Button asChild size="sm">
              <Link href="/candidate/jobs">Browse jobs <ArrowRight className="w-4 h-4" /></Link>
            </Button>
          </div>
        </motion.div>

        {/* Stats */}
        {statsLoading ? <SkeletonStats /> : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Applications" value={s.totalApplications || 7} icon={FileText} color="primary" trend="up" trendValue="+2 this week" />
            <StatCard title="Interviews" value={s.interviews || 2} icon={Calendar} color="success" trend="up" trendValue="1 upcoming" />
            <StatCard title="Saved Jobs" value={s.savedJobs || 12} icon={Star} color="warning" />
            <StatCard title="Profile Views" value={s.profileViews || 84} icon={Eye} color="info" trend="up" trendValue="+12 this week" />
          </motion.div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Applications tracking */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Recent Applications</CardTitle>
                  <Button variant="ghost" size="sm" asChild><Link href="/candidate/applications">View all <ArrowRight className="w-4 h-4" /></Link></Button>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                {applications.length > 0 ? (
                  applications.map((app) => <ApplicationRow key={app._id} app={app} />)
                ) : (
                  <div className="text-center py-8 text-muted-foreground text-sm">
                    <FileText className="w-10 h-10 mx-auto mb-2 opacity-40" />
                    No applications yet. <Link href="/candidate/jobs" className="text-primary hover:underline">Browse jobs →</Link>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Profile views chart */}
            <Card>
              <CardHeader><CardTitle>Profile Activity</CardTitle></CardHeader>
              <CardContent className="pt-0">
                <ResponsiveContainer width="100%" height={180}>
                  <AreaChart data={activityData}>
                    <defs>
                      <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(238 75% 63%)" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="hsl(238 75% 63%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))', fontSize: '12px' }} />
                    <Area type="monotone" dataKey="views" stroke="hsl(238 75% 63%)" fill="url(#colorViews)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Right sidebar */}
          <div className="space-y-6">
            {/* Profile completion */}
            <Card>
              <CardHeader><CardTitle className="text-base">Profile Strength</CardTitle></CardHeader>
              <CardContent className="pt-0">
                <div className="text-center mb-4">
                  <div className="text-4xl font-bold text-primary mb-1">68%</div>
                  <p className="text-xs text-muted-foreground">Complete your profile to get more views</p>
                </div>
                <div className="w-full bg-muted rounded-full h-2 mb-4">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '68%' }} />
                </div>
                <div className="space-y-2">
                  {[
                    { label: 'Basic info', done: true },
                    { label: 'Work experience', done: true },
                    { label: 'Skills', done: true },
                    { label: 'Resume uploaded', done: false },
                    { label: 'Profile photo', done: false },
                  ].map(({ label, done }) => (
                    <div key={label} className="flex items-center gap-2 text-sm">
                      {done ? <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" /> : <Clock className="w-4 h-4 text-muted-foreground shrink-0" />}
                      <span className={done ? 'line-through text-muted-foreground' : ''}>{label}</span>
                    </div>
                  ))}
                </div>
                <Button variant="outline" size="sm" className="w-full mt-4" asChild>
                  <Link href="/candidate/profile">Complete profile</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Recommended jobs */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Recommended</CardTitle>
                  <Button variant="ghost" size="sm" asChild><Link href="/candidate/jobs"><ArrowRight className="w-4 h-4" /></Link></Button>
                </div>
              </CardHeader>
              <CardContent className="pt-0 space-y-3">
                {jobs.slice(0, 3).map((job) => (
                  <Link key={job._id} href={`/candidate/jobs`} className="block p-3 rounded-lg border border-border hover:border-primary/30 hover:bg-accent/50 transition-all">
                    <p className="font-medium text-sm truncate">{job.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" />{job.workMode}</span>
                      <span className="text-xs text-muted-foreground">·</span>
                      <span className="text-xs text-primary font-medium">{formatSalary(job.salaryMin, job.salaryMax)}</span>
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
