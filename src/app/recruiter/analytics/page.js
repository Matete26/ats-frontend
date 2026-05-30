'use client'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { useApplicationsOverTime, useHiringFunnel, useCandidateSources } from '@/hooks/useAnalytics'
import { mockAnalytics } from '@/services/mockData'
import { TrendingUp, TrendingDown, Users, Clock, Target, Award } from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis
} from 'recharts'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-border bg-card px-4 py-3 text-sm shadow-xl">
      {label && <p className="font-semibold mb-2 text-foreground">{label}</p>}
      {payload.map(p => (
        <p key={p.name} className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: p.color }} />
          <span className="text-muted-foreground capitalize">{p.name}:</span>
          <span className="font-medium text-foreground">{p.value}</span>
        </p>
      ))}
    </div>
  )
}

const recruiterData = [
  { name: 'Sarah C', filled: 8, time: 22, score: 91 },
  { name: 'Mike R', filled: 6, time: 28, score: 84 },
  { name: 'Alex K', filled: 10, time: 19, score: 95 },
  { name: 'Emily J', filled: 5, time: 31, score: 78 },
  { name: 'David P', filled: 7, time: 24, score: 87 },
]

const jobPerformance = [
  { title: 'Sr. Frontend Eng', views: 1240, applications: 87, convRate: 7.0, timeToFill: 18 },
  { title: 'Product Designer', views: 980, applications: 63, convRate: 6.4, timeToFill: 24 },
  { title: 'Data Scientist', views: 820, applications: 54, convRate: 6.6, timeToFill: 22 },
  { title: 'Backend Engineer', views: 1100, applications: 71, convRate: 6.5, timeToFill: 20 },
  { title: 'DevOps Engineer', views: 650, applications: 38, convRate: 5.8, timeToFill: 27 },
]

export default function RecruiterAnalyticsPage() {
  const { data: appsTrend } = useApplicationsOverTime()
  const { data: funnel } = useHiringFunnel()
  const { data: sources } = useCandidateSources()

  const trend = appsTrend || mockAnalytics.applicationsOverTime
  const funnelData = funnel || mockAnalytics.hiringFunnel
  const sourcesData = sources || mockAnalytics.candidateSources

  const kpis = [
    { label: 'Avg. Time to Hire', value: '24 days', icon: Clock, change: '-3 days', up: true },
    { label: 'Offer Accept Rate', value: '78%', icon: Target, change: '+5%', up: true },
    { label: 'Quality of Hire', value: '8.4/10', icon: Award, change: '+0.3', up: true },
    { label: 'Cost per Hire', value: '$3,240', icon: TrendingDown, change: '-$420', up: true },
  ]

  return (
    <DashboardLayout requiredRole="recruiter">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Analytics & Insights</h1>
          <p className="text-muted-foreground text-sm mt-1">Track your hiring performance and optimize your pipeline</p>
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map(({ label, value, icon: Icon, change, up }) => (
            <Card key={label} className="p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-medium text-muted-foreground">{label}</p>
                <Icon className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold">{value}</p>
              <p className={`text-xs mt-1 flex items-center gap-1 ${up ? 'text-emerald-500' : 'text-red-500'}`}>
                {up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}{change} vs last month
              </p>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Applications over time */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Applications Over Time</CardTitle>
                <Badge variant="secondary">8 months</Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={trend}>
                  <defs>
                    <linearGradient id="gApps" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(238 75% 63%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(238 75% 63%)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gHired" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Area type="monotone" dataKey="applications" stroke="hsl(238 75% 63%)" fill="url(#gApps)" strokeWidth={2} name="Applications" />
                  <Area type="monotone" dataKey="hired" stroke="#10b981" fill="url(#gHired)" strokeWidth={2} name="Hired" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Candidate sources */}
          <Card>
            <CardHeader><CardTitle>Candidate Sources</CardTitle></CardHeader>
            <CardContent className="pt-0">
              <div className="flex items-center gap-6">
                <ResponsiveContainer width="50%" height={200}>
                  <PieChart>
                    <Pie data={sourcesData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                      {sourcesData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex-1 space-y-2.5">
                  {sourcesData.map(({ name, value, color }) => (
                    <div key={name} className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full shrink-0" style={{ background: color }} />
                      <span className="text-sm flex-1">{name}</span>
                      <span className="text-sm font-semibold">{value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Hiring funnel */}
          <Card>
            <CardHeader><CardTitle>Hiring Funnel</CardTitle></CardHeader>
            <CardContent className="pt-0">
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={funnelData} layout="vertical" margin={{ left: 20 }}>
                  <XAxis type="number" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis dataKey="stage" type="category" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={80} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" radius={[0, 6, 6, 0]} name="Candidates">
                    {funnelData.map((entry, i) => <Cell key={i} fill={entry.color || 'hsl(238 75% 63%)'} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Recruiter performance */}
          <Card>
            <CardHeader><CardTitle>Team Performance</CardTitle></CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {recruiterData.map(({ name, filled, time, score }) => (
                  <div key={name} className="flex items-center gap-4 py-2 border-b border-border last:border-0">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs shrink-0">{name[0]}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{name}</p>
                      <p className="text-xs text-muted-foreground">{filled} filled · avg {time}d</p>
                    </div>
                    <div className="w-24">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Score</span>
                        <span className="font-semibold">{score}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-1.5">
                        <div className="h-1.5 rounded-full bg-primary" style={{ width: `${score}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Job performance table */}
        <Card>
          <CardHeader><CardTitle>Job Performance</CardTitle></CardHeader>
          <CardContent className="pt-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    {['Job Title', 'Views', 'Applications', 'Conv. Rate', 'Time to Fill'].map(h => (
                      <th key={h} className="py-3 px-4 text-left text-xs font-medium text-muted-foreground uppercase">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {jobPerformance.map(({ title, views, applications, convRate, timeToFill }) => (
                    <tr key={title} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-4 font-medium">{title}</td>
                      <td className="py-3 px-4 text-muted-foreground">{views.toLocaleString()}</td>
                      <td className="py-3 px-4 text-muted-foreground">{applications}</td>
                      <td className="py-3 px-4">
                        <span className={`font-medium ${convRate >= 6.5 ? 'text-emerald-500' : 'text-yellow-500'}`}>{convRate}%</span>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">{timeToFill} days</td>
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
