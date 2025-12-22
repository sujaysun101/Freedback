"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import TranslatorInput from "@/components/TranslatorInput";
import AuthModal from "@/components/AuthModal";
import { translateFeedback } from "@/lib/api";
import { FeedbackTranslation } from "@/lib/types";
import { motion } from "framer-motion";
import { Sparkles, Zap, Clock } from "lucide-react";
import { AuroraBackground } from "@/components/aceternity/AuroraBackground";
import { BentoGrid } from "@/components/aceternity/BentoGrid";
import { GlowButton } from "@/components/aceternity/GlowButton";
import { pageVariants, itemVariants } from "@/lib/animations";

export default function Home() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [translation, setTranslation] = useState<FeedbackTranslation | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // Redirect authenticated users to design director
  if (!loading && user) {
    router.push("/director");
    return null;
  }

  const handleSubmit = async (text: string) => {
    setIsLoading(true);
    setError(null);
    setTranslation(null);

    try {
      const response = await translateFeedback(text);
      setTranslation(response.translation);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to translate feedback. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = async (file: File) => {
    // Mock image upload - just log for now
    console.log("Image uploaded:", file.name);
    // TODO: Implement actual image upload and text extraction
  };

  return (
    <AuroraBackground>
      <motion.div
        className="min-h-screen flex flex-col"
        variants={pageVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.header
          className="border-b border-white/5 backdrop-blur-sm bg-zinc-950/50"
          variants={itemVariants}
        >
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-xl font-semibold text-zinc-100">Freedback</h1>
            {!loading && !user && (
              <button
                onClick={() => router.push("/login")}
                className="px-4 py-2 text-sm font-medium text-zinc-300 hover:text-zinc-100 transition-colors btn-scale"
              >
                Sign In
              </button>
            )}
          </div>
        </motion.header>

        {/* Hero Section */}
        <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl font-bold tracking-tight text-zinc-100 mb-6"
            >
              Turn vague client notes into{" "}
              <span className="text-violet-400">clear design tasks</span>
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-xl text-zinc-400 mb-8 max-w-2xl mx-auto"
            >
              Freedback translates messy client feedback into specific, actionable design tasks.
              No more guessing what "make it pop" actually means.
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap justify-center gap-4 mb-12"
            >
              <GlowButton
                onClick={() => router.push("/register")}
                variant="primary"
                size="lg"
              >
                Get Started
              </GlowButton>
            </motion.div>
          </div>

          {/* Translator Input Section */}
          <motion.div
            className="max-w-4xl mx-auto mb-16"
            variants={itemVariants}
          >
            <div className="space-y-6">
              <TranslatorInput
                onSubmit={handleSubmit}
                onImageUpload={handleImageUpload}
                isLoading={isLoading}
                isGuest={true}
              />

              {/* Error Display */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-950/50 border border-red-500/20 rounded-lg"
                >
                  <p className="text-sm text-red-400">{error}</p>
                </motion.div>
              )}

              {/* Translation Results */}
              {translation && !isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass glass-hover rounded-xl p-6"
                >
                  <h3 className="text-lg font-semibold text-zinc-100 mb-4">
                    Translation Results
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-zinc-400 mb-2">Analysis Summary</p>
                      <p className="text-zinc-200">{translation.analysis_summary}</p>
                    </div>
                    {translation.tasks.length > 0 && (
                      <div>
                        <p className="text-sm text-zinc-400 mb-3">Actionable Tasks</p>
                        <div className="space-y-3">
                          {translation.tasks.map((task, idx) => (
                            <div
                              key={idx}
                              className="p-4 bg-zinc-800/50 border border-zinc-700/50 rounded-lg transition-all hover:bg-zinc-800 hover:border-white/15"
                            >
                              <div className="flex items-start justify-between mb-2">
                                <span className="px-2 py-1 text-xs font-semibold rounded bg-violet-500/20 text-violet-400">
                                  {task.category}
                                </span>
                                <div className="flex gap-2 text-xs text-zinc-500">
                                  <span>{task.difficulty}</span>
                                  <span>•</span>
                                  <span>{task.estimated_time_minutes} min</span>
                                </div>
                              </div>
                              <p className="text-sm text-zinc-300 mb-2 italic">
                                "{task.original_feedback}"
                              </p>
                              <p className="text-sm font-medium text-zinc-100">
                                {task.actionable_instruction}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Features Section - Bento Grid */}
          <motion.div
            className="max-w-5xl mx-auto mb-16"
            variants={itemVariants}
          >
            <BentoGrid
              items={[
                {
                  title: "AI-Powered Translation",
                  description: "Advanced AI understands context and converts vague feedback into technical instructions.",
                  icon: <Sparkles className="w-6 h-6" />,
                  span: "2x1",
                },
                {
                  title: "Actionable Instructions",
                  description: "Get specific CSS values, spacing measurements, and design specifications—not vague suggestions.",
                  icon: <Zap className="w-6 h-6" />,
                  span: "1x1",
                },
                {
                  title: "Time Estimates",
                  description: "Every task comes with realistic time estimates to help you plan and scope projects accurately.",
                  icon: <Clock className="w-6 h-6" />,
                  span: "1x1",
                },
              ]}
            />
          </motion.div>

          {/* Example Section */}
          <motion.div
            variants={itemVariants}
            className="glass glass-hover rounded-xl p-8 max-w-3xl mx-auto"
          >
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-100 mb-6">See it in action</h2>
            <div className="space-y-4 text-left">
              <div className="bg-zinc-800/50 border border-zinc-700/50 rounded-lg p-4">
                <p className="text-sm font-medium text-zinc-400 mb-2">Client Feedback:</p>
                <p className="text-zinc-300 italic">
                  "The header feels weak. Make it pop more and move the button so it's not so hidden."
                </p>
              </div>
              <div className="text-center text-zinc-500">↓</div>
              <div className="bg-violet-500/10 border border-violet-500/20 rounded-lg p-4">
                <p className="text-sm font-medium text-violet-400 mb-2">Freedback Translation:</p>
                <ul className="space-y-2 text-sm text-zinc-300">
                  <li>
                    • <strong className="text-zinc-100">Typography:</strong> Increase Header font-weight from Regular to Bold (700) and increase font-size by 2px. (5 min, Low)
                  </li>
                  <li>
                    • <strong className="text-zinc-100">Layout:</strong> Increase padding around the CTA button to 24px and ensure it has a high-contrast background color. (15 min, Medium)
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

        {/* Footer */}
        <motion.footer
          className="border-t border-white/5 py-8 mt-auto backdrop-blur-sm bg-zinc-950/50"
          variants={itemVariants}
        >
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-sm text-zinc-500">
              © 2024 Freedback. Built for designers who deserve clear feedback.
            </p>
          </div>
        </motion.footer>

        {/* Auth Modal */}
        <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      </motion.div>
    </AuroraBackground>
  );
}
