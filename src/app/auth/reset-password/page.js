'use client'
import { Suspense, useState } from 'react'
import Link from 'next/link'
import { useSearchParams, useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Zap, ArrowRight, Lock, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useMutation } from '@tanstack/react-query'
import { authService } from '@/services/authService'
import toast from 'react-hot-toast'

const schema = z.object({
  password: z.string().min(8).regex(/[A-Z]/, 'Must contain uppercase').regex(/[0-9]/, 'Must contain a number'),
  confirmPassword: z.string(),
}).refine(d => d.password === d.confirmPassword, { message: 'Passwords do not match', path: ['confirmPassword'] })

function ResetPasswordForm() {
  const [showPw, setShowPw] = useState(false)
  const [done, setDone] = useState(false)
  const searchParams = useSearchParams()
  const token = searchParams.get('token')

  const { mutate, isPending } = useMutation({
    // pass full form data so the service can send passwordConfirm if required by backend
    mutationFn: (data) => authService.resetPassword(token, data),
    onSuccess: () => setDone(true),
    onError: (e) => toast.error(e.response?.data?.message || 'Reset failed. Link may have expired.'),
  })

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) })

  return (
    <div className="bg-card border border-border rounded-2xl p-8 shadow-xl text-center">
      <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-6">
        {done ? <CheckCircle className="w-8 h-8 text-white" /> : <Lock className="w-8 h-8 text-white" />}
      </div>
      {done ? (
        <>
          <h1 className="text-2xl font-bold mb-3">Password reset!</h1>
          <p className="text-muted-foreground text-sm mb-6">Your password has been successfully updated. You can now sign in with your new password.</p>
          <Button className="w-full" asChild>
            <Link href="/auth/login">Sign in now <ArrowRight className="w-4 h-4" /></Link>
          </Button>
        </>
      ) : (
        <>
          <h1 className="text-2xl font-bold mb-2">Set new password</h1>
          <p className="text-muted-foreground text-sm mb-6">Choose a strong password for your account.</p>
          {!token && (
            <div className="mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">Invalid or missing reset token.</div>
          )}
          <form onSubmit={handleSubmit(mutate)} className="space-y-4 text-left">
            <Input label="New password" type={showPw ? 'text' : 'password'} icon={Lock}
              error={errors.password?.message}
              rightElement={<button type="button" onClick={() => setShowPw(!showPw)} className="text-muted-foreground">{showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>}
              {...register('password')} />
            <Input label="Confirm new password" type="password" icon={Lock} error={errors.confirmPassword?.message} {...register('confirmPassword')} />
            <Button type="submit" size="lg" className="w-full" loading={isPending} disabled={!token}>
              Reset password <ArrowRight className="w-4 h-4" />
            </Button>
          </form>
        </>
      )}
    </div>
  )
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-muted/30">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <Suspense fallback={<div className="bg-card border border-border rounded-2xl p-8 text-center text-muted-foreground">Loading...</div>}>
          <ResetPasswordForm />
        </Suspense>
      </motion.div>
    </div>
  )
}
