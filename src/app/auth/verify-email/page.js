"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MailWarning,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useVerifyEmail } from "@/hooks/useAuth";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const { mutate, isPending, isSuccess, isError, error } = useVerifyEmail();

  useEffect(() => {
    if (token) {
      mutate({ token });
    }
  }, [mutate, token]);

  return (
    <div className="bg-card border border-border rounded-2xl p-8 shadow-xl text-center">
      <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-6">
        {isSuccess ? (
          <ShieldCheck className="w-8 h-8 text-white" />
        ) : (
          <MailWarning className="w-8 h-8 text-white" />
        )}
      </div>

      {isSuccess ? (
        <>
          <h1 className="text-2xl font-bold mb-3">
            Email verified successfully
          </h1>
          <p className="text-muted-foreground text-sm mb-6">
            Your account is now active. You can sign in and continue using
            TalentFlow.
          </p>
          <Button className="w-full" asChild>
            <Link href="/auth/login">
              Continue to sign in <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </>
      ) : (
        <>
          <h1 className="text-2xl font-bold mb-2">Verify your email</h1>
          <p className="text-muted-foreground text-sm mb-6">
            {token
              ? "We are confirming your email address now. This should only take a moment."
              : "Open the verification link from your email, or paste the token in the URL to confirm your account."}
          </p>

          {!token && (
            <div className="mb-4 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-600 dark:text-amber-400">
              The verification link is missing a token. Please use the link sent
              to your inbox.
            </div>
          )}

          {isError && (
            <div className="mb-4 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              {error?.response?.data?.message ||
                "Verification failed. The link may have expired."}
            </div>
          )}

          <Button type="button" variant="outline" className="w-full" asChild>
            <Link href="/auth/login">
              <ArrowLeft className="w-4 h-4" /> Back to sign in
            </Link>
          </Button>

          {isPending && (
            <p className="mt-4 text-sm text-muted-foreground">
              Verifying your email…
            </p>
          )}
        </>
      )}
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-muted/30">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <Suspense
          fallback={
            <div className="bg-card border border-border rounded-2xl p-8 text-center text-muted-foreground">
              Loading verification status…
            </div>
          }
        >
          <VerifyEmailContent />
        </Suspense>
      </motion.div>
    </div>
  );
}
