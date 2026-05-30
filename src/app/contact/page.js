'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Zap, Mail, MapPin, Phone, MessageSquare, Send, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import toast from 'react-hot-toast'

const schema = z.object({
  name: z.string().min(2, 'Name required'),
  email: z.string().email('Valid email required'),
  subject: z.string().min(3, 'Subject required'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
})

export default function ContactPage() {
  const [sent, setSent] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (data) => {
    await new Promise(r => setTimeout(r, 1000))
    setSent(true)
    toast.success('Message sent! We\'ll be in touch shortly.')
  }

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

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Get in touch</h1>
          <p className="text-xl text-muted-foreground max-w-xl mx-auto">Have a question or want to see a demo? We'd love to hear from you.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact info */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <h2 className="text-2xl font-bold mb-8">Contact information</h2>
            <div className="space-y-6">
              {[
                { icon: Mail, label: 'Email', value: 'hello@talentflow.com', href: 'mailto:hello@talentflow.com' },
                { icon: Phone, label: 'Phone', value: '+1 (555) 000-0000', href: 'tel:+15550000000' },
                { icon: MapPin, label: 'Office', value: '340 Pine Street, Suite 800\nSan Francisco, CA 94104', href: null },
                { icon: MessageSquare, label: 'Live chat', value: 'Available Mon–Fri, 9am–6pm PST', href: null },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="text-muted-foreground hover:text-primary transition-colors text-sm">{value}</a>
                    ) : (
                      <p className="text-muted-foreground text-sm whitespace-pre-line">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 rounded-2xl bg-muted/50 border border-border">
              <h3 className="font-semibold mb-2">Enterprise inquiries</h3>
              <p className="text-sm text-muted-foreground mb-4">Looking for a custom plan or volume pricing? Our sales team is ready to design a solution for your organisation.</p>
              <Button variant="outline" size="sm">Book a demo</Button>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}>
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-16">
                <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center mb-6">
                  <CheckCircle className="w-10 h-10 text-emerald-500" />
                </div>
                <h2 className="text-2xl font-bold mb-3">Message sent!</h2>
                <p className="text-muted-foreground max-w-sm">Thanks for reaching out. Our team will get back to you within one business day.</p>
                <Button className="mt-8" onClick={() => setSent(false)} variant="outline">Send another message</Button>
              </div>
            ) : (
              <div className="bg-card border border-border rounded-2xl p-8">
                <h2 className="text-xl font-bold mb-6">Send us a message</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input label="Your name" placeholder="Jane Doe" error={errors.name?.message} {...register('name')} />
                    <Input label="Email" type="email" placeholder="jane@company.com" error={errors.email?.message} {...register('email')} />
                  </div>
                  <Input label="Subject" placeholder="How can we help?" error={errors.subject?.message} {...register('subject')} />
                  <div>
                    <label className="text-sm font-medium block mb-1.5">Message</label>
                    <textarea rows={6} placeholder="Tell us more about what you need..." className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm resize-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring placeholder:text-muted-foreground" {...register('message')} />
                    {errors.message && <p className="text-xs text-destructive mt-1">{errors.message.message}</p>}
                  </div>
                  <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
                    <Send className="w-4 h-4" /> Send message
                  </Button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
