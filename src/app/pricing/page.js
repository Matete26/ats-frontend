'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { CheckCircle2, Zap, ArrowRight, HelpCircle, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useState } from 'react'

const plans = [
  {
    name: 'Starter', price: { monthly: 0, annual: 0 }, desc: 'Perfect for small teams just getting started',
    features: ['Up to 3 active jobs', '50 applications/month', 'Basic candidate tracking', 'Email support', '1 recruiter seat'],
    notIncluded: ['Advanced analytics', 'Custom branding', 'API access', 'Priority support'],
    cta: 'Start free', href: '/auth/register', highlight: false,
  },
  {
    name: 'Growth', price: { monthly: 79, annual: 63 }, desc: 'For growing teams that need more firepower',
    features: ['Unlimited active jobs', '1,000 applications/month', 'Full pipeline management', 'Advanced analytics', '5 recruiter seats', 'Custom email templates', 'Calendar integration', 'Priority support'],
    notIncluded: ['API access', 'Custom branding'],
    cta: 'Start free trial', href: '/auth/register', highlight: true,
    badge: 'Most Popular',
  },
  {
    name: 'Enterprise', price: { monthly: 249, annual: 199 }, desc: 'For large organisations with custom needs',
    features: ['Unlimited everything', 'Unlimited recruiter seats', 'Custom branding & domain', 'Full API access', 'SSO / SAML', 'Advanced security & audit logs', 'Dedicated account manager', 'SLA guarantee', 'Custom integrations'],
    notIncluded: [],
    cta: 'Contact sales', href: '/contact', highlight: false,
  },
]

const faqs = [
  { q: 'Can I switch plans anytime?', a: 'Yes, you can upgrade or downgrade at any time. Changes take effect immediately and are prorated.' },
  { q: 'Is there a free trial?', a: 'All paid plans include a 14-day free trial. No credit card required to start.' },
  { q: 'How does billing work?', a: 'You are billed monthly or annually in advance. Annual plans come with a 20% discount.' },
  { q: 'What happens to my data if I cancel?', a: 'Your data is retained for 30 days after cancellation, during which you can export everything.' },
  { q: 'Do you offer discounts for startups or non-profits?', a: 'Yes! We offer 50% off for early-stage startups and registered non-profits. Contact us for details.' },
]

function FadeIn({ children, delay = 0 }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay }}>
      {children}
    </motion.div>
  )
}

export default function PricingPage() {
  const [annual, setAnnual] = useState(true)
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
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

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        {/* Header */}
        <FadeIn>
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-4">Simple, transparent pricing</h1>
            <p className="text-xl text-muted-foreground max-w-xl mx-auto mb-8">Choose the plan that fits your team. All plans include a 14-day free trial.</p>
            {/* Billing toggle */}
            <div className="inline-flex items-center gap-3 p-1 rounded-xl bg-muted">
              <button onClick={() => setAnnual(false)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${!annual ? 'bg-card shadow-sm' : 'text-muted-foreground'}`}>Monthly</button>
              <button onClick={() => setAnnual(true)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${annual ? 'bg-card shadow-sm' : 'text-muted-foreground'}`}>
                Annual
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 text-[11px] font-semibold">Save 20%</span>
              </button>
            </div>
          </div>
        </FadeIn>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {plans.map(({ name, price, desc, features, notIncluded, cta, href, highlight, badge }, i) => (
            <FadeIn key={name} delay={i * 0.1}>
              <div className={`relative flex flex-col rounded-2xl border p-8 ${highlight ? 'border-primary shadow-2xl shadow-primary/10 bg-card' : 'border-border bg-card'}`}>
                {badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1.5 rounded-full gradient-primary text-white text-xs font-semibold shadow-lg">{badge}</span>
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-1">{name}</h3>
                  <p className="text-sm text-muted-foreground">{desc}</p>
                </div>
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold">${annual ? price.annual : price.monthly}</span>
                    <span className="text-muted-foreground">/mo</span>
                  </div>
                  {annual && price.monthly > 0 && <p className="text-xs text-muted-foreground mt-1">Billed annually (${price.annual * 12}/yr)</p>}
                </div>
                <Button variant={highlight ? 'default' : 'outline'} size="lg" asChild className="mb-8">
                  <Link href={href}>{cta} <ArrowRight className="w-4 h-4" /></Link>
                </Button>
                <div className="space-y-3 flex-1">
                  {features.map(f => (
                    <div key={f} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="text-sm">{f}</span>
                    </div>
                  ))}
                  {notIncluded.map(f => (
                    <div key={f} className="flex items-start gap-2.5 opacity-40">
                      <X className="w-4 h-4 shrink-0 mt-0.5" />
                      <span className="text-sm">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* FAQ */}
        <FadeIn>
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-10">Frequently asked questions</h2>
            <div className="space-y-3">
              {faqs.map(({ q, a }, i) => (
                <div key={i} className="border border-border rounded-xl overflow-hidden">
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-muted/40 transition-colors">
                    <span className="font-medium">{q}</span>
                    <HelpCircle className={`w-5 h-5 text-muted-foreground transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-5 text-sm text-muted-foreground">{a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  )
}
