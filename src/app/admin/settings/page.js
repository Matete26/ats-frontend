'use client'
import { useState } from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { Settings, Bell, Mail, Shield, Palette, Globe, Key, Zap, CheckCircle, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'

function Toggle({ checked, onChange }) {
  return (
    <button onClick={() => onChange(!checked)}
      className={`relative w-11 h-6 rounded-full transition-colors ${checked ? 'bg-primary' : 'bg-muted-foreground/30'}`}>
      <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
  )
}

export default function AdminSettingsPage() {
  const [section, setSection] = useState('branding')
  const [settings, setSettings] = useState({
    appName: 'TalentFlow ATS',
    supportEmail: 'support@talentflow.com',
    maxJobsPerRecruiter: 20,
    allowPublicJobs: true,
    requireEmailVerification: true,
    twoFactorEnabled: false,
    maintenanceMode: false,
    autoArchiveJobs: true,
    defaultJobExpiry: 30,
    allowCandidateSelfRegister: true,
    smtpHost: 'smtp.sendgrid.net',
    smtpPort: 587,
    emailFrom: 'noreply@talentflow.com',
    slackWebhook: '',
    analyticsEnabled: true,
    auditLogRetention: 90,
  })

  const update = (key, val) => setSettings(p => ({ ...p, [key]: val }))
  const save = () => toast.success('Settings saved!')

  const sections = [
    { id: 'branding', label: 'Branding', icon: Palette },
    { id: 'email', label: 'Email', icon: Mail },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'platform', label: 'Platform', icon: Settings },
    { id: 'integrations', label: 'Integrations', icon: Zap },
  ]

  return (
    <DashboardLayout requiredRole="admin">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Platform Settings</h1>
          <p className="text-muted-foreground text-sm mt-1">Configure your TalentFlow platform</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="lg:w-56 shrink-0 space-y-1">
            {sections.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => setSection(id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${section === id ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground'}`}>
                <Icon className="w-4 h-4" />{label}
              </button>
            ))}
          </div>

          <div className="flex-1 space-y-4">
            {section === 'branding' && (
              <Card>
                <CardHeader><CardTitle>Branding & Identity</CardTitle><CardDescription>Customize your platform appearance</CardDescription></CardHeader>
                <CardContent className="pt-0 space-y-4">
                  <Input label="Platform Name" value={settings.appName} onChange={e => update('appName', e.target.value)} />
                  <Input label="Support Email" type="email" value={settings.supportEmail} onChange={e => update('supportEmail', e.target.value)} />
                  <div>
                    <label className="text-sm font-medium block mb-1.5">Logo</label>
                    <div className="border-2 border-dashed border-border rounded-xl p-6 text-center cursor-pointer hover:border-primary/40 transition-colors">
                      <Palette className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm font-medium">Upload Logo</p>
                      <p className="text-xs text-muted-foreground">PNG or SVG, recommended 200x50px</p>
                    </div>
                  </div>
                  <Button onClick={save}>Save branding</Button>
                </CardContent>
              </Card>
            )}

            {section === 'email' && (
              <Card>
                <CardHeader><CardTitle>Email Configuration</CardTitle><CardDescription>Configure outbound email settings</CardDescription></CardHeader>
                <CardContent className="pt-0 space-y-4">
                  <Input label="SMTP Host" value={settings.smtpHost} onChange={e => update('smtpHost', e.target.value)} />
                  <Input label="SMTP Port" type="number" value={settings.smtpPort} onChange={e => update('smtpPort', parseInt(e.target.value))} />
                  <Input label="From Email" type="email" value={settings.emailFrom} onChange={e => update('emailFrom', e.target.value)} />
                  <div className="p-4 rounded-xl bg-muted/50 flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">SMTP Connected</p>
                      <p className="text-xs text-muted-foreground mt-0.5">Last test: 2 hours ago · 98.4% delivery rate</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" onClick={() => toast.success('Test email sent!')}>Send Test</Button>
                    <Button onClick={save}>Save Settings</Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {section === 'security' && (
              <Card>
                <CardHeader><CardTitle>Security Settings</CardTitle><CardDescription>Manage authentication and access control</CardDescription></CardHeader>
                <CardContent className="pt-0 space-y-4">
                  {[
                    { key: 'requireEmailVerification', label: 'Require Email Verification', desc: 'New users must verify their email before accessing the platform' },
                    { key: 'twoFactorEnabled', label: 'Enable Two-Factor Auth', desc: 'Require 2FA for all admin and recruiter accounts' },
                    { key: 'maintenanceMode', label: 'Maintenance Mode', desc: 'Temporarily disable user access for maintenance' },
                  ].map(({ key, label, desc }) => (
                    <div key={key} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div><p className="font-medium text-sm">{label}</p><p className="text-xs text-muted-foreground mt-0.5">{desc}</p></div>
                      <Toggle checked={settings[key]} onChange={v => update(key, v)} />
                    </div>
                  ))}
                  <Button onClick={save}>Save Settings</Button>
                </CardContent>
              </Card>
            )}

            {section === 'platform' && (
              <Card>
                <CardHeader><CardTitle>Platform Configuration</CardTitle><CardDescription>Core platform behavior settings</CardDescription></CardHeader>
                <CardContent className="pt-0 space-y-4">
                  {[
                    { key: 'allowPublicJobs', label: 'Public Job Board', desc: 'Allow unauthenticated users to view job listings' },
                    { key: 'allowCandidateSelfRegister', label: 'Candidate Self-Registration', desc: 'Allow candidates to create their own accounts' },
                    { key: 'autoArchiveJobs', label: 'Auto-Archive Expired Jobs', desc: 'Automatically archive jobs past their expiry date' },
                    { key: 'analyticsEnabled', label: 'Analytics Tracking', desc: 'Enable platform usage analytics' },
                  ].map(({ key, label, desc }) => (
                    <div key={key} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div><p className="font-medium text-sm">{label}</p><p className="text-xs text-muted-foreground mt-0.5">{desc}</p></div>
                      <Toggle checked={settings[key]} onChange={v => update(key, v)} />
                    </div>
                  ))}
                  <div className="grid sm:grid-cols-2 gap-4 pt-2">
                    <Input label="Max Jobs per Recruiter" type="number" value={settings.maxJobsPerRecruiter} onChange={e => update('maxJobsPerRecruiter', parseInt(e.target.value))} />
                    <Input label="Default Job Expiry (days)" type="number" value={settings.defaultJobExpiry} onChange={e => update('defaultJobExpiry', parseInt(e.target.value))} />
                  </div>
                  <Button onClick={save}>Save Settings</Button>
                </CardContent>
              </Card>
            )}

            {section === 'notifications' && (
              <Card>
                <CardHeader><CardTitle>Notification Settings</CardTitle><CardDescription>Configure platform-wide notification behavior</CardDescription></CardHeader>
                <CardContent className="pt-0 space-y-3">
                  {[
                    { label: 'New user registration alerts', checked: true },
                    { label: 'Suspicious activity alerts', checked: true },
                    { label: 'Weekly platform reports', checked: true },
                    { label: 'System health alerts', checked: true },
                    { label: 'Revenue threshold alerts', checked: false },
                  ].map(({ label, checked }) => (
                    <div key={label} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <p className="font-medium text-sm">{label}</p>
                      <Toggle checked={checked} onChange={() => {}} />
                    </div>
                  ))}
                  <Button onClick={save} className="mt-2">Save Settings</Button>
                </CardContent>
              </Card>
            )}

            {section === 'integrations' && (
              <div className="space-y-4">
                {[
                  { name: 'Slack', desc: 'Send hiring notifications to Slack channels', connected: false },
                  { name: 'Google Calendar', desc: 'Sync interview schedules with Google Calendar', connected: true },
                  { name: 'LinkedIn', desc: 'Post jobs directly to LinkedIn', connected: false },
                  { name: 'Indeed', desc: 'Sync with Indeed job board', connected: true },
                ].map(({ name, desc, connected }) => (
                  <Card key={name} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center font-bold text-sm">{name[0]}</div>
                        <div><p className="font-medium">{name}</p><p className="text-xs text-muted-foreground">{desc}</p></div>
                      </div>
                      <div className="flex items-center gap-3">
                        {connected ? <Badge status="active" size="sm">Connected</Badge> : <Badge variant="secondary" size="sm">Not connected</Badge>}
                        <Button variant="outline" size="sm" onClick={() => toast.success(connected ? `${name} disconnected` : `${name} connected!`)}>
                          {connected ? 'Disconnect' : 'Connect'}
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
