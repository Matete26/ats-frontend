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
import { formatDate, timeAgo } from '@/lib/utils'
import { Users, Search, Shield, UserCheck, UserX, Trash2, MoreHorizontal, Filter, Download, Edit, Mail } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'

const mockUsersData = [
  { _id: 'u1', name: 'Alice Johnson', email: 'alice@example.com', role: 'candidate', status: 'active', joinedAt: new Date(Date.now() - 30 * 86400000), lastActive: new Date(Date.now() - 1 * 3600000), applications: 7 },
  { _id: 'u2', name: 'Bob Smith', email: 'bob@example.com', role: 'recruiter', status: 'active', joinedAt: new Date(Date.now() - 60 * 86400000), lastActive: new Date(Date.now() - 2 * 3600000), jobsPosted: 12 },
  { _id: 'u3', name: 'Carol White', email: 'carol@example.com', role: 'candidate', status: 'suspended', joinedAt: new Date(Date.now() - 90 * 86400000), lastActive: new Date(Date.now() - 10 * 86400000), applications: 2 },
  { _id: 'u4', name: 'David Brown', email: 'david@example.com', role: 'recruiter', status: 'active', joinedAt: new Date(Date.now() - 45 * 86400000), lastActive: new Date(Date.now() - 3 * 3600000), jobsPosted: 8 },
  { _id: 'u5', name: 'Emily Davis', email: 'emily@example.com', role: 'candidate', status: 'active', joinedAt: new Date(Date.now() - 15 * 86400000), lastActive: new Date(Date.now() - 30 * 60000), applications: 4 },
  { _id: 'u6', name: 'Frank Miller', email: 'frank@example.com', role: 'admin', status: 'active', joinedAt: new Date(Date.now() - 180 * 86400000), lastActive: new Date(Date.now() - 30 * 60000) },
  { _id: 'u7', name: 'Grace Lee', email: 'grace@example.com', role: 'candidate', status: 'active', joinedAt: new Date(Date.now() - 5 * 86400000), lastActive: new Date(Date.now() - 2 * 3600000), applications: 1 },
  { _id: 'u8', name: 'Henry Wilson', email: 'henry@example.com', role: 'recruiter', status: 'suspended', joinedAt: new Date(Date.now() - 120 * 86400000), lastActive: new Date(Date.now() - 20 * 86400000), jobsPosted: 3 },
]

const ROLE_STYLES = {
  admin: 'bg-red-500/10 text-red-600 dark:text-red-400',
  recruiter: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
  candidate: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
}

function UserRow({ user, onSuspend, onDelete, onEdit }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <motion.tr layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
      <td className="px-4 py-3.5">
        <div className="flex items-center gap-3">
          <Avatar name={user.name} size="sm" />
          <div>
            <p className="font-medium text-sm">{user.name}</p>
            <p className="text-xs text-muted-foreground">{user.email}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-3.5">
        <span className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${ROLE_STYLES[user.role]}`}>{user.role}</span>
      </td>
      <td className="px-4 py-3.5"><Badge status={user.status} size="sm">{user.status}</Badge></td>
      <td className="px-4 py-3.5 text-sm text-muted-foreground hidden md:table-cell">{formatDate(user.joinedAt, 'MMM dd, yyyy')}</td>
      <td className="px-4 py-3.5 text-sm text-muted-foreground hidden lg:table-cell">{timeAgo(user.lastActive)}</td>
      <td className="px-4 py-3.5">
        <div className="relative flex items-center gap-1">
          <Button variant="ghost" size="icon-sm" onClick={() => onEdit(user)}><Edit className="w-3.5 h-3.5" /></Button>
          <Button variant="ghost" size="icon-sm" onClick={() => onSuspend(user)}
            className={user.status === 'active' ? 'hover:text-yellow-500' : 'hover:text-emerald-500'}>
            {user.status === 'active' ? <UserX className="w-3.5 h-3.5" /> : <UserCheck className="w-3.5 h-3.5" />}
          </Button>
          <Button variant="ghost" size="icon-sm" onClick={() => onDelete(user)} className="hover:text-destructive">
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      </td>
    </motion.tr>
  )
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState(mockUsersData)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [editTarget, setEditTarget] = useState(null)

  const filtered = users.filter(u => {
    const matchSearch = !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
    const matchRole = !roleFilter || u.role === roleFilter
    const matchStatus = !statusFilter || u.status === statusFilter
    return matchSearch && matchRole && matchStatus
  })

  const handleSuspend = (user) => {
    setUsers(prev => prev.map(u => u._id === user._id ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u))
    toast.success(user.status === 'active' ? `${user.name} suspended` : `${user.name} reactivated`)
  }

  const handleDelete = (user) => {
    setUsers(prev => prev.filter(u => u._id !== user._id))
    setDeleteTarget(null)
    toast.success(`${user.name} deleted`)
  }

  const handleRoleChange = (userId, newRole) => {
    setUsers(prev => prev.map(u => u._id === userId ? { ...u, role: newRole } : u))
    setEditTarget(null)
    toast.success('Role updated')
  }

  const stats = {
    total: users.length,
    admins: users.filter(u => u.role === 'admin').length,
    recruiters: users.filter(u => u.role === 'recruiter').length,
    candidates: users.filter(u => u.role === 'candidate').length,
    suspended: users.filter(u => u.status === 'suspended').length,
  }

  return (
    <DashboardLayout requiredRole="admin">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">User Management</h1>
            <p className="text-muted-foreground text-sm mt-1">{stats.total} total users on platform</p>
          </div>
          <Button variant="outline"><Download className="w-4 h-4" /> Export CSV</Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total Users', value: stats.total, color: 'text-foreground' },
            { label: 'Recruiters', value: stats.recruiters, color: 'text-indigo-500' },
            { label: 'Candidates', value: stats.candidates, color: 'text-emerald-500' },
            { label: 'Suspended', value: stats.suspended, color: 'text-red-500' },
          ].map(({ label, value, color }) => (
            <div key={label} className="p-4 rounded-xl border border-border bg-card text-center">
              <p className={`text-2xl font-bold ${color}`}>{value}</p>
              <p className="text-xs text-muted-foreground mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Input placeholder="Search users..." icon={Search} className="sm:max-w-xs" onChange={e => setSearch(e.target.value)} />
          <Select className="sm:w-40" value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>
            <option value="">All roles</option>
            <option value="admin">Admin</option>
            <option value="recruiter">Recruiter</option>
            <option value="candidate">Candidate</option>
          </Select>
          <Select className="sm:w-40" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option value="">All statuses</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
          </Select>
        </div>

        {/* Table */}
        <div className="rounded-xl border border-border overflow-hidden">
          {filtered.length === 0 ? (
            <EmptyState icon={Users} title="No users found" description="Try adjusting your search or filters." />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-border bg-muted/30">
                  <tr>
                    {['User', 'Role', 'Status', 'Joined', 'Last Active', 'Actions'].map(h => (
                      <th key={h} className={`px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase ${h === 'Joined' ? 'hidden md:table-cell' : h === 'Last Active' ? 'hidden lg:table-cell' : ''}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {filtered.map(user => (
                      <UserRow key={user._id} user={user} onSuspend={handleSuspend} onDelete={setDeleteTarget} onEdit={setEditTarget} />
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Delete confirm */}
      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title={`Delete ${deleteTarget?.name}?`} description="This action cannot be undone. All user data will be permanently deleted.">
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancel</Button>
          <Button variant="destructive" onClick={() => handleDelete(deleteTarget)}>Delete User</Button>
        </div>
      </Modal>

      {/* Edit role */}
      {editTarget && (
        <Modal open={!!editTarget} onClose={() => setEditTarget(null)} title={`Edit — ${editTarget?.name}`} size="sm">
          <div className="space-y-4">
            <Select label="Role" defaultValue={editTarget.role}>
              <option value="admin">Admin</option>
              <option value="recruiter">Recruiter</option>
              <option value="candidate">Candidate</option>
            </Select>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setEditTarget(null)}>Cancel</Button>
              <Button onClick={() => handleRoleChange(editTarget._id, 'recruiter')}>Save Changes</Button>
            </div>
          </div>
        </Modal>
      )}
    </DashboardLayout>
  )
}
