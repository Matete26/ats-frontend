'use client'
import { useState } from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useTheme } from 'next-themes'
import toast from 'react-hot-toast'
import { Bell, Lock, Moon, Sun, Trash2, Shield, Eye, EyeOff, Monitor } from 'lucide-react'

function ToggleSwitch({ checked, onChange }) {
  return (
    <button onClick={() => onChange(!checked)}
      className={`relative w-11 h-6 rounded-full transition-colors ${checked ? 'bg-primary' : 'bg-muted-foreground/30'}`}>
      <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
  )
}

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const [notifications, setNotifications] = useState({ email: true, browser: true, jobAlerts: true, applicationUpdates: true, messages: false, marketing: false })
  const [showCurrentPw, setShowCurrentPw] = useState(false)
  const [showNewPw, setShowNewPw] = useState(false)
  const [activeSection, setActiveSection] = useState('notifications')

  const sections = [
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Sun },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'danger', label: 'Danger Zone', icon: Trash2 },
  ]

  return (
    <DashboardLayout requiredRole="candidate">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage your account preferences</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar nav */}
          <div className="lg:w-56 shrink-0">
            <div className="space-y-1">
              {sections.map(({ id, label, icon: Icon }) => (
                <button key={id} onClick={() => setActiveSection(id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${activeSection === id ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground'}`}>
                  <Icon className="w-4 h-4" />{label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 space-y-4">
            {activeSection === 'notifications' && (
              <Card>
                <CardHeader><CardTitle>Notification Preferences</CardTitle><CardDescription>Choose how and when you receive notifications</CardDescription></CardHeader>
                <CardContent className="pt-0 space-y-4">
                  {Object.entries(notifications).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div>
                        <p className="font-medium text-sm capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {key === 'email' ? 'Receive notifications via email' :
                           key === 'browser' ? 'Push notifications in your browser' :
                           key === 'jobAlerts' ? 'Get alerted about new matching jobs' :
                           key === 'applicationUpdates' ? 'Status changes on your applications' :
                           key === 'messages' ? 'Messages from recruiters' : 'Product news and updates'}
                        </p>
                      </div>
                      <ToggleSwitch checked={value} onChange={(v) => setNotifications(p => ({ ...p, [key]: v }))} />
                    </div>
                  ))}
                  <Button onClick={() => toast.success('Preferences saved!')} className="mt-2">Save preferences</Button>
                </CardContent>
              </Card>
            )}

            {activeSection === 'appearance' && (
              <Card>
                <CardHeader><CardTitle>Appearance</CardTitle><CardDescription>Customize how TalentFlow looks for you</CardDescription></CardHeader>
                <CardContent className="pt-0">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'light', label: 'Light', icon: Sun },
                      { id: 'dark', label: 'Dark', icon: Moon },
                      { id: 'system', label: 'System', icon: Monitor },
                    ].map(({ id, label, icon: Icon }) => (
                      <button key={id} onClick={() => setTheme(id)}
                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${theme === id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40'}`}>
                        <Icon className={`w-5 h-5 ${theme === id ? 'text-primary' : 'text-muted-foreground'}`} />
                        <span className="text-sm font-medium">{label}</span>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {activeSection === 'security' && (
              <Card>
                <CardHeader><CardTitle>Change Password</CardTitle><CardDescription>Update your password to keep your account secure</CardDescription></CardHeader>
                <CardContent className="pt-0 space-y-4">
                  <Input label="Current password" type={showCurrentPw ? 'text' : 'password'} icon={Lock}
                    rightElement={<button type="button" onClick={() => setShowCurrentPw(!showCurrentPw)} className="text-muted-foreground">{showCurrentPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>} />
                  <Input label="New password" type={showNewPw ? 'text' : 'password'} icon={Lock}
                    rightElement={<button type="button" onClick={() => setShowNewPw(!showNewPw)} className="text-muted-foreground">{showNewPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>} />
                  <Input label="Confirm new password" type="password" icon={Lock} />
                  <Button onClick={() => toast.success('Password updated!')}>Update password</Button>
                </CardContent>
              </Card>
            )}

            {activeSection === 'privacy' && (
              <Card>
                <CardHeader><CardTitle>Privacy Settings</CardTitle><CardDescription>Control your profile visibility and data</CardDescription></CardHeader>
                <CardContent className="pt-0 space-y-4">
                  {[
                    { label: 'Profile visible to recruiters', desc: 'Allow recruiters to find and view your profile', val: true },
                    { label: 'Show email to recruiters', desc: 'Recruiters can see your email address', val: false },
                    { label: 'Open to opportunities', desc: 'Signal that you are open to new roles', val: true },
                  ].map(({ label, desc, val }) => (
                    <div key={label} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div><p className="font-medium text-sm">{label}</p><p className="text-xs text-muted-foreground mt-0.5">{desc}</p></div>
                      <ToggleSwitch checked={val} onChange={() => {}} />
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {activeSection === 'danger' && (
              <Card className="border-destructive/30">
                <CardHeader><CardTitle className="text-destructive">Danger Zone</CardTitle><CardDescription>Irreversible and destructive actions</CardDescription></CardHeader>
                <CardContent className="pt-0 space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-xl border border-destructive/30 bg-destructive/5">
                    <div><p className="font-medium">Delete account</p><p className="text-sm text-muted-foreground mt-0.5">Permanently delete your account and all data</p></div>
                    <Button variant="destructive" size="sm" onClick={() => toast.error('Please contact support to delete your account')}>Delete account</Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
