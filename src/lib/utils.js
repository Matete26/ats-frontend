import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, formatDistanceToNow } from 'date-fns'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatDate(date, fmt = 'MMM dd, yyyy') {
  if (!date) return '—'
  try { return format(new Date(date), fmt) } catch { return '—' }
}

export function timeAgo(date) {
  if (!date) return '—'
  try { return formatDistanceToNow(new Date(date), { addSuffix: true }) } catch { return '—' }
}

export function formatSalary(min, max, currency = '$') {
  const fmt = (n) => n >= 1000 ? `${(n / 1000).toFixed(0)}k` : n
  if (min && max) return `${currency}${fmt(min)} - ${currency}${fmt(max)}`
  if (min) return `${currency}${fmt(min)}+`
  if (max) return `Up to ${currency}${fmt(max)}`
  return 'Competitive'
}

export function getInitials(name) {
  if (!name) return '?'
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
}

export function truncate(str, length = 100) {
  if (!str) return ''
  return str.length > length ? str.slice(0, length) + '...' : str
}

export function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export const STATUS_COLORS = {
  applied:    { bg: 'bg-blue-500/10',    text: 'text-blue-600',    dark: 'dark:text-blue-400',   dot: 'bg-blue-500' },
  screening:  { bg: 'bg-yellow-500/10',  text: 'text-yellow-600',  dark: 'dark:text-yellow-400', dot: 'bg-yellow-500' },
  interview:  { bg: 'bg-purple-500/10',  text: 'text-purple-600',  dark: 'dark:text-purple-400', dot: 'bg-purple-500' },
  assessment: { bg: 'bg-orange-500/10',  text: 'text-orange-600',  dark: 'dark:text-orange-400', dot: 'bg-orange-500' },
  offer:      { bg: 'bg-indigo-500/10',  text: 'text-indigo-600',  dark: 'dark:text-indigo-400', dot: 'bg-indigo-500' },
  hired:      { bg: 'bg-emerald-500/10', text: 'text-emerald-600', dark: 'dark:text-emerald-400',dot: 'bg-emerald-500' },
  rejected:   { bg: 'bg-red-500/10',     text: 'text-red-600',     dark: 'dark:text-red-400',    dot: 'bg-red-500' },
  active:     { bg: 'bg-emerald-500/10', text: 'text-emerald-600', dark: 'dark:text-emerald-400',dot: 'bg-emerald-500' },
  draft:      { bg: 'bg-gray-500/10',    text: 'text-gray-600',    dark: 'dark:text-gray-400',   dot: 'bg-gray-500' },
  closed:     { bg: 'bg-red-500/10',     text: 'text-red-600',     dark: 'dark:text-red-400',    dot: 'bg-red-500' },
}

export function getStatusColor(status) {
  return STATUS_COLORS[status?.toLowerCase()] || STATUS_COLORS.draft
}

export function debounce(fn, delay = 300) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

export const EXPERIENCE_LEVELS = ['Entry Level', 'Junior', 'Mid-Level', 'Senior', 'Lead', 'Manager', 'Director', 'VP', 'C-Level']
export const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship', 'Temporary']
export const WORK_MODES = ['Remote', 'Hybrid', 'On-site']
export const DEPARTMENTS = ['Engineering', 'Product', 'Design', 'Marketing', 'Sales', 'Finance', 'Operations', 'HR', 'Legal', 'Customer Success', 'Data', 'DevOps']
