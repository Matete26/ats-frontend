'use client'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { StatCard } from '@/components/ui/StatCard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { SkeletonStats } from '@/components/ui/Skeleton'
import { useDashboardStats, useApplicationsOverTime, useCandidateSources } from '@/hooks/useAnalytics'
import { mockAnalytics } from '@/services/mockData'
import { timeAgo } from '@/lib/utils'
import { Users, Briefcase, FileText, TrendingUp, Shield, Activity, ArrowRight, AlertCircle, CheckCircle2, UserPlus } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from 'recharts'

const recentActivity = [
  { type: 'user_registered', user: 'Alice Johnson', role: 'candidate', time: new Date(Date.now() - 10 * 60000), icon: UserPlus, color: 'text-emerald-500' },
  { type: 'job_posted', user: 'Sarah Chen', role: 'recruiter', desc: 'Senior Frontend Engineer', time: new Date(Date.now() - 45 * 60000), icon: Briefcase, color: 'text-blue-500' },
  { type: 'application_submitted', user: 'Bob Martinez', role: 'candidate', desc: 'Product Designer', time: new Date(Date.now() - 2 * 3600000), icon: FileText, color: 'text-purple-500' },
  { type: 'user_suspended', user: 'Carol White', role: 'candidate', time: new Date(Date.now() - 3 * 3600000), icon: AlertCircle, color: 'text-red-500' },
  { type: 'hire_completed', user: 'David Kim', desc: 'Data Scientist @ TalentCo', time: new Date(Date.now() - 5 * 3600000), icon: CheckCircle2, color: 'text-emerald-500' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-border bg-card px-3 py-2 text-xs shadow-xl">
      <p className="font-semibold mb-1">{label}</p>
      {payload.map(p => <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}</p>)}
    </div>
  )
}

export default function AdminDashboard() {
  const { data: stats, isLoading } = useDashboardStats('admin')
  const { data: appsTrend } = useApplicationsOverTime()
  const { data: sources } = useCandidateSources()

  const s = stats || mockAnalytics.adminStats
  const trend = appsTrend || mockAnalytics.applicationsOverTime
  const sourcesData = sources || mockAnalytics.candidateSources

  return (
    <DashboardLayout requiredRole="admin">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Shield className="w-5 h-5 text-red-500" />
                <span className="text-xs font-semibold uppercase tracking-wider text-red-500">Admin Panel</span>
              </div>
              <h1 className="text-2xl font-bold">Platform Overview</h1>
              <p className="text-muted-foreground text-sm mt-1">Monitor and manage your entire TalentFlow platform</p>
            </div>
            <Button variant="outline" asChild><Link href="/admin/users"><Users className="w-4 h-4" /> Manage Users</Link></Button>
          </div>
        </motion.div>

        {/* Stats */}
        {isLoading ? <SkeletonStats /> : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Total Users" value={s.totalUsers?.toLocaleString() || '2,847'} icon={Users} color="primary" trend="up" trendValue="+124 this month" />
            <StatCard title="Active Recruiters" value={s.activeRecruiters || 143} icon={Briefcase} color="info" trend="up" trendValue="+8 this week" />
            <StatCard title="Total Applications" value={s.totalApplications?.toLocaleString() || '18,492'} icon={FileText} color="success" trend="up" trendValue="+1,204 this month" />
            <StatCard title="Open Positions" value={s.openJobs || 234} icon={TrendingUp} color="warning" trend="up" trendValue="+12 this week" />
          </motion.div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Growth chart */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Platform Growth</CardTitle>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-primary inline-block" />Applications</span>
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />Hired</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <ResponsiveContainer width="100%" height={240}>
                  <AreaChart data={trend}>
                    <defs>
                      <linearGradient id="adminApps" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(238 75% 63%)" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="hsl(238 75% 63%)" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="adminHired" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="applications" stroke="hsl(238 75% 63%)" fill="url(#adminApps)" strokeWidth={2} name="Applications" />
                    <Area type="monotone" dataKey="hired" stroke="#10b981" fill="url(#adminHired)" strokeWidth={2} name="Hired" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Activity log */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Recent Activity</CardTitle>
                  <Button variant="ghost" size="sm" asChild><Link href="/admin/reports">Full audit log <ArrowRight className="w-4 h-4" /></Link></Button>
                </div>
              </CardHeader>
              <CardContent className="pt-0 space-y-1">
                {recentActivity.map(({ type, user, role, desc, time, icon: Icon, color }, i) => (
                  <div key={i} className="flex items-start gap-3 py-3 border-b border-border last:border-0">
                    <div className={`w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0`}>
                      <Icon className={`w-4 h-4 ${color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">
                        <span className="font-medium">{user}</span>
                        {type === 'user_registered' && <span className="text-muted-foreground"> joined as {role}</span>}
                        {type === 'job_posted' && <span className="text-muted-foreground"> posted <span className="text-foreground">{desc}</span></span>}
                        {type === 'application_submitted' && <span className="text-muted-foreground"> applied for <span className="text-foreground">{desc}</span></span>}
                        {type === 'user_suspended' && <span className="text-muted-foreground"> was suspended</span>}
                        {type === 'hire_completed' && <span className="text-muted-foreground"> was hired — {desc}</span>}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">{timeAgo(time)}</p>
                    </div>
                    {role && <Badge variant="secondary" size="sm">{role}</Badge>}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {/* Candidate sources */}
            <Card>
              <CardHeader><CardTitle>Traffic Sources</CardTitle></CardHeader>
              <CardContent className="pt-0">
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie data={sourcesData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                      {sourcesData.map((e, i) => <Cell key={i} fill={e.color} />)}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2 mt-2">
                  {sourcesData.map(({ name, value, color }) => (
                    <div key={name} className="flex items-center gap-2 text-sm">
                      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: color }} />
                      <span className="flex-1 text-muted-foreground">{name}</span>
                      <span className="font-medium">{value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick actions */}
            <Card className="p-4">
              <h3 className="font-semibold text-sm mb-3">Admin Actions</h3>
              <div className="space-y-1">
                {[
                  { label: 'Manage users', href: '/admin/users' },
                  { label: 'View reports', href: '/admin/reports' },
                  { label: 'Platform settings', href: '/admin/settings' },
                ].map(({ label, href }) => (
                  <Link key={href} href={href} className="flex items-center justify-between p-2.5 rounded-lg hover:bg-accent transition-colors text-sm font-medium">
                    {label}<ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
                  </Link>
                ))}
              </div>
            </Card>

            {/* System health */}
            <Card className="p-4">
              <h3 className="font-semibold text-sm mb-3">System Health</h3>
              <div className="space-y-3">
                {[
                  { label: 'API Response', value: '142ms', status: 'good' },
                  { label: 'DB Queries', value: '98ms', status: 'good' },
                  { label: 'Uptime', value: '99.97%', status: 'good' },
                  { label: 'Error Rate', value: '0.02%', status: 'good' },
                ].map(({ label, value, status }) => (
                  <div key={label} className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{label}</span>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="text-sm font-medium">{value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
