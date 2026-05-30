'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Zap, Users, BarChart3, Globe, Shield, Clock, Star, ChevronRight, Play } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const features = [
  { icon: Zap, title: 'Lightning Fast ATS', desc: 'Process thousands of applications in seconds with our optimized pipeline engine.' },
  { icon: Users, title: 'Collaborative Hiring', desc: 'Bring your entire team into the hiring process with role-based workflows.' },
  { icon: BarChart3, title: 'Deep Analytics', desc: 'Make data-driven decisions with real-time recruitment analytics and reporting.' },
  { icon: Globe, title: 'Multi-channel Posting', desc: 'Publish to 100+ job boards with a single click from one unified dashboard.' },
  { icon: Shield, title: 'Enterprise Security', desc: 'SOC 2 Type II compliant with end-to-end encryption and SSO support.' },
  { icon: Clock, title: 'Automated Workflows', desc: 'Save hours every week with intelligent automation for repetitive tasks.' },
]

const stats = [
  { value: '50k+', label: 'Companies hiring' },
  { value: '2M+', label: 'Applications processed' },
  { value: '89%', label: 'Faster time-to-hire' },
  { value: '4.9★', label: 'Average rating' },
]

const testimonials = [
  { name: 'Sarah Mitchell', role: 'Head of Talent, Stripe', quote: 'TalentFlow cut our time-to-hire by 60%. The pipeline management is unmatched.', avatar: 'S' },
  { name: 'James Park', role: 'VP People, Notion', quote: 'Finally an ATS that doesn\'t feel like it was built in 2005. Our team actually enjoys using it.', avatar: 'J' },
  { name: 'Ana Rodriguez', role: 'Talent Director, Figma', quote: 'The analytics alone are worth the price. We can finally prove ROI on every hire.', avatar: 'A' },
]

function FadeIn({ children, delay = 0 }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay }}>
      {children}
    </motion.div>
  )
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg">TalentFlow</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
            <Link href="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
            <Link href="/careers" className="hover:text-foreground transition-colors">Careers</Link>
            <Link href="/contact" className="hover:text-foreground transition-colors">Contact</Link>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild><Link href="/auth/login">Sign in</Link></Button>
            <Button size="sm" asChild><Link href="/auth/register">Get started <ArrowRight className="w-4 h-4" /></Link></Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-24 lg:py-32 text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm text-primary mb-6 font-medium">
              <Zap className="w-3.5 h-3.5" />
              The future of talent acquisition is here
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
              Hire the best talent,<br />
              <span className="text-gradient">10× faster</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              The modern ATS built for high-growth companies. Streamline your hiring from first application to first day on the job.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="xl" asChild className="w-full sm:w-auto">
                <Link href="/auth/register">Start hiring free <ArrowRight className="w-5 h-5" /></Link>
              </Button>
              <Button size="xl" variant="outline" className="w-full sm:w-auto gap-2">
                <Play className="w-4 h-4" /> Watch demo
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-4">No credit card required · 14-day free trial · Cancel anytime</p>
          </FadeIn>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map(({ value, label }, i) => (
            <FadeIn key={label} delay={i * 0.1}>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-gradient mb-1">{value}</div>
                <div className="text-sm text-muted-foreground">{label}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-24">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything you need to hire smarter</h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">Built for modern recruiting teams who want to move fast without sacrificing quality.</p>
          </div>
        </FadeIn>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <FadeIn key={title} delay={i * 0.08}>
              <div className="p-6 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-200 group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-muted/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-24">
          <FadeIn>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />)}
              </div>
              <h2 className="text-4xl font-bold mb-4">Loved by talent teams worldwide</h2>
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(({ name, role, quote, avatar }, i) => (
              <FadeIn key={name} delay={i * 0.1}>
                <div className="p-6 rounded-2xl border border-border bg-card">
                  <p className="text-sm leading-relaxed text-muted-foreground mb-6">"{quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">{avatar}</div>
                    <div>
                      <p className="font-medium text-sm">{name}</p>
                      <p className="text-xs text-muted-foreground">{role}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-24 text-center">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl gradient-primary p-12 lg:p-16">
            <div className="absolute inset-0 bg-grid-white/10" />
            <div className="relative">
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">Ready to transform your hiring?</h2>
              <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">Join 50,000+ companies already using TalentFlow to build world-class teams.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="xl" variant="secondary" asChild>
                  <Link href="/auth/register">Start free trial <ArrowRight className="w-5 h-5" /></Link>
                </Button>
                <Button size="xl" variant="ghost" className="text-white hover:bg-white/10" asChild>
                  <Link href="/contact">Contact sales</Link>
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded gradient-primary flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold">TalentFlow</span>
            <span className="text-muted-foreground text-sm">© 2024</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link href="/about" className="hover:text-foreground">About</Link>
            <Link href="/pricing" className="hover:text-foreground">Pricing</Link>
            <Link href="/careers" className="hover:text-foreground">Careers</Link>
            <Link href="/contact" className="hover:text-foreground">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
