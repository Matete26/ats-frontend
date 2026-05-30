'use client'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Mail, ArrowLeft, Zap, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useForgotPassword } from '@/hooks/useAuth'

const schema = z.object({ email: z.string().email('Enter a valid email') })

export default function ForgotPasswordPage() {
  const { mutate, isPending, isSuccess } = useForgotPassword()
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) })

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-muted/30">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="bg-card border border-border rounded-2xl p-8 shadow-xl text-center">
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8 text-white" />
          </div>
          {isSuccess ? (
            <>
              <h1 className="text-2xl font-bold mb-3">Check your email</h1>
              <p className="text-muted-foreground mb-6">We've sent password reset instructions to your email address. Please check your inbox.</p>
              <Button variant="outline" asChild className="w-full"><Link href="/auth/login"><ArrowLeft className="w-4 h-4" /> Back to sign in</Link></Button>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold mb-2">Forgot your password?</h1>
              <p className="text-muted-foreground text-sm mb-6">Enter your email and we'll send you a link to reset your password.</p>
              <form onSubmit={handleSubmit((d) => mutate(d.email))} className="space-y-4 text-left">
                <Input label="Email" type="email" placeholder="you@example.com" icon={Mail} error={errors.email?.message} {...register('email')} />
                <Button type="submit" size="lg" className="w-full" loading={isPending}>Send reset link <ArrowRight className="w-4 h-4" /></Button>
              </form>
              <Link href="/auth/login" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mt-4">
                <ArrowLeft className="w-4 h-4" /> Back to sign in
              </Link>
            </>
          )}
        </div>
      </motion.div>
    </div>
  )
}
