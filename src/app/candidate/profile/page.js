'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import useAuthStore from '@/store/authStore'
import toast from 'react-hot-toast'
import { User, Mail, Phone, MapPin, Linkedin, Github, Globe, Plus, X, Upload, Briefcase, GraduationCap, Star, Camera, Save, Edit3 } from 'lucide-react'
import { motion } from 'framer-motion'

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  location: z.string().optional(),
  bio: z.string().max(500).optional(),
  linkedin: z.string().url().optional().or(z.literal('')),
  github: z.string().url().optional().or(z.literal('')),
  website: z.string().url().optional().or(z.literal('')),
})

const defaultSkills = ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS']
const defaultExp = [{ title: 'Frontend Engineer', company: 'Acme Corp', start: '2022-01', end: '', current: true }]
const defaultEdu = [{ degree: 'B.Sc. Computer Science', institution: 'University of Lagos', year: '2021' }]

export default function CandidateProfilePage() {
  const { user, updateUser } = useAuthStore()
  const [editing, setEditing] = useState(false)
  const [skills, setSkills] = useState(user?.skills || defaultSkills)
  const [newSkill, setNewSkill] = useState('')
  const [experience] = useState(defaultExp)
  const [education] = useState(defaultEdu)
  const [activeTab, setActiveTab] = useState('overview')

  const { register, handleSubmit, formState: { errors, isDirty } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: user?.name || '', email: user?.email || '', phone: user?.phone || '', location: user?.location || '', bio: user?.bio || '', linkedin: user?.linkedin || '', github: user?.github || '', website: user?.website || '' },
  })

  const onSubmit = (data) => {
    updateUser(data)
    toast.success('Profile updated!')
    setEditing(false)
  }

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()])
      setNewSkill('')
    }
  }

  const tabs = ['overview', 'experience', 'education', 'resume']

  return (
    <DashboardLayout requiredRole="candidate">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">My Profile</h1>
            <p className="text-muted-foreground text-sm mt-1">Manage your professional profile</p>
          </div>
          <Button onClick={() => setEditing(!editing)} variant={editing ? 'outline' : 'default'}>
            {editing ? <><X className="w-4 h-4" /> Cancel</> : <><Edit3 className="w-4 h-4" /> Edit Profile</>}
          </Button>
        </div>

        {/* Profile hero */}
        <Card className="p-6">
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div className="relative">
              <Avatar src={user?.avatar} name={user?.name} size="2xl" />
              {editing && (
                <button className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:bg-primary/90 transition-colors">
                  <Camera className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <div className="flex-1 min-w-0">
              {editing ? (
                <form id="profile-form" onSubmit={handleSubmit(onSubmit)} className="grid sm:grid-cols-2 gap-4">
                  <Input label="Full Name" icon={User} error={errors.name?.message} {...register('name')} />
                  <Input label="Email" type="email" icon={Mail} error={errors.email?.message} {...register('email')} />
                  <Input label="Phone" icon={Phone} {...register('phone')} />
                  <Input label="Location" icon={MapPin} {...register('location')} />
                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium mb-1.5 block">Bio</label>
                    <textarea rows={3} placeholder="Tell recruiters about yourself..." className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm resize-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" {...register('bio')} />
                  </div>
                  <Input label="LinkedIn" icon={Linkedin} placeholder="https://linkedin.com/in/..." {...register('linkedin')} />
                  <Input label="GitHub" icon={Github} placeholder="https://github.com/..." {...register('github')} />
                  <div className="sm:col-span-2 flex justify-end gap-3 pt-2">
                    <Button type="submit" form="profile-form"><Save className="w-4 h-4" /> Save Changes</Button>
                  </div>
                </form>
              ) : (
                <>
                  <h2 className="text-2xl font-bold">{user?.name || 'Your Name'}</h2>
                  <p className="text-muted-foreground mt-1">{user?.bio || 'Frontend Engineer passionate about building great user experiences'}</p>
                  <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
                    {user?.email && <span className="flex items-center gap-1.5"><Mail className="w-4 h-4" />{user.email}</span>}
                    {user?.location && <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{user.location}</span>}
                    {user?.phone && <span className="flex items-center gap-1.5"><Phone className="w-4 h-4" />{user.phone}</span>}
                  </div>
                  <div className="flex gap-3 mt-4">
                    <Badge status="active">Open to work</Badge>
                    <Badge variant="secondary">Available immediately</Badge>
                  </div>
                </>
              )}
            </div>
          </div>
        </Card>

        {/* Tab nav */}
        <div className="flex gap-1 p-1 rounded-xl bg-muted w-fit">
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${activeTab === t ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
              {t}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          {activeTab === 'overview' && (
            <Card>
              <CardHeader><CardTitle>Skills</CardTitle></CardHeader>
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-2 mb-4">
                  {skills.map(skill => (
                    <span key={skill} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
                      {skill}
                      {editing && <button onClick={() => setSkills(skills.filter(s => s !== skill))} className="hover:text-destructive"><X className="w-3 h-3" /></button>}
                    </span>
                  ))}
                </div>
                {editing && (
                  <div className="flex gap-2 mt-3">
                    <Input placeholder="Add a skill..." value={newSkill} onChange={e => setNewSkill(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill())} />
                    <Button variant="outline" onClick={addSkill}><Plus className="w-4 h-4" /></Button>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {activeTab === 'experience' && (
            <div className="space-y-4">
              {experience.map((exp, i) => (
                <Card key={i} className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0"><Briefcase className="w-5 h-5 text-primary" /></div>
                    <div>
                      <h3 className="font-semibold">{exp.title}</h3>
                      <p className="text-sm text-muted-foreground">{exp.company}</p>
                      <p className="text-xs text-muted-foreground mt-1">{exp.start} — {exp.current ? 'Present' : exp.end}</p>
                    </div>
                  </div>
                </Card>
              ))}
              {editing && <Button variant="outline" className="w-full"><Plus className="w-4 h-4" /> Add Experience</Button>}
            </div>
          )}

          {activeTab === 'education' && (
            <div className="space-y-4">
              {education.map((edu, i) => (
                <Card key={i} className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0"><GraduationCap className="w-5 h-5 text-purple-500" /></div>
                    <div>
                      <h3 className="font-semibold">{edu.degree}</h3>
                      <p className="text-sm text-muted-foreground">{edu.institution}</p>
                      <p className="text-xs text-muted-foreground mt-1">Class of {edu.year}</p>
                    </div>
                  </div>
                </Card>
              ))}
              {editing && <Button variant="outline" className="w-full"><Plus className="w-4 h-4" /> Add Education</Button>}
            </div>
          )}

          {activeTab === 'resume' && (
            <Card className="p-8">
              <div className="border-2 border-dashed border-border rounded-2xl p-12 text-center hover:border-primary/40 transition-colors cursor-pointer">
                <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">Upload your resume</h3>
                <p className="text-sm text-muted-foreground mb-4">PDF or DOCX up to 10MB</p>
                <Button variant="outline">Choose file</Button>
              </div>
            </Card>
          )}
        </motion.div>
      </div>
    </DashboardLayout>
  )
}
