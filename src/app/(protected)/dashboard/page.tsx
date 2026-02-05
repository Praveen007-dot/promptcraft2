'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, onAuthStateChanged, User } from 'firebase/auth';
import { IconArrowRight, IconModule, IconCode, IconDebug, IconProgress, IconVault, IconStreak } from '@/components/ui/Icons';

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

export default function DashboardPage() {
    const [user, setUser] = useState<User | null>(null);
    const [mounted, setMounted] = useState(false);
    const [progress, setProgress] = useState({
        level: 1,
        levelLabel: 'Beginner',
        xp: 0,
        streak: 0,
        totalCompleted: 0,
    });
    const [loadingProgress, setLoadingProgress] = useState(true);

    useEffect(() => {
        setMounted(true);
        const auth = getFirebaseAuth();
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setUser(currentUser);

            if (currentUser) {
                // Fetch user progress
                setLoadingProgress(true);
                try {
                    const { getUserProgress, updateStreak, getLevelLabel } = await import('@/lib/firebase/progress');

                    // Update streak first
                    await updateStreak(currentUser.uid);

                    // Fetch updated progress
                    const userProgress = await getUserProgress(currentUser.uid);
                    setProgress({
                        level: userProgress.level,
                        levelLabel: getLevelLabel(userProgress.level),
                        xp: userProgress.xp,
                        streak: userProgress.streak,
                        totalCompleted: userProgress.totalCompleted,
                    });
                } catch (error) {
                    console.error('Error loading progress:', error);
                } finally {
                    setLoadingProgress(false);
                }
            }
        });
        return () => unsubscribe();
    }, []);

    if (!mounted) {
        return (
            <div className="p-8">
                <div className="animate-pulse">
                    <div className="h-8 bg-[#1a1a2e] rounded w-1/3 mb-4"></div>
                    <div className="h-4 bg-[#1a1a2e] rounded w-1/2 mb-8"></div>
                    <div className="grid grid-cols-3 gap-4 mb-8">
                        <div className="h-24 bg-[#1a1a2e] rounded"></div>
                        <div className="h-24 bg-[#1a1a2e] rounded"></div>
                        <div className="h-24 bg-[#1a1a2e] rounded"></div>
                    </div>
                </div>
            </div>
        );
    }

    const stats = [
        { label: 'Current Level', value: loadingProgress ? '-' : progress.level.toString(), sublabel: progress.levelLabel, color: 'green', icon: <IconProgress size={20} /> },
        { label: 'Day Streak', value: loadingProgress ? '-' : progress.streak.toString(), sublabel: 'days', color: 'orange', icon: <IconStreak size={20} /> },
        { label: 'Completed', value: loadingProgress ? '-' : progress.totalCompleted.toString(), sublabel: 'assignments', color: 'purple', icon: <IconModule size={20} /> },
    ];

    const quickActions = [
        {
            href: '/playground',
            icon: <IconCode size={24} />,
            title: 'Practice Playground',
            desc: 'Write and test prompts with real-time feedback',
            color: 'cyan',
            glow: 'hover:shadow-[0_0_20px_rgba(0,212,255,0.2)]'
        },
        {
            href: '/modules',
            icon: <IconModule size={24} />,
            title: 'Learning Modules',
            desc: 'Continue learning prompt engineering',
            color: 'green',
            glow: 'hover:shadow-[0_0_20px_rgba(0,255,136,0.2)]'
        },
        {
            href: '/debugger',
            icon: <IconDebug size={24} />,
            title: 'Prompt Debugger',
            desc: 'Analyze and improve weak prompts',
            color: 'purple',
            glow: 'hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]'
        },
        {
            href: '/assignments',
            icon: <IconProgress size={24} />,
            title: 'Assignments',
            desc: 'Complete practical exercises',
            color: 'yellow',
            glow: 'hover:shadow-[0_0_20px_rgba(255,193,7,0.2)]'
        },
        {
            href: '/vault',
            icon: <IconVault size={24} />,
            title: 'Use-Case Vault',
            desc: 'Browse prompt patterns and templates',
            color: 'pink',
            glow: 'hover:shadow-[0_0_20px_rgba(255,0,128,0.2)]'
        },
    ];

    const colorClasses: Record<string, { bg: string; text: string; border: string; iconBg: string }> = {
        green: { bg: 'bg-green-subtle', text: 'text-green', border: 'border-[#00ff88]/30', iconBg: 'bg-[#00ff88]/10' },
        cyan: { bg: 'bg-cyan-subtle', text: 'text-cyan', border: 'border-[#00d4ff]/30', iconBg: 'bg-[#00d4ff]/10' },
        purple: { bg: 'bg-purple-subtle', text: 'text-purple', border: 'border-[#a855f7]/30', iconBg: 'bg-[#a855f7]/10' },
        pink: { bg: 'bg-pink-subtle', text: 'text-pink', border: 'border-[#ff0080]/30', iconBg: 'bg-[#ff0080]/10' },
        orange: { bg: 'bg-orange-subtle', text: 'text-orange', border: 'border-[#ff6b00]/30', iconBg: 'bg-[#ff6b00]/10' },
        yellow: { bg: 'bg-[rgba(255,193,7,0.1)]', text: 'text-yellow', border: 'border-[#ffc107]/30', iconBg: 'bg-[#ffc107]/10' },
    };

    return (
        <div className="p-8 max-w-6xl mx-auto">
            {/* Welcome Section */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">
                    Welcome back, <span className="text-gradient">{user?.displayName || 'Learner'}</span>!
                </h1>
                <p className="text-[#808090]">
                    Ready to level up your prompt engineering skills?
                </p>
            </div>

            {/* Stats Grid with different colors */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {stats.map((stat) => {
                    const colors = colorClasses[stat.color];
                    return (
                        <div
                            key={stat.label}
                            className={`p-6 rounded-xl bg-[#12121a] border ${colors.border} hover:border-opacity-70 transition-all ${colors.bg}`}
                        >
                            <div className="flex items-center gap-3 mb-2">
                                <div className={`p-2 rounded-lg ${colors.iconBg} ${colors.text}`}>
                                    {stat.icon}
                                </div>
                                <p className="text-[#808090] text-sm">{stat.label}</p>
                            </div>
                            <p className={`text-3xl font-bold ${colors.text}`}>{stat.value}</p>
                            <p className="text-[#606070] text-sm">{stat.sublabel}</p>
                        </div>
                    );
                })}
            </div>

            {/* Quick Actions */}
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {quickActions.map((action) => {
                    const colors = colorClasses[action.color];
                    return (
                        <Link
                            key={action.href}
                            href={action.href}
                            className={`group p-6 rounded-xl bg-[#12121a] border border-[#2a2a40] hover:${colors.border} transition-all ${action.glow}`}
                        >
                            <div className="flex items-start gap-4">
                                <div className={`p-3 rounded-lg ${colors.iconBg} ${colors.text} group-hover:scale-110 transition-transform`}>
                                    {action.icon}
                                </div>
                                <div className="flex-1">
                                    <h3 className={`font-semibold mb-1 group-hover:${colors.text} transition-colors flex items-center gap-2`}>
                                        {action.title}
                                        <IconArrowRight size={16} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                                    </h3>
                                    <p className="text-sm text-[#808090]">{action.desc}</p>
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>

            {/* Assignments Overview */}
            <div className="mt-8">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold">Assignments Progress</h2>
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-[#808090]">
                            {progress.totalCompleted}/10 completed
                        </span>
                        <Link href="/assignments" className="text-sm text-[#00ff88] hover:underline">
                            View All →
                        </Link>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                        { id: 1, title: 'Email Assistant - Prompt Fundamentals', module: 1, level: 'Beginner', passScore: 50 },
                        { id: 2, title: 'Expert Consultant - Role Mastery', module: 2, level: 'Beginner', passScore: 50 },
                        { id: 3, title: 'Task Precision - Action Verbs', module: 3, level: 'Beginner', passScore: 50 },
                        { id: 4, title: 'JSON Data Generator - Format Mastery', module: 4, level: 'Intermediate', passScore: 55 },
                        { id: 5, title: 'Math Problem Solver - CoT Reasoning', module: 5, level: 'Intermediate', passScore: 55 },
                        { id: 6, title: 'Text Classifier - Few-Shot Examples', module: 6, level: 'Intermediate', passScore: 55 },
                        { id: 7, title: 'Prompt Optimizer - Meta-Prompting', module: 7, level: 'Advanced', passScore: 60 },
                        { id: 8, title: 'Research Pipeline - Multi-Step Chain', module: 8, level: 'Advanced', passScore: 60 },
                        { id: 9, title: 'Multi-Path Solver - Tree of Thoughts', module: 9, level: 'Advanced', passScore: 60 },
                        { id: 10, title: 'Code Review System - Domain Application', module: 10, level: 'Advanced', passScore: 60 },
                    ].map((assignment) => {
                        // For demo purposes, mark first few as completed based on totalCompleted
                        const isCompleted = assignment.id <= progress.totalCompleted;
                        const levelColors: Record<string, string> = {
                            'Beginner': 'text-green-400 bg-green-400/10',
                            'Intermediate': 'text-yellow-400 bg-yellow-400/10',
                            'Advanced': 'text-red-400 bg-red-400/10',
                        };
                        return (
                            <Link
                                key={assignment.id}
                                href="/assignments"
                                className={`flex items-center gap-3 p-4 rounded-lg border transition-all group ${isCompleted
                                        ? 'bg-[#00ff88]/5 border-[#00ff88]/30'
                                        : 'bg-[#12121a] border-[#2a2a40] hover:border-[#00ff88]/50'
                                    }`}
                            >
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${isCompleted
                                        ? 'bg-[#00ff88]/20 text-[#00ff88]'
                                        : 'bg-[#1a1a2e] text-[#808090]'
                                    }`}>
                                    {isCompleted ? '✓' : assignment.module}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className={`font-medium text-sm truncate ${isCompleted
                                            ? 'text-[#00ff88]'
                                            : 'group-hover:text-[#00ff88]'
                                        } transition-colors`}>
                                        {assignment.title}
                                    </p>
                                    <p className="text-xs text-[#606070]">
                                        Module {assignment.module} • Pass: {assignment.passScore}%
                                    </p>
                                </div>
                                <span className={`px-2 py-0.5 rounded-full text-xs flex-shrink-0 ${levelColors[assignment.level]}`}>
                                    {isCompleted ? 'Done' : assignment.level}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </div>

            {/* Getting Started - with gradient border */}
            <div className="mt-8 border-gradient-animated p-1 rounded-xl">
                <div className="p-6 rounded-xl bg-[#12121a]">
                    <h2 className="text-xl font-semibold mb-2 text-gradient">Getting Started</h2>
                    <p className="text-[#a0a0b0] mb-4">
                        New to prompt engineering? Start with our structured learning path.
                    </p>
                    <Link
                        href="/modules"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-[#00ff88] to-[#00d4ff] text-[#0a0a0f] font-semibold hover:shadow-[0_0_30px_rgba(0,255,136,0.4)] transition-all"
                    >
                        Start Module 1
                        <IconArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </div>
    );
}
