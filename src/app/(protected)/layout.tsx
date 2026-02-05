'use client';

import { useEffect, ReactNode, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, onAuthStateChanged, User, signOut as firebaseSignOut } from 'firebase/auth';
import {
    IconHome, IconModule, IconCode, IconDebug,
    IconVault, IconUser, IconLogout, IconMenu, IconClose,
    IconProgress
} from '@/components/ui/Icons';

function getFirebaseAuth() {
    const firebaseConfig = {
        apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
        authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
        storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
        messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
        appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    };

    let app;
    if (getApps().length === 0) {
        app = initializeApp(firebaseConfig);
    } else {
        app = getApps()[0];
    }

    return getAuth(app);
}

interface NavItemProps {
    href: string;
    icon: React.ReactNode;
    label: string;
    active: boolean;
    color: string;
}

function NavItem({ href, icon, label, active, color }: NavItemProps) {
    const colorStyles: Record<string, { activeBg: string; activeBorder: string; activeText: string }> = {
        green: { activeBg: 'bg-[#00ff88]/10', activeBorder: 'border-l-[#00ff88]', activeText: 'text-[#00ff88]' },
        cyan: { activeBg: 'bg-[#00d4ff]/10', activeBorder: 'border-l-[#00d4ff]', activeText: 'text-[#00d4ff]' },
        purple: { activeBg: 'bg-[#a855f7]/10', activeBorder: 'border-l-[#a855f7]', activeText: 'text-[#a855f7]' },
        pink: { activeBg: 'bg-[#ff0080]/10', activeBorder: 'border-l-[#ff0080]', activeText: 'text-[#ff0080]' },
        orange: { activeBg: 'bg-[#ff6b00]/10', activeBorder: 'border-l-[#ff6b00]', activeText: 'text-[#ff6b00]' },
        yellow: { activeBg: 'bg-[#ffc107]/10', activeBorder: 'border-l-[#ffc107]', activeText: 'text-[#ffc107]' },
    };

    const styles = colorStyles[color] || colorStyles.green;

    return (
        <Link
            href={href}
            className={`
        flex items-center gap-3 px-4 py-3 rounded-lg transition-all border-l-2
        ${active
                    ? `${styles.activeBg} ${styles.activeText} ${styles.activeBorder}`
                    : 'text-[#808090] hover:text-[#e0e0e8] hover:bg-[#1a1a2e] border-l-transparent'
                }
      `}
        >
            {icon}
            <span>{label}</span>
        </Link>
    );
}

function Sidebar({ user, onClose }: { user: User; onClose?: () => void }) {
    const pathname = usePathname();

    const handleSignOut = async () => {
        const auth = getFirebaseAuth();
        await firebaseSignOut(auth);
        window.location.href = '/';
    };

    const navItems = [
        { href: '/dashboard', icon: <IconHome size={20} color={pathname === '/dashboard' ? '#00ff88' : undefined} />, label: 'Dashboard', color: 'green' },
        { href: '/modules', icon: <IconModule size={20} color={pathname.startsWith('/modules') ? '#00d4ff' : undefined} />, label: 'Modules', color: 'cyan' },
        { href: '/playground', icon: <IconCode size={20} color={pathname === '/playground' ? '#a855f7' : undefined} />, label: 'Playground', color: 'purple' },
        { href: '/debugger', icon: <IconDebug size={20} color={pathname === '/debugger' ? '#ff6b00' : undefined} />, label: 'Debugger', color: 'orange' },
        { href: '/assignments', icon: <IconProgress size={20} color={pathname === '/assignments' ? '#ffc107' : undefined} />, label: 'Assignments', color: 'yellow' },
        { href: '/vault', icon: <IconVault size={20} color={pathname === '/vault' ? '#ff0080' : undefined} />, label: 'Use-Case Vault', color: 'pink' },
    ];

    return (
        <aside className="w-64 h-screen bg-[#0c0c12] border-r border-[#2a2a40] flex flex-col">
            <div className="p-6 border-b border-[#2a2a40] flex items-center justify-between">
                <Link href="/dashboard" className="text-xl font-bold text-gradient-rainbow">
                    PromptCraft
                </Link>
                {onClose && (
                    <button onClick={onClose} className="lg:hidden text-[#606070] hover:text-[#e0e0e8]">
                        <IconClose size={20} />
                    </button>
                )}
            </div>

            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                {navItems.map(item => (
                    <NavItem
                        key={item.href}
                        href={item.href}
                        icon={item.icon}
                        label={item.label}
                        color={item.color}
                        active={pathname === item.href || pathname.startsWith(item.href + '/')}
                    />
                ))}
            </nav>

            <div className="p-4 border-t border-[#2a2a40]">
                <div className="flex items-center gap-3 mb-4 px-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00ff88] to-[#00d4ff] p-[2px]">
                        <div className="w-full h-full rounded-full bg-[#0c0c12] flex items-center justify-center">
                            <IconUser size={18} color="#00ff88" />
                        </div>
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[#e0e0e8] truncate">
                            {user?.displayName || 'User'}
                        </p>
                        <p className="text-xs text-[#606070] truncate">
                            {user?.email}
                        </p>
                    </div>
                </div>

                <button
                    onClick={handleSignOut}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[#808090] hover:text-[#ff4444] hover:bg-[#ff4444]/10 transition-all"
                >
                    <IconLogout size={20} />
                    <span>Sign Out</span>
                </button>
            </div>
        </aside>
    );
}

function MobileHeader({ onMenuClick }: { onMenuClick: () => void }) {
    return (
        <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#0c0c12] border-b border-[#2a2a40] flex items-center justify-between px-4 z-40">
            <Link href="/dashboard" className="text-xl font-bold text-gradient-rainbow">
                PromptCraft
            </Link>
            <button
                onClick={onMenuClick}
                className="p-2 text-[#606070] hover:text-cyan transition-colors"
            >
                <IconMenu size={24} />
            </button>
        </header>
    );
}

export default function ProtectedLayout({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        const auth = getFirebaseAuth();
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);

            if (!currentUser) {
                window.location.href = '/login';
            }
        });

        return () => unsubscribe();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    {/* Animated gradient spinner */}
                    <div className="relative w-12 h-12">
                        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#00ff88] border-r-[#00d4ff] animate-spin" />
                        <div className="absolute inset-1 rounded-full border-4 border-transparent border-b-[#a855f7] border-l-[#ff0080] animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.8s' }} />
                    </div>
                    <span className="text-[#606070]">Loading...</span>
                </div>
            </div>
        );
    }

    if (!user) {
        return null;
    }

    return (
        <div className="min-h-screen bg-[#0a0a0f] flex">
            <div className="hidden lg:block">
                <Sidebar user={user} />
            </div>

            {sidebarOpen && (
                <div
                    className="lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
                    onClick={() => setSidebarOpen(false)}
                >
                    <div
                        className="w-64 h-full"
                        onClick={e => e.stopPropagation()}
                    >
                        <Sidebar user={user} onClose={() => setSidebarOpen(false)} />
                    </div>
                </div>
            )}

            <MobileHeader onMenuClick={() => setSidebarOpen(true)} />

            <main className="flex-1 min-h-screen lg:pt-0 pt-16">
                {children}
            </main>
        </div>
    );
}
