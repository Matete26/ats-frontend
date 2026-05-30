'use client'
import { useState } from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Avatar } from '@/components/ui/Avatar'
import { Modal } from '@/components/ui/Modal'
import { EmptyState } from '@/components/ui/EmptyState'
import { useApplications, useUpdateApplicationStatus } from '@/hooks/useApplications'
import { timeAgo, formatDate } from '@/lib/utils'
import { Users, Search, Filter, ChevronDown, Eye, MessageSquare, Calendar, MoveRight, Mail, Phone, FileText, Star, MapPin } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const STAGES = ['applied', 'screening', 'interview', 'assessment', 'offer', 'hired', 'rejected']

const mockCandidates = [
  { _id: 'c1', candidate: { name: 'Alice Johnson', email: 'alice@example.com', phone: '+1 555 0101', location: 'San Francisco, CA', avatar: null }, job: { title: 'Senior Frontend Engineer', _id: 'j1' }, status: 'interview', appliedAt: new Date(Date.now() - 5 * 86400000), score: 92, skills: ['React', 'TypeScript', 'GraphQL'] },
  { _id: 'c2', candidate: { name: 'Bob Martinez', email: 'bob@example.com', phone: '+1 555 0102', location: 'Remote', avatar: null }, job: { title: 'Product Designer', _id: 'j2' }, status: 'screening', appliedAt: new Date(Date.now() - 3 * 86400000), score: 78, skills: ['Figma', 'Prototyping', 'User Research'] },
  { _id: 'c3', candidate: { name: 'Carol Lee', email: 'carol@example.com', phone: '+1 555 0103', location: 'New York, NY', avatar: null }, job: { title: 'Backend Engineer', _id: 'j3' }, status: 'applied', appliedAt: new Date(Date.now() - 1 * 86400000), score: 85, skills: ['Node.js', 'Python', 'AWS'] },
  { _id: 'c4', candidate: { name: 'David Kim', email: 'david@example.com', phone: '+1 555 0104', location: 'Austin, TX', avatar: null }, job: { title: 'Data Scientist', _id: 'j4' }, status: 'offer', appliedAt: new Date(Date.now() - 15 * 86400000), score: 96, skills: ['Python', 'ML', 'TensorFlow'] },
  { _id: 'c5', candidate: { name: 'Emma Wilson', email: 'emma@example.com', phone: '+1 555 0105', location: 'Remote', avatar: null }, job: { title: 'DevOps Engineer', _id: 'j5' }, status: 'assessment', appliedAt: new Date(Date.now() - 8 * 86400000), score: 88, skills: ['AWS', 'Kubernetes', 'Terraform'] },
  { _id: 'c6', candidate: { name: 'Frank Brown', email: 'frank@example.com', phone: '+1 555 0106', location: 'Chicago, IL', avatar: null }, job: { title: 'Senior Frontend Engineer', _id: 'j1' }, status: 'rejected', appliedAt: new Date(Date.now() - 20 * 86400000), score: 62, skills: ['React', 'CSS'] },
]

function ScoreBadge({ score }) {
  const color = score >= 85 ? 'text-emerald-600 bg-emerald-500/10' : score >= 70 ? 'text-yellow-600 bg-yellow-500/10' : 'text-red-600 bg-red-500/10'
  return <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${color}`}>{score}%</span>
}

function CandidateDetailModal({ candidate, onClose, onStageChange }) {
  if (!candidate) return null
  const c = candidate.candidate
  return (
    <Modal open={!!candidate} onClose={onClose} title="Candidate Profile" size="xl">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/40">
          <Avatar name={c.name} size="xl" />
          <div className="flex-1">
            <h2 className="text-xl font-bold">{c.name}</h2>
            <p className="text-muted-foreground text-sm">{candidate.job?.title}</p>
            <div className="flex flex-wrap gap-3 mt-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><Mail className="w-4 h-4" />{c.email}</span>
              {c.phone && <span className="flex items-center gap-1"><Phone className="w-4 h-4" />{c.phone}</span>}
              {c.location && <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{c.location}</span>}
            </div>
          </div>
          <ScoreBadge score={candidate.score} />
        </div>

        {/* Stage pipeline */}
        <div>
          <p className="text-sm font-medium mb-3">Pipeline Stage</p>
          <div className="flex gap-1 overflow-x-auto pb-2">
            {STAGES.filter(s => s !== 'rejected').map(stage => (
              <button key={stage} onClick={() => onStageChange(candidate._id, stage)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${candidate.status === stage ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-accent'}`}>
                {stage.charAt(0).toUpperCase() + stage.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <p className="text-sm font-medium mb-2">Skills</p>
          <div className="flex flex-wrap gap-2">
            {(candidate.skills || []).map(skill => (
              <span key={skill} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">{skill}</span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3 pt-2 border-t border-border">
          <Button size="sm" variant="outline"><Calendar className="w-4 h-4" /> Schedule Interview</Button>
          <Button size="sm" variant="outline"><MessageSquare className="w-4 h-4" /> Send Message</Button>
          <Button size="sm" variant="outline"><FileText className="w-4 h-4" /> View Resume</Button>
          <Button size="sm" variant="destructive" className="ml-auto" onClick={() => onStageChange(candidate._id, 'rejected')}>Reject</Button>
        </div>
      </div>
    </Modal>
  )
}

export default function RecruiterCandidatesPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState(null)
  const { mutate: updateStatus } = useUpdateApplicationStatus()

  const candidates = mockCandidates.filter(c => {
    const matchSearch = !search || c.candidate.name.toLowerCase().includes(search.toLowerCase()) || c.job.title.toLowerCase().includes(search.toLowerCase())
    const matchStatus = !statusFilter || c.status === statusFilter
    return matchSearch && matchStatus
  })

  const handleStageChange = (id, status) => {
    updateStatus({ id, status })
    if (selected?._id === id) setSelected(p => ({ ...p, status }))
  }

  return (
    <DashboardLayout requiredRole="recruiter">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Candidates</h1>
          <p className="text-muted-foreground text-sm mt-1">{candidates.length} candidates in pipeline</p>
        </div>

        {/* Stage summary */}
        <div className="flex gap-3 overflow-x-auto pb-2">
          {STAGES.map(stage => {
            const count = mockCandidates.filter(c => c.status === stage).length
            return (
              <button key={stage} onClick={() => setStatusFilter(statusFilter === stage ? '' : stage)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium whitespace-nowrap transition-all ${statusFilter === stage ? 'bg-primary text-primary-foreground border-primary' : 'border-border hover:border-primary/40'}`}>
                <span className={statusFilter === stage ? 'text-primary-foreground/70' : 'text-muted-foreground'}>{count}</span>
                <span className="capitalize">{stage}</span>
              </button>
            )
          })}
        </div>

        {/* Search */}
        <Input placeholder="Search by name or role..." icon={Search} className="max-w-sm" onChange={e => setSearch(e.target.value)} />

        {/* Candidates table */}
        {candidates.length === 0 ? (
          <EmptyState icon={Users} title="No candidates found" description="Try adjusting your filters." />
        ) : (
          <div className="rounded-xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-border bg-muted/30">
                  <tr>
                    {['Candidate', 'Applied For', 'Status', 'Match Score', 'Applied', 'Actions'].map(h => (
                      <th key={h} className={`px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase ${h === 'Match Score' || h === 'Applied' ? 'hidden lg:table-cell' : ''}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {candidates.map(app => (
                      <motion.tr key={app._id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors cursor-pointer"
                        onClick={() => setSelected(app)}>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-3">
                            <Avatar name={app.candidate.name} size="sm" />
                            <div>
                              <p className="font-medium text-sm">{app.candidate.name}</p>
                              <p className="text-xs text-muted-foreground">{app.candidate.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <p className="text-sm">{app.job.title}</p>
                        </td>
                        <td className="px-4 py-3.5"><Badge status={app.status} size="sm">{app.status}</Badge></td>
                        <td className="px-4 py-3.5 hidden lg:table-cell"><ScoreBadge score={app.score} /></td>
                        <td className="px-4 py-3.5 text-sm text-muted-foreground hidden lg:table-cell">{timeAgo(app.appliedAt)}</td>
                        <td className="px-4 py-3.5">
                          <Button variant="ghost" size="icon-sm" onClick={e => { e.stopPropagation(); setSelected(app) }}><Eye className="w-4 h-4" /></Button>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <CandidateDetailModal candidate={selected} onClose={() => setSelected(null)} onStageChange={handleStageChange} />
    </DashboardLayout>
  )
}
