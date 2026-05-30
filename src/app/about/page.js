'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Zap, Users, Globe, Heart, ArrowRight, Linkedin, Twitter } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const team = [
  { name: 'Marcus Reid', role: 'CEO & Co-founder', bg: 'bg-violet-500', init: 'MR' },
  { name: 'Priya Sharma', role: 'CTO & Co-founder', bg: 'bg-indigo-500', init: 'PS' },
  { name: 'James O\'Brien', role: 'Head of Product', bg: 'bg-blue-500', init: 'JO' },
  { name: 'Anika Osei', role: 'Head of Design', bg: 'bg-pink-500', init: 'AO' },
  { name: 'Carlos Mendes', role: 'VP of Engineering', bg: 'bg-emerald-500', init: 'CM' },
  { name: 'Sophie Zhang', role: 'Head of Marketing', bg: 'bg-orange-500', init: 'SZ' },
]

const values = [
  { icon: Users, title: 'People first', desc: "Every hire matters. We build tools that honour the candidate experience as much as the recruiter's workflow." },
  { icon: Globe, title: 'Radical transparency', desc: 'We build in the open, communicate honestly, and believe that clarity compounds trust over time.' },
  { icon: Zap, title: 'Move fast, thoughtfully', desc: 'Speed and quality aren\'t trade-offs. We ship often, listen harder, and iterate relentlessly.' },
  { icon: Heart, title: 'Inclusive by default', desc: 'Great talent is everywhere. Our platform is built to reduce bias and broaden who gets a fair shot.' },
]

function FadeIn({ children, delay = 0 }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay }}>
      {children}
    </motion.div>
  )
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center"><Zap className="w-5 h-5 text-white" /></div>
            <span className="font-bold text-lg">TalentFlow</span>
          </Link>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild><Link href="/auth/login">Sign in</Link></Button>
            <Button size="sm" asChild><Link href="/auth/register">Get started</Link></Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 gradient-mesh pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 lg:px-8 py-24 text-center relative">
          <FadeIn>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm text-primary font-medium mb-6">
              <Heart className="w-3.5 h-3.5" /> Founded 2022 · Remote-first · Series A
            </span>
            <h1 className="text-5xl font-bold mb-6">We're building the future<br />of talent acquisition</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">TalentFlow was born from the frustration of broken hiring processes. We believe every company deserves a world-class recruiting experience — and every candidate deserves to be treated with respect.</p>
          </FadeIn>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-4xl mx-auto px-4 lg:px-8 py-20">
        <FadeIn>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Our mission</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">Hiring is one of the most important things a company does — yet most tools make it harder than it needs to be. Clunky interfaces, siloed data, and opaque processes leave everyone frustrated.</p>
              <p className="text-muted-foreground leading-relaxed">We're changing that. TalentFlow is the ATS that actually helps you hire better: faster pipelines, smarter decisions, and a candidate experience people remember for the right reasons.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[['2022', 'Founded'], ['50k+', 'Companies'], ['2M+', 'Applications'], ['140+', 'Countries']].map(([v, l]) => (
                <div key={l} className="p-6 rounded-2xl border border-border bg-card text-center">
                  <div className="text-3xl font-bold text-gradient mb-1">{v}</div>
                  <div className="text-sm text-muted-foreground">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Values */}
      <section className="bg-muted/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
          <FadeIn><h2 className="text-3xl font-bold text-center mb-12">What we stand for</h2></FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <FadeIn key={title} delay={i * 0.1}>
                <div className="p-6 rounded-2xl border border-border bg-card">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4"><Icon className="w-6 h-6 text-primary" /></div>
                  <h3 className="font-semibold text-lg mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <FadeIn><div className="text-center mb-12"><h2 className="text-3xl font-bold mb-3">Meet the team</h2><p className="text-muted-foreground">The people building the future of hiring</p></div></FadeIn>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map(({ name, role, bg, init }, i) => (
            <FadeIn key={name} delay={i * 0.08}>
              <div className="flex items-center gap-4 p-5 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all">
                <div className={`w-14 h-14 rounded-2xl ${bg} flex items-center justify-center text-white font-bold text-lg shrink-0`}>{init}</div>
                <div>
                  <p className="font-semibold">{name}</p>
                  <p className="text-sm text-muted-foreground">{role}</p>
                  <div className="flex gap-2 mt-2">
                    <Linkedin className="w-4 h-4 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
                    <Twitter className="w-4 h-4 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border">
        <div className="max-w-2xl mx-auto px-4 lg:px-8 py-20 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold mb-4">Ready to transform your hiring?</h2>
            <p className="text-muted-foreground mb-8">Join 50,000+ companies already building world-class teams with TalentFlow.</p>
            <div className="flex justify-center gap-4">
              <Button size="lg" asChild><Link href="/auth/register">Start for free <ArrowRight className="w-4 h-4" /></Link></Button>
              <Button size="lg" variant="outline" asChild><Link href="/contact">Talk to us</Link></Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
