'use client'
import { useState, useCallback } from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { SkeletonCard } from '@/components/ui/Skeleton'
import { EmptyState } from '@/components/ui/EmptyState'
import { Modal } from '@/components/ui/Modal'
import { useJobs, useSaveJob, useApplyForJob } from '@/hooks/useJobs'
import { formatSalary, formatDate, debounce, WORK_MODES, JOB_TYPES, EXPERIENCE_LEVELS, DEPARTMENTS } from '@/lib/utils'
import { Search, MapPin, Clock, Bookmark, BookmarkCheck, Send, Briefcase, DollarSign, Filter, X, Building2, Users, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

function JobCard({ job, onApply, onSave, saved }) {
  return (
    <motion.div layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}>
      <Card hover className="p-5 group">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
              <Building2 className="w-6 h-6 text-primary" />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-base truncate">{job.title}</h3>
              <p className="text-sm text-muted-foreground">{job.department}</p>
            </div>
          </div>
          <button onClick={() => onSave(job._id)} className="text-muted-foreground hover:text-primary transition-colors shrink-0">
            {saved ? <BookmarkCheck className="w-5 h-5 text-primary" /> : <Bookmark className="w-5 h-5" />}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="w-3.5 h-3.5" />{job.location || job.workMode}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="w-3.5 h-3.5" />{job.type}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <DollarSign className="w-3.5 h-3.5" />{formatSalary(job.salaryMin, job.salaryMax)}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <Users className="w-3.5 h-3.5" />{job.applicantsCount || 0} applicants
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {(job.skills || []).slice(0, 4).map(skill => (
            <Badge key={skill} variant="secondary" size="sm">{skill}</Badge>
          ))}
          {(job.skills?.length || 0) > 4 && <Badge variant="outline" size="sm">+{job.skills.length - 4}</Badge>}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{formatDate(job.postedAt, 'MMM dd')}</span>
          <div className="flex gap-2">
            <Badge status={job.workMode === 'Remote' ? 'active' : 'draft'} size="sm">{job.workMode}</Badge>
            <Button size="sm" onClick={() => onApply(job)}>
              <Send className="w-3.5 h-3.5" /> Apply
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

function ApplyModal({ job, onClose, onSubmit, loading }) {
  const [coverLetter, setCoverLetter] = useState('')
  if (!job) return null
  return (
    <Modal open={!!job} onClose={onClose} title={`Apply — ${job.title}`} description="Submit your application for this position" size="lg">
      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-muted/50 space-y-1">
          <p className="font-medium">{job.title}</p>
          <p className="text-sm text-muted-foreground">{job.department} · {job.workMode} · {formatSalary(job.salaryMin, job.salaryMax)}</p>
        </div>
        <div>
          <label className="text-sm font-medium mb-1.5 block">Resume</label>
          <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/40 transition-colors cursor-pointer">
            <Briefcase className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm font-medium">Upload Resume</p>
            <p className="text-xs text-muted-foreground mt-1">PDF, DOC up to 10MB</p>
          </div>
        </div>
        <div>
          <label className="text-sm font-medium mb-1.5 block">Cover Letter <span className="text-muted-foreground font-normal">(optional)</span></label>
          <textarea
            value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)}
            rows={5}
            placeholder="Tell them why you're the perfect fit..."
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm resize-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
        <div className="flex gap-3 justify-end">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={() => onSubmit({ jobId: job._id, coverLetter })} loading={loading}>Submit Application</Button>
        </div>
      </div>
    </Modal>
  )
}

export default function CandidateJobsPage() {
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState({ workMode: '', type: '', department: '', experienceLevel: '' })
  const [page, setPage] = useState(1)
  const [applyJob, setApplyJob] = useState(null)
  const [savedJobs, setSavedJobs] = useState(new Set())
  const [filtersOpen, setFiltersOpen] = useState(false)

  const { data, isLoading } = useJobs({ search, ...filters, page, limit: 9 })
  const { mutate: saveJob } = useSaveJob()
  const { mutate: applyForJob, isPending: applying } = useApplyForJob()

  const jobs = data?.data || []
  const total = data?.total || 0

  const handleSearch = useCallback(debounce((v) => { setSearch(v); setPage(1) }), [])

  const handleSave = (id) => {
    saveJob(id)
    setSavedJobs(prev => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s })
  }

  const handleApply = (data) => {
    applyForJob(data, { onSuccess: () => setApplyJob(null) })
  }

  const activeFilters = Object.values(filters).filter(Boolean).length

  return (
    <DashboardLayout requiredRole="candidate">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Browse Jobs</h1>
          <p className="text-muted-foreground text-sm mt-1">{total} positions available</p>
        </div>

        {/* Search and filter bar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <Input
              placeholder="Search job titles, skills, companies..."
              icon={Search}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>
          <Button variant="outline" onClick={() => setFiltersOpen(!filtersOpen)} className="gap-2 shrink-0">
            <Filter className="w-4 h-4" />
            Filters
            {activeFilters > 0 && <Badge size="sm">{activeFilters}</Badge>}
          </Button>
        </div>

        {/* Filter panel */}
        <AnimatePresence>
          {filtersOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
              <Card className="p-4">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <Select label="Work Mode" value={filters.workMode} onChange={(e) => setFilters(p => ({ ...p, workMode: e.target.value }))}>
                    <option value="">All modes</option>
                    {WORK_MODES.map(m => <option key={m} value={m}>{m}</option>)}
                  </Select>
                  <Select label="Job Type" value={filters.type} onChange={(e) => setFilters(p => ({ ...p, type: e.target.value }))}>
                    <option value="">All types</option>
                    {JOB_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </Select>
                  <Select label="Department" value={filters.department} onChange={(e) => setFilters(p => ({ ...p, department: e.target.value }))}>
                    <option value="">All departments</option>
                    {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                  </Select>
                  <Select label="Experience" value={filters.experienceLevel} onChange={(e) => setFilters(p => ({ ...p, experienceLevel: e.target.value }))}>
                    <option value="">All levels</option>
                    {EXPERIENCE_LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                  </Select>
                </div>
                {activeFilters > 0 && (
                  <Button variant="ghost" size="sm" onClick={() => setFilters({ workMode: '', type: '', department: '', experienceLevel: '' })} className="mt-3 text-destructive">
                    <X className="w-4 h-4" /> Clear filters
                  </Button>
                )}
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Jobs grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : jobs.length === 0 ? (
          <EmptyState icon={Briefcase} title="No jobs found" description="Try adjusting your search or filters to find more opportunities." />
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            <AnimatePresence>
              {jobs.map((job) => (
                <JobCard key={job._id} job={job} onApply={setApplyJob} onSave={handleSave} saved={savedJobs.has(job._id)} />
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Pagination */}
        {total > 9 && (
          <div className="flex items-center justify-center gap-3">
            <Button variant="outline" size="sm" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-sm text-muted-foreground">Page {page} of {Math.ceil(total / 9)}</span>
            <Button variant="outline" size="sm" onClick={() => setPage(p => p + 1)} disabled={page >= Math.ceil(total / 9)}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>

      <ApplyModal job={applyJob} onClose={() => setApplyJob(null)} onSubmit={handleApply} loading={applying} />
    </DashboardLayout>
  )
}
