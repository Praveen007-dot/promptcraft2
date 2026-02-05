'use client';

import { Suspense, lazy, useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui';
import { IconArrowRight, IconModule, IconCode, IconDebug, IconVault } from '@/components/ui/Icons';
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, onAuthStateChanged, User } from 'firebase/auth';

// Lazy load 3D background
const Background3D = lazy(() => import('@/components/3d/Background3D'));

function getFirebaseAuth() {
  const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  };
  let app;
  if (getApps().length === 0) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApps()[0];
  }
  return getAuth(app);
}

function HeroSection() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const auth = getFirebaseAuth();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Don't render until mounted to avoid hydration mismatch
  if (!mounted) {
    return (
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-gradient-rainbow">Master</span>{' '}
            <span className="text-[#e0e0e8]">the Art of</span>
            <br />
            <span className="text-[#e0e0e8]">Prompt Engineering</span>
          </h1>
          <p className="text-xl md:text-2xl text-[#a0a0b0] mb-8 max-w-2xl mx-auto">
            Learn to think, structure, debug, and improve prompts through
            interaction and logic — not copying.
          </p>
          <div className="h-12 w-40 bg-[#1a1a2e] rounded-lg animate-pulse mx-auto" />
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Art Design: Background Elements */}
      <div className="absolute inset-0 pointer-events-none select-none">
        {/* Abstract Glows */}
        <div className="absolute -top-[30%] -left-[10%] w-[70vw] h-[70vw] bg-purple-600/10 rounded-full blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-0 -right-[10%] w-[60vw] h-[60vw] bg-cyan-600/10 rounded-full blur-[100px] mix-blend-screen animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }} />
        <div className="absolute top-[40%] left-[20%] w-[30vw] h-[30vw] bg-green-500/5 rounded-full blur-[80px] mix-blend-screen" />

        {/* Tech Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

        {/* Floating Geometric Shapes */}
        <div className="absolute top-[15%] left-[10%] w-24 h-24 border border-white/5 rounded-full animate-float opacity-30" style={{ animationDuration: '15s' }} />
        <div className="absolute top-[25%] right-[15%] w-16 h-16 border border-white/5 rotate-45 animate-float opacity-30" style={{ animationDuration: '20s', animationDelay: '2s' }} />
        <div className="absolute bottom-[20%] left-[20%] w-32 h-32 border border-white/5 rounded-full opacity-20" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Main heading with rainbow gradient */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="text-gradient-rainbow">Master</span>{' '}
          <span className="text-[#e0e0e8]">the Art of</span>
          <br />
          <span className="text-gradient-purple">Prompt Engineering</span>
        </h1>

        {/* Subtitle with multicolor highlights */}
        <p className="text-xl md:text-2xl text-[#a0a0b0] mb-8 max-w-2xl mx-auto">
          Learn to <span className="text-green">think</span>,{' '}
          <span className="text-cyan">structure</span>,{' '}
          <span className="text-purple">debug</span>, and{' '}
          <span className="text-pink">improve</span> prompts through
          interaction and logic — not copying.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {loading ? (
            <div className="h-12 w-40 bg-[#1a1a2e] rounded-lg animate-pulse" />
          ) : user ? (
            <Link href="/dashboard">
              <Button size="lg" className="group glow-multicolor">
                Go to Dashboard
                <IconArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/signup">
                <Button size="lg" className="group glow-multicolor">
                  Start Learning
                  <IconArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="secondary" size="lg" className="hover-glow-cyan">
                  Sign In
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Stats with different colors */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          <div className="text-center p-4 rounded-xl glass-green">
            <div className="text-3xl font-bold text-green">5+</div>
            <div className="text-sm text-[#606070]">Modules</div>
          </div>
          <div className="text-center p-4 rounded-xl glass-cyan">
            <div className="text-3xl font-bold text-cyan">20+</div>
            <div className="text-sm text-[#606070]">Patterns</div>
          </div>
          <div className="text-center p-4 rounded-xl glass-purple">
            <div className="text-3xl font-bold text-purple">15+</div>
            <div className="text-sm text-[#606070]">Assignments</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  color
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: 'green' | 'cyan' | 'purple' | 'pink';
}) {
  const colorClasses = {
    green: 'bg-green-subtle hover:border-[#00ff88]/50 hover-glow-green',
    cyan: 'bg-cyan-subtle hover:border-[#00d4ff]/50 hover-glow-cyan',
    purple: 'bg-purple-subtle hover:border-[#a855f7]/50 hover-glow-purple',
    pink: 'bg-pink-subtle hover:border-[#ff0080]/50',
  };

  const iconBgClasses = {
    green: 'bg-[#00ff88]/10 group-hover:bg-[#00ff88]/20',
    cyan: 'bg-[#00d4ff]/10 group-hover:bg-[#00d4ff]/20',
    purple: 'bg-[#a855f7]/10 group-hover:bg-[#a855f7]/20',
    pink: 'bg-[#ff0080]/10 group-hover:bg-[#ff0080]/20',
  };

  return (
    <div className={`relative p-6 rounded-xl bg-[#12121a]/60 backdrop-blur-sm border border-[#2a2a40] transition-all group overflow-hidden ${colorClasses[color]}`}>
      {/* Internal Glow Effect */}
      <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[50px] opacity-0 group-hover:opacity-20 transition-opacity duration-500 ${iconBgClasses[color].split(' ')[0]}`} />

      <div className={`relative w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-colors ${iconBgClasses[color]}`}>
        {icon}
      </div>
      <h3 className="relative text-xl font-semibold mb-2 text-[#e0e0e8]">{title}</h3>
      <p className="relative text-[#808090]">{description}</p>
    </div>
  );
}

function FeaturesSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Build <span className="text-gradient-rainbow">Real Skills</span>
          </h2>
          <p className="text-center text-[#808090] mb-16 max-w-2xl mx-auto">
            Not just another prompt library. PromptCraft teaches you the fundamentals
            of effective prompting through hands-on practice.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="p-6 rounded-xl bg-[#12121a]/80 border border-[#2a2a40] h-48 animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Build <span className="text-gradient-rainbow">Real Skills</span>
        </h2>
        <p className="text-center text-[#808090] mb-16 max-w-2xl mx-auto">
          Not just another prompt library. PromptCraft teaches you the fundamentals
          of effective prompting through hands-on practice.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard
            icon={<IconModule size={24} color="#00ff88" />}
            title="Learning Modules"
            description="Progressive lessons from beginner to advanced with locked progression."
            color="green"
          />
          <FeatureCard
            icon={<IconCode size={24} color="#00d4ff" />}
            title="Practice Playground"
            description="Real-time feedback as you write prompts with live scoring."
            color="cyan"
          />
          <FeatureCard
            icon={<IconDebug size={24} color="#a855f7" />}
            title="Prompt Debugger"
            description="Paste failed prompts and get actionable improvement suggestions."
            color="purple"
          />
          <FeatureCard
            icon={<IconVault size={24} color="#ff0080" />}
            title="Use-Case Vault"
            description="Intent-based prompt patterns for common scenarios."
            color="pink"
          />
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    { number: '01', title: 'Learn the Fundamentals', description: 'Understand the core components of effective prompts.', color: 'text-green' },
    { number: '02', title: 'Practice with Feedback', description: 'Write prompts and get instant, detailed analysis.', color: 'text-cyan' },
    { number: '03', title: 'Complete Assignments', description: 'Apply your skills to real-world scenarios.', color: 'text-purple' },
    { number: '04', title: 'Master the Craft', description: 'Level up and unlock advanced techniques.', color: 'text-pink' },
  ];

  return (
    <section className="py-24 px-6 bg-[#0c0c12]">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          How It <span className="text-gradient-purple">Works</span>
        </h2>

        <div className="space-y-8">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex items-start gap-6 p-6 rounded-xl hover:bg-[#12121a] transition-colors border border-transparent hover:border-[#2a2a40]"
            >
              <div className={`text-4xl font-bold ${step.color} opacity-50`}>{step.number}</div>
              <div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-[#808090]">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const [user, setUser] = useState<User | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const auth = getFirebaseAuth();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  if (!mounted) {
    return (
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to <span className="text-gradient-rainbow">Level Up</span>?
          </h2>
          <p className="text-xl text-[#808090] mb-8">
            Start your journey to becoming a prompt engineering expert today.
          </p>
          <div className="h-12 w-40 bg-[#1a1a2e] rounded-lg animate-pulse mx-auto" />
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        {/* Animated gradient border card */}
        <div className="border-gradient-animated p-12 rounded-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to <span className="text-gradient-rainbow">Level Up</span>?
          </h2>
          <p className="text-xl text-[#808090] mb-8">
            Start your journey to becoming a prompt engineering expert today.
          </p>

          {user ? (
            <Link href="/dashboard">
              <Button size="lg" className="group glow-multicolor">
                Continue Learning
                <IconArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          ) : (
            <Link href="/signup">
              <Button size="lg" className="group glow-multicolor">
                Get Started Free
                <IconArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-[#2a2a40]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-[#606070] text-sm">
          © 2026 <span className="text-gradient">PromptCraft</span>. All rights reserved.
        </div>
        <div className="flex gap-6 text-sm text-[#606070]">
          <Link href="/privacy" className="hover:text-cyan transition-colors">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-cyan transition-colors">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <main className="relative">
      {/* 3D Background */}
      <Suspense fallback={<div className="fixed inset-0 bg-[#0a0a0f] -z-10" />}>
        <Background3D />
      </Suspense>

      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <CTASection />
      <Footer />
    </main>
  );
}
