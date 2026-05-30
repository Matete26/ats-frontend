'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Modal } from '@/components/ui/Modal'
import { EmptyState } from '@/components/ui/EmptyState'
import { SkeletonCard } from '@/components/ui/Skeleton'
import { useJobs, useCreateJob, useDeleteJob, useUpdateJob } from '@/hooks/useJobs'
import { formatDate, formatSalary, WORK_MODES, JOB_TYPES, EXPERIENCE_LEVELS, DEPARTMENTS } from '@/lib/utils'
import { Plus, Briefcase, Users, Eye, Edit, Trash2, Globe, EyeOff, Clock, Search, DollarSign } from 'lucide-react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'

const jobSchema = z.object({
  title: z.string().min(3, 'Title required'),
  department: z.string().min(1, 'Department required'),
  location: z.string().min(1, 'Location required'),
  workMode: z.enum(['Remote', 'Hybrid', 'On-site']),
  type: z.string().min(1),
  experienceLevel: z.string().min(1),
  salaryMin: z.coerce.number().min(0).optional(),
  salaryMax: z.coerce.number().min(0).optional(),
  description: z.string().min(50, 'Description must be at least 50 characters'),
})

function JobFormModal({ open, onClose, defaultValues, onSubmit, loading }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(jobSchema),
    defaultValues: defaultValues || { workMode: 'Remote', type: 'Full-time', experienceLevel: 'Mid-Level' },
  })
  return (
    <Modal open={open} onClose={onClose} title={defaultValues ? 'Edit Job' : 'Post New Job'} size="xl">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <Input label="Job Title" placeholder="e.g. Senior Frontend Engineer" error={errors.title?.message} {...register('title')} />
          </div>
          <Select label="Department" error={errors.department?.message} {...register('department')}>
            <option value="">Select department</option>
            {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
          </Select>
          <Input label="Location" placeholder="e.g. San Francisco, CA" error={errors.location?.message} {...register('location')} />
          <Select label="Work Mode" {...register('workMode')}>
            {WORK_MODES.map(m => <option key={m} value={m}>{m}</option>)}
          </Select>
          <Select label="Job Type" {...register('type')}>
            {JOB_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </Select>
          <Select label="Experience Level" {...register('experienceLevel')}>
            {EXPERIENCE_LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
          </Select>
          <div className="grid grid-cols-2 gap-2">
            <Input label="Min Salary ($)" type="number" placeholder="80000" {...register('salaryMin')} />
            <Input label="Max Salary ($)" type="number" placeholder="120000" {...register('salaryMax')} />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm font-medium block mb-1.5">Job Description</label>
            <textarea rows={6} placeholder="Describe the role, responsibilities, and requirements..." className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm resize-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" {...register('description')} />
            {errors.description && <p className="text-xs text-destructive mt-1">{errors.description.message}</p>}
          </div>
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" loading={loading}>{defaultValues ? 'Save Changes' : 'Post Job'}</Button>
        </div>
      </form>
    </Modal>
  )
}

function JobRow({ job, onEdit, onDelete, onTogglePublish }) {
  return (
    <motion.tr layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-border hover:bg-muted/30 transition-colors">
      <td className="px-4 py-4">
        <div>
          <p className="font-medium text-sm">{job.title}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{job.department}</p>
        </div>
      </td>
      <td className="px-4 py-4 hidden md:table-cell">
        <span className="text-sm text-muted-foreground">{job.location}</span>
      </td>
      <td className="px-4 py-4 hidden sm:table-cell">
        <Badge status={job.workMode === 'Remote' ? 'active' : 'draft'} size="sm">{job.workMode}</Badge>
      </td>
      <td className="px-4 py-4 text-sm text-muted-foreground hidden lg:table-cell">
        {formatSalary(job.salaryMin, job.salaryMax)}
      </td>
      <td className="px-4 py-4 text-sm text-muted-foreground hidden lg:table-cell">
        <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{job.applicantsCount || 0}</span>
      </td>
      <td className="px-4 py-4">
        <Badge status={job.status} size="sm">{job.status}</Badge>
      </td>
      <td className="px-4 py-4 text-sm text-muted-foreground hidden lg:table-cell">{formatDate(job.postedAt)}</td>
      <td className="px-4 py-4">
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon-sm" onClick={() => onEdit(job)} title="Edit">
            <Edit className="w-3.5 h-3.5" />
          </Button>
          <Button variant="ghost" size="icon-sm" onClick={() => onTogglePublish(job)} title={job.status === 'active' ? 'Unpublish' : 'Publish'}>
            {job.status === 'active' ? <EyeOff className="w-3.5 h-3.5" /> : <Globe className="w-3.5 h-3.5" />}
          </Button>
          <Button variant="ghost" size="icon-sm" onClick={() => onDelete(job._id)} className="hover:text-destructive" title="Delete">
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      </td>
    </motion.tr>
  )
}

export default function RecruiterJobsPage() {
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editJob, setEditJob] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const { data, isLoading } = useJobs({ search, recruiter: 'me' })
  const { mutate: createJob, isPending: creating } = useCreateJob()
  const { mutate: updateJob, isPending: updating } = useUpdateJob()
  const { mutate: deleteJob } = useDeleteJob()

  const jobs = data?.data || []

  const handleCreate = (data) => createJob({ ...data, status: 'active' }, { onSuccess: () => setShowModal(false) })
  const handleEdit = (data) => updateJob({ id: editJob._id, ...data }, { onSuccess: () => setEditJob(null) })
  const handleDelete = (id) => { deleteJob(id); setDeleteConfirm(null) }
  const handleTogglePublish = (job) => updateJob({ id: job._id, status: job.status === 'active' ? 'draft' : 'active' })

  return (
    <DashboardLayout requiredRole="recruiter">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Job Postings</h1>
            <p className="text-muted-foreground text-sm mt-1">{jobs.length} active positions</p>
          </div>
          <Button onClick={() => setShowModal(true)}><Plus className="w-4 h-4" /> Post New Job</Button>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Active', count: jobs.filter(j => j.status === 'active').length, color: 'text-emerald-500' },
            { label: 'Draft', count: jobs.filter(j => j.status === 'draft').length, color: 'text-yellow-500' },
            { label: 'Closed', count: jobs.filter(j => j.status === 'closed').length, color: 'text-red-500' },
          ].map(({ label, count, color }) => (
            <div key={label} className="p-4 rounded-xl border border-border bg-card text-center">
              <p className={`text-2xl font-bold ${color}`}>{count}</p>
              <p className="text-xs text-muted-foreground mt-1">{label}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <Input placeholder="Search jobs..." icon={Search} className="max-w-sm" onChange={e => setSearch(e.target.value)} />
        </div>

        {/* Jobs table */}
        <div className="rounded-xl border border-border overflow-hidden">
          {isLoading ? (
            <div className="p-4 space-y-4">{Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}</div>
          ) : jobs.length === 0 ? (
            <EmptyState icon={Briefcase} title="No jobs posted yet" description="Create your first job posting to start attracting candidates." action={() => setShowModal(true)} actionLabel="Post a job" />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-border bg-muted/30">
                  <tr>
                    {['Title', 'Location', 'Mode', 'Salary', 'Applicants', 'Status', 'Posted', 'Actions'].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        {h === 'Location' || h === 'Mode' ? <span className="hidden md:inline">{h}</span> : h === 'Salary' || h === 'Applicants' || h === 'Posted' ? <span className="hidden lg:inline">{h}</span> : h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {jobs.map(job => (
                    <JobRow key={job._id} job={job} onEdit={setEditJob} onDelete={setDeleteConfirm} onTogglePublish={handleTogglePublish} />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <JobFormModal open={showModal} onClose={() => setShowModal(false)} onSubmit={handleCreate} loading={creating} />
      {editJob && <JobFormModal open={!!editJob} onClose={() => setEditJob(null)} defaultValues={editJob} onSubmit={handleEdit} loading={updating} />}

      <Modal open={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title="Delete Job?" description="This will permanently delete the job posting and all associated data.">
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => setDeleteConfirm(null)}>Cancel</Button>
          <Button variant="destructive" onClick={() => handleDelete(deleteConfirm)}>Delete</Button>
        </div>
      </Modal>
    </DashboardLayout>
  )
}
