'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Zap, ArrowRight, Lock, Mail, User, Briefcase, UserCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useRegister } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters').regex(/[A-Z]/, 'Must contain uppercase').regex(/[0-9]/, 'Must contain a number'),
  confirmPassword: z.string(),
  role: z.enum(['candidate', 'recruiter']),
}).refine(d => d.password === d.confirmPassword, { message: 'Passwords do not match', path: ['confirmPassword'] })

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const { mutate: registerUser, isPending } = useRegister()

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { role: 'candidate' },
  })
  const selectedRole = watch('role')

  const onSubmit = (data) => registerUser(data)

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-muted/30">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="bg-card border border-border rounded-2xl p-8 shadow-xl">
          <div className="mb-8 text-center">
            <Link href="/" className="flex items-center justify-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl">TalentFlow</span>
            </Link>
            <h1 className="text-2xl font-bold mb-1">Create your account</h1>
            <p className="text-sm text-muted-foreground">Start hiring or job hunting today</p>
          </div>

          {/* Role selector */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { value: 'candidate', icon: UserCircle, label: 'Job Seeker', desc: 'Find your dream job' },
              { value: 'recruiter', icon: Briefcase, label: 'Recruiter', desc: 'Hire great talent' },
            ].map(({ value, icon: Icon, label, desc }) => (
              <button key={value} type="button" onClick={() => setValue('role', value)}
                className={cn(
                  'flex flex-col items-center p-4 rounded-xl border-2 transition-all',
                  selectedRole === value ? 'border-primary bg-primary/5 text-primary' : 'border-border hover:border-primary/40'
                )}>
                <Icon className="w-6 h-6 mb-2" />
                <span className="font-medium text-sm">{label}</span>
                <span className="text-xs text-muted-foreground mt-0.5">{desc}</span>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input label="Full name" placeholder="John Doe" icon={User} error={errors.name?.message} {...register('name')} />
            <Input label="Email" type="email" placeholder="you@example.com" icon={Mail} error={errors.email?.message} {...register('email')} />
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Min 8 chars, 1 uppercase, 1 number"
              icon={Lock}
              error={errors.password?.message}
              rightElement={
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-muted-foreground hover:text-foreground">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
              {...register('password')}
            />
            <Input label="Confirm password" type="password" placeholder="••••••••" icon={Lock} error={errors.confirmPassword?.message} {...register('confirmPassword')} />

            <div className="flex items-start gap-2 text-sm">
              <input type="checkbox" required className="mt-0.5 rounded" />
              <span className="text-muted-foreground">I agree to the <Link href="#" className="text-primary hover:underline">Terms of Service</Link> and <Link href="#" className="text-primary hover:underline">Privacy Policy</Link></span>
            </div>

            <Button type="submit" size="lg" className="w-full" loading={isPending}>
              Create account <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-primary hover:underline font-medium">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
