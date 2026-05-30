'use client'
import { useState } from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { formatDate, formatDate as fd } from '@/lib/utils'
import { Calendar, Clock, Video, MapPin, Plus, ChevronLeft, ChevronRight, Users, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'

const mockInterviews = [
  { _id: 'i1', candidate: { name: 'Alice Johnson', email: 'alice@example.com' }, job: { title: 'Senior Frontend Engineer' }, date: new Date(Date.now() + 1 * 86400000), time: '10:00 AM', duration: 60, type: 'video', status: 'scheduled', interviewer: 'You' },
  { _id: 'i2', candidate: { name: 'David Kim', email: 'david@example.com' }, job: { title: 'Data Scientist' }, date: new Date(Date.now() + 2 * 86400000), time: '2:00 PM', duration: 45, type: 'video', status: 'scheduled', interviewer: 'Sarah Chen' },
  { _id: 'i3', candidate: { name: 'Emma Wilson', email: 'emma@example.com' }, job: { title: 'DevOps Engineer' }, date: new Date(Date.now() + 3 * 86400000), time: '11:00 AM', duration: 60, type: 'onsite', status: 'scheduled', interviewer: 'You' },
  { _id: 'i4', candidate: { name: 'Bob Martinez', email: 'bob@example.com' }, job: { title: 'Product Designer' }, date: new Date(Date.now() - 2 * 86400000), time: '3:00 PM', duration: 45, type: 'video', status: 'completed', interviewer: 'Mike R' },
  { _id: 'i5', candidate: { name: 'Carol Lee', email: 'carol@example.com' }, job: { title: 'Backend Engineer' }, date: new Date(Date.now() - 5 * 86400000), time: '1:00 PM', duration: 30, type: 'phone', status: 'cancelled', interviewer: 'You' },
]

const TYPE_ICONS = { video: Video, onsite: MapPin, phone: Clock }
const STATUS_STYLES = {
  scheduled: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  completed: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  cancelled: 'bg-red-500/10 text-red-600 dark:text-red-400',
}

function InterviewCard({ interview }) {
  const TypeIcon = TYPE_ICONS[interview.type] || Video
  const isPast = interview.date < new Date()
  return (
    <Card className={`p-5 ${isPast ? 'opacity-75' : ''}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3">
          <Avatar name={interview.candidate.name} size="md" />
          <div>
            <p className="font-semibold">{interview.candidate.name}</p>
            <p className="text-sm text-muted-foreground">{interview.job.title}</p>
          </div>
        </div>
        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${STATUS_STYLES[interview.status]}`}>
          {interview.status}
        </span>
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="w-4 h-4" />{formatDate(interview.date, 'EEE, MMM dd yyyy')}
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Clock className="w-4 h-4" />{interview.time} · {interview.duration} min
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <TypeIcon className="w-4 h-4" />{interview.type.charAt(0).toUpperCase() + interview.type.slice(1)} · {interview.interviewer}
        </div>
      </div>
      {interview.status === 'scheduled' && (
        <div className="flex gap-2 mt-4">
          <Button size="sm" className="flex-1"><Video className="w-3.5 h-3.5" /> Join</Button>
          <Button size="sm" variant="outline">Reschedule</Button>
          <Button size="sm" variant="ghost" className="text-destructive hover:bg-destructive/10"><XCircle className="w-3.5 h-3.5" /></Button>
        </div>
      )}
    </Card>
  )
}

function ScheduleModal({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title="Schedule Interview" size="lg">
      <div className="space-y-4">
        <Input label="Candidate Name" placeholder="Search candidates..." />
        <Select label="Position">
          <option>Senior Frontend Engineer</option>
          <option>Data Scientist</option>
          <option>DevOps Engineer</option>
        </Select>
        <div className="grid grid-cols-2 gap-4">
          <Input label="Date" type="date" />
          <Input label="Time" type="time" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Select label="Duration">
            <option value="30">30 minutes</option>
            <option value="45">45 minutes</option>
            <option value="60">1 hour</option>
            <option value="90">1.5 hours</option>
          </Select>
          <Select label="Interview Type">
            <option value="video">Video Call</option>
            <option value="phone">Phone</option>
            <option value="onsite">On-site</option>
          </Select>
        </div>
        <Input label="Meeting Link" placeholder="https://meet.google.com/..." />
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={() => { toast.success('Interview scheduled!'); onClose() }}>Schedule</Button>
        </div>
      </div>
    </Modal>
  )
}

export default function RecruiterInterviewsPage() {
  const [filter, setFilter] = useState('upcoming')
  const [scheduleOpen, setScheduleOpen] = useState(false)

  const upcoming = mockInterviews.filter(i => i.status === 'scheduled' && i.date >= new Date())
  const past = mockInterviews.filter(i => i.status !== 'scheduled' || i.date < new Date())

  const shown = filter === 'upcoming' ? upcoming : filter === 'past' ? past : mockInterviews

  return (
    <DashboardLayout requiredRole="recruiter">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Interviews</h1>
            <p className="text-muted-foreground text-sm mt-1">{upcoming.length} upcoming this week</p>
          </div>
          <Button onClick={() => setScheduleOpen(true)}><Plus className="w-4 h-4" /> Schedule Interview</Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Upcoming', count: upcoming.length, icon: Calendar, color: 'text-blue-500' },
            { label: 'Completed', count: mockInterviews.filter(i => i.status === 'completed').length, icon: CheckCircle, color: 'text-emerald-500' },
            { label: 'Cancelled', count: mockInterviews.filter(i => i.status === 'cancelled').length, icon: XCircle, color: 'text-red-500' },
          ].map(({ label, count, icon: Icon, color }) => (
            <div key={label} className="p-4 rounded-xl border border-border bg-card text-center">
              <Icon className={`w-6 h-6 mx-auto mb-2 ${color}`} />
              <p className="text-2xl font-bold">{count}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-1 p-1 rounded-xl bg-muted w-fit">
          {['upcoming', 'past', 'all'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${filter === f ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
              {f}
            </button>
          ))}
        </div>

        {/* Interview grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {shown.map(interview => (
            <motion.div key={interview._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <InterviewCard interview={interview} />
            </motion.div>
          ))}
        </div>
      </div>

      <ScheduleModal open={scheduleOpen} onClose={() => setScheduleOpen(false)} />
    </DashboardLayout>
  )
}
