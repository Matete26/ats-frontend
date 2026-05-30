'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Zap, MapPin, Clock, ArrowRight, Briefcase, Search } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { useState } from 'react'

const openRoles = [
  { id: 1, title: 'Senior Full-Stack Engineer', dept: 'Engineering', location: 'Remote', type: 'Full-time', level: 'Senior' },
  { id: 2, title: 'Product Manager – Growth', dept: 'Product', location: 'San Francisco, CA', type: 'Full-time', level: 'Mid-Level' },
  { id: 3, title: 'Lead Product Designer', dept: 'Design', location: 'Remote', type: 'Full-time', level: 'Lead' },
  { id: 4, title: 'DevOps / Platform Engineer', dept: 'Engineering', location: 'Remote', type: 'Full-time', level: 'Senior' },
  { id: 5, title: 'Customer Success Manager', dept: 'Customer Success', location: 'New York, NY', type: 'Full-time', level: 'Mid-Level' },
  { id: 6, title: 'Content & SEO Strategist', dept: 'Marketing', location: 'Remote', type: 'Full-time', level: 'Mid-Level' },
]

const perks = [
  { emoji: '🌍', title: 'Work from anywhere', desc: 'Fully remote with optional hubs in SF, NYC, London.' },
  { emoji: '💸', title: 'Competitive comp', desc: 'Top-of-market salary + meaningful equity from day one.' },
  { emoji: '🏥', title: 'Full health coverage', desc: 'Medical, dental, vision for you and your dependents.' },
  { emoji: '📚', title: '$2k learning budget', desc: 'Books, courses, conferences — invest in yourself.' },
  { emoji: '🏖️', title: 'Unlimited PTO', desc: 'We trust you to rest and recharge when you need it.' },
  { emoji: '🖥️', title: 'Home office setup', desc: '$1,500 stipend to build your ideal workspace.' },
]

export default function CareersPage() {
  const [search, setSearch] = useState('')
  const [dept, setDept] = useState('All')

  const depts = ['All', ...new Set(openRoles.map(r => r.dept))]
  const filtered = openRoles.filter(r =>
    (dept === 'All' || r.dept === dept) &&
    (!search || r.title.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center"><Zap className="w-5 h-5 text-white" /></div>
            <span className="font-bold text-lg">TalentFlow</span>
          </Link>
          <div className="flex gap-3">
            <Button variant="ghost" size="sm" asChild><Link href="/auth/login">Sign in</Link></Button>
            <Button size="sm" asChild><Link href="/auth/register">Get started</Link></Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 gradient-mesh pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 lg:px-8 py-24 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-sm text-primary font-medium mb-6">
              <Briefcase className="w-3.5 h-3.5" /> {openRoles.length} open positions
            </span>
            <h1 className="text-5xl font-bold mb-6">Come build the future<br />of hiring with us</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">We're a remote-first team on a mission to make hiring better for everyone. If you're passionate about great products and meaningful work, we'd love to meet you.</p>
          </motion.div>
        </div>
      </section>

      {/* Perks */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20 border-b border-border">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl font-bold text-center mb-12">Why join TalentFlow?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map(({ emoji, title, desc }) => (
              <div key={title} className="flex items-start gap-4 p-6 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all">
                <span className="text-3xl">{emoji}</span>
                <div><h3 className="font-semibold mb-1">{title}</h3><p className="text-sm text-muted-foreground">{desc}</p></div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Open roles */}
      <section className="max-w-4xl mx-auto px-4 lg:px-8 py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl font-bold text-center mb-10">Open positions</h2>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <Input placeholder="Search roles..." icon={Search} onChange={e => setSearch(e.target.value)} />
            <div className="flex gap-2 flex-wrap">
              {depts.map(d => (
                <button key={d} onClick={() => setDept(d)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${dept === d ? 'bg-primary text-primary-foreground border-primary' : 'border-border hover:border-primary/40'}`}>
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filtered.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Briefcase className="w-10 h-10 mx-auto mb-3 opacity-40" />
                <p>No roles match your search. Try different keywords.</p>
              </div>
            ) : filtered.map((role, i) => (
              <motion.div key={role.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Link href="/contact" className="flex items-center gap-4 p-5 rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all group">
                  <div className="flex-1">
                    <h3 className="font-semibold text-base group-hover:text-primary transition-colors">{role.title}</h3>
                    <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{role.location}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{role.type}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <Badge variant="secondary" size="sm">{role.dept}</Badge>
                    <Badge variant="outline" size="sm">{role.level}</Badge>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12 p-8 rounded-2xl bg-muted/40 border border-border">
            <h3 className="font-bold text-lg mb-2">Don't see a perfect fit?</h3>
            <p className="text-muted-foreground text-sm mb-4">We're always looking for exceptional people. Send us your resume and tell us how you'd contribute.</p>
            <Button variant="outline" asChild><Link href="/contact">Send open application</Link></Button>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
