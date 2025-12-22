"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AnimatedInput } from "@/components/auth/AnimatedInput";
import { GlowButton } from "@/components/aceternity/GlowButton";
import { useAuth } from "@/lib/auth";
import Link from "next/link";
import { Zap, Check } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

const shakeVariants = {
  shake: {
    x: [0, -10, 10, -10, 10, 0],
    transition: { duration: 0.5 },
  },
};

export default function RegisterPage() {
  const router = useRouter();
  const { signUp } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [shouldShake, setShouldShake] = useState(false);

  const isDev = process.env.NODE_ENV === "development";

  const handleDevFill = () => {
    setEmail("sss9869@nyu.edu");
    setPassword("Sss123456");
    setConfirmPassword("Sss123456");
  };

  // Password strength validation
  const passwordStrength = {
    hasLength: password.length >= 8,
    hasNumber: /\d/.test(password),
    hasUpperCase: /[A-Z]/.test(password),
    hasLowerCase: /[a-z]/.test(password),
  };

  const isPasswordStrong =
    passwordStrength.hasLength &&
    passwordStrength.hasNumber &&
    passwordStrength.hasUpperCase &&
    passwordStrength.hasLowerCase;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setShouldShake(false);

    if (password !== confirmPassword) {
      setError("Passwords don't match");
      setShouldShake(true);
      setTimeout(() => setShouldShake(false), 500);
      return;
    }

    if (!isPasswordStrong) {
      setError("Password doesn't meet requirements");
      setShouldShake(true);
      setTimeout(() => setShouldShake(false), 500);
      return;
    }

    setIsLoading(true);

    try {
      const { error } = await signUp(email, password);
      if (error) {
        setError(error.message || "Failed to create account");
        setShouldShake(true);
        setTimeout(() => setShouldShake(false), 500);
      } else {
        router.push("/director");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create account");
      setShouldShake(true);
      setTimeout(() => setShouldShake(false), 500);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-100">
            Create an account
          </h1>
          <p className="text-zinc-400">
            Start translating feedback in seconds
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          variants={shouldShake ? shakeVariants : {}}
          animate={shouldShake ? "shake" : ""}
          className="space-y-6"
        >
          {/* Email Input */}
          <motion.div variants={itemVariants}>
            <AnimatedInput
              type="email"
              label="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </motion.div>

          {/* Password Input */}
          <motion.div variants={itemVariants}>
            <AnimatedInput
              type="password"
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="new-password"
            />

            {/* Password Requirements */}
            {password && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-3 space-y-2"
              >
                <p className="text-xs text-zinc-500">Password must have:</p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: "8+ characters", met: passwordStrength.hasLength },
                    { label: "One number", met: passwordStrength.hasNumber },
                    { label: "One uppercase", met: passwordStrength.hasUpperCase },
                    { label: "One lowercase", met: passwordStrength.hasLowerCase },
                  ].map((req, idx) => (
                    <motion.div
                      key={idx}
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <div
                        className={`w-4 h-4 rounded-full flex items-center justify-center transition-colors ${
                          req.met ? "bg-green-500/20" : "bg-zinc-800"
                        }`}
                      >
                        {req.met && <Check className="w-3 h-3 text-green-400" />}
                      </div>
                      <span
                        className={`text-xs transition-colors ${
                          req.met ? "text-green-400" : "text-zinc-500"
                        }`}
                      >
                        {req.label}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Confirm Password Input */}
          <motion.div variants={itemVariants}>
            <AnimatedInput
              type="password"
              label="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              autoComplete="new-password"
              error={
                confirmPassword && password !== confirmPassword
                  ? "Passwords don't match"
                  : undefined
              }
            />
          </motion.div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-lg bg-red-500/10 border border-red-500/20"
            >
              <p className="text-sm text-red-400">{error}</p>
            </motion.div>
          )}

          {/* Terms */}
          <motion.div variants={itemVariants}>
            <p className="text-xs text-zinc-500">
              By creating an account, you agree to our{" "}
              <Link href="/terms" className="text-violet-400 hover:text-violet-300">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-violet-400 hover:text-violet-300">
                Privacy Policy
              </Link>
            </p>
          </motion.div>

          {/* Create Account Button */}
          <motion.div variants={itemVariants}>
            <GlowButton
              type="submit"
              variant="primary"
              size="lg"
              disabled={isLoading}
              className="w-full relative overflow-hidden"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                  Creating account...
                </span>
              ) : (
                <>
                  Create account
                  {/* Shine animation */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                    animate={{
                      x: ["-100%", "100%"],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 3,
                      ease: "linear",
                    }}
                  />
                </>
              )}
            </GlowButton>
          </motion.div>

          {/* Divider */}
          <motion.div variants={itemVariants} className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-zinc-950 text-zinc-500">
                Or continue with
              </span>
            </div>
          </motion.div>

          {/* Social Auth Buttons */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
            <button
              type="button"
              className="flex items-center justify-center gap-2 h-12 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-zinc-300 font-medium transition-all btn-scale"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-2 h-12 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-zinc-300 font-medium transition-all btn-scale"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </button>
          </motion.div>
        </motion.form>

        {/* Sign In Link */}
        <motion.div variants={itemVariants} className="text-center">
          <p className="text-sm text-zinc-400">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-violet-400 hover:text-violet-300 font-medium transition-colors"
            >
              Sign in
            </Link>
          </p>
        </motion.div>

        {/* Dev Autofill Button */}
        {isDev && (
          <motion.div
            variants={itemVariants}
            className="fixed bottom-4 right-4"
          >
            <button
              type="button"
              onClick={handleDevFill}
              className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-zinc-400 hover:text-zinc-300 text-sm font-medium transition-all btn-scale"
            >
              <Zap className="w-4 h-4" />
              Dev Fill
            </button>
          </motion.div>
        )}
      </motion.div>
    </AuthLayout>
  );
}
