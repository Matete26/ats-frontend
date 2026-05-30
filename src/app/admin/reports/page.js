'use client'
import { useState } from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { mockAnalytics } from '@/services/mockData'
import { formatDate, timeAgo } from '@/lib/utils'
import { BarChart3, Download, Calendar, FileText, TrendingUp, Users, Briefcase, Filter } from 'lucide-react'
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell, Legend } from 'recharts'
import toast from 'react-hot-toast'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-border bg-card px-3 py-2 text-xs shadow-xl">
      {label && <p className="font-semibold mb-1">{label}</p>}
      {payload.map(p => <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}</p>)}
    </div>
  )
}

const auditLog = [
  { id: 'al1', action: 'USER_SUSPENDED', actor: 'Admin (Frank Miller)', target: 'Carol White', ip: '192.168.1.100', time: new Date(Date.now() - 3 * 3600000) },
  { id: 'al2', action: 'JOB_DELETED', actor: 'Recruiter (Bob Smith)', target: 'Junior Developer', ip: '10.0.0.42', time: new Date(Date.now() - 5 * 3600000) },
  { id: 'al3', action: 'SETTINGS_CHANGED', actor: 'Admin (Frank Miller)', target: 'Platform Settings', ip: '192.168.1.100', time: new Date(Date.now() - 8 * 3600000) },
  { id: 'al4', action: 'USER_ROLE_CHANGED', actor: 'Admin (Frank Miller)', target: 'David Brown → Recruiter', ip: '192.168.1.100', time: new Date(Date.now() - 12 * 3600000) },
  { id: 'al5', action: 'BULK_EMAIL_SENT', actor: 'Admin (Frank Miller)', target: '247 candidates', ip: '192.168.1.100', time: new Date(Date.now() - 1 * 86400000) },
]

const ACTION_COLORS = {
  USER_SUSPENDED: 'text-red-500 bg-red-500/10',
  JOB_DELETED: 'text-orange-500 bg-orange-500/10',
  SETTINGS_CHANGED: 'text-blue-500 bg-blue-500/10',
  USER_ROLE_CHANGED: 'text-purple-500 bg-purple-500/10',
  BULK_EMAIL_SENT: 'text-emerald-500 bg-emerald-500/10',
}

export default function AdminReportsPage() {
  const [period, setPeriod] = useState('month')
  const trend = mockAnalytics.applicationsOverTime
  const funnel = mockAnalytics.hiringFunnel
  const sources = mockAnalytics.candidateSources

  return (
    <DashboardLayout requiredRole="admin">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Reports & Audit</h1>
            <p className="text-muted-foreground text-sm mt-1">Platform analytics and activity audit trail</p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={period} onChange={e => setPeriod(e.target.value)} className="w-36">
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </Select>
            <Button variant="outline" onClick={() => toast.success('Report exported!')}><Download className="w-4 h-4" /> Export</Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Applications trend */}
          <Card>
            <CardHeader><CardTitle>Applications vs Hires</CardTitle></CardHeader>
            <CardContent className="pt-0">
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={trend}>
                  <defs>
                    <linearGradient id="rApps" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(238 75% 63%)" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="hsl(238 75% 63%)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="rHired" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Area type="monotone" dataKey="applications" stroke="hsl(238 75% 63%)" fill="url(#rApps)" strokeWidth={2} name="Applications" />
                  <Area type="monotone" dataKey="hired" stroke="#10b981" fill="url(#rHired)" strokeWidth={2} name="Hired" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Hiring funnel bar chart */}
          <Card>
            <CardHeader><CardTitle>Global Hiring Funnel</CardTitle></CardHeader>
            <CardContent className="pt-0">
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={funnel}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="stage" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]} name="Count">
                    {funnel.map((entry, i) => <Cell key={i} fill={entry.color || 'hsl(238 75% 63%)'} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Sources pie */}
          <Card>
            <CardHeader><CardTitle>Candidate Acquisition Sources</CardTitle></CardHeader>
            <CardContent className="pt-0">
              <div className="flex items-center gap-4">
                <ResponsiveContainer width="50%" height={200}>
                  <PieChart>
                    <Pie data={sources} cx="50%" cy="50%" outerRadius={80} dataKey="value" paddingAngle={2}>
                      {sources.map((e, i) => <Cell key={i} fill={e.color} />)}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex-1 space-y-2">
                  {sources.map(({ name, value, color }) => (
                    <div key={name} className="flex items-center gap-2 text-sm">
                      <span className="w-3 h-3 rounded-full shrink-0" style={{ background: color }} />
                      <span className="flex-1 text-muted-foreground">{name}</span>
                      <span className="font-semibold">{value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Top metrics */}
          <Card>
            <CardHeader><CardTitle>Platform KPIs</CardTitle></CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {[
                  { label: 'Total Users', value: '2,847', change: '+124 this month', up: true },
                  { label: 'Active Jobs', value: '234', change: '+12 this week', up: true },
                  { label: 'Applications Processed', value: '18,492', change: '+1,204 this month', up: true },
                  { label: 'Avg. Time to Hire', value: '24 days', change: '-3 days improvement', up: true },
                  { label: 'Platform Uptime', value: '99.97%', change: 'SLA: 99.9%', up: true },
                  { label: 'Avg. Satisfaction Score', value: '4.8/5', change: '+0.2 this quarter', up: true },
                ].map(({ label, value, change, up }) => (
                  <div key={label} className="flex items-center justify-between py-2.5 border-b border-border last:border-0">
                    <span className="text-sm text-muted-foreground">{label}</span>
                    <div className="text-right">
                      <span className="font-semibold text-sm">{value}</span>
                      <p className={`text-[11px] ${up ? 'text-emerald-500' : 'text-red-500'}`}>{change}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Audit log */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Audit Log</CardTitle>
              <Button variant="outline" size="sm" onClick={() => toast.success('Audit log exported!')}><Download className="w-4 h-4" /> Export</Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    {['Action', 'Actor', 'Target', 'IP Address', 'Time'].map(h => (
                      <th key={h} className={`py-3 px-4 text-left text-xs font-medium text-muted-foreground uppercase ${h === 'IP Address' ? 'hidden lg:table-cell' : ''}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {auditLog.map(({ id, action, actor, target, ip, time }) => (
                    <tr key={id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-md text-xs font-medium ${ACTION_COLORS[action] || 'text-muted-foreground bg-muted'}`}>{action}</span>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">{actor}</td>
                      <td className="py-3 px-4">{target}</td>
                      <td className="py-3 px-4 text-muted-foreground hidden lg:table-cell font-mono text-xs">{ip}</td>
                      <td className="py-3 px-4 text-muted-foreground">{timeAgo(time)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
