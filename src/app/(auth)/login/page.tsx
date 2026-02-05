'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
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

            const auth = getAuth(app);
            const result = await signInWithEmailAndPassword(auth, email, password);
            setSuccess(`Logged in as: ${result.user.email}`);

            // Redirect after short delay
            setTimeout(() => {
                window.location.href = '/dashboard';
            }, 1000);
        } catch (err: any) {
            console.error('Login error:', err);
            setError(`Error: ${err.code} - ${err.message}`);
        }

        setLoading(false);
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#0a0a0f',
            color: '#e0e0e8',
            fontFamily: 'system-ui, sans-serif'
        }}>
            <div style={{ width: '100%', maxWidth: '400px', padding: '20px' }}>
                <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#00ff88' }}>
                    Sign In
                </h1>

                {error && (
                    <div style={{
                        padding: '15px',
                        background: '#ff444420',
                        border: '1px solid #ff4444',
                        borderRadius: '8px',
                        marginBottom: '20px',
                        color: '#ff4444'
                    }}>
                        {error}
                    </div>
                )}

                {success && (
                    <div style={{
                        padding: '15px',
                        background: '#00ff8820',
                        border: '1px solid #00ff88',
                        borderRadius: '8px',
                        marginBottom: '20px',
                        color: '#00ff88'
                    }}>
                        {success}
                    </div>
                )}

                <form onSubmit={handleLogin}>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', color: '#a0a0b0' }}>
                            Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            style={{
                                width: '100%',
                                padding: '12px 16px',
                                background: '#1a1a2e',
                                border: '1px solid #2a2a40',
                                borderRadius: '8px',
                                color: '#e0e0e8',
                                fontSize: '16px',
                                boxSizing: 'border-box'
                            }}
                            placeholder="you@example.com"
                        />
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', color: '#a0a0b0' }}>
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            style={{
                                width: '100%',
                                padding: '12px 16px',
                                background: '#1a1a2e',
                                border: '1px solid #2a2a40',
                                borderRadius: '8px',
                                color: '#e0e0e8',
                                fontSize: '16px',
                                boxSizing: 'border-box'
                            }}
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            width: '100%',
                            padding: '14px',
                            background: loading ? '#666' : '#00ff88',
                            color: '#000',
                            border: 'none',
                            borderRadius: '8px',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            cursor: loading ? 'not-allowed' : 'pointer'
                        }}
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '20px', color: '#808090' }}>
                    Don&apos;t have an account?{' '}
                    <Link href="/signup" style={{ color: '#00ff88' }}>Sign up</Link>
                </p>

                <p style={{ textAlign: 'center', marginTop: '10px' }}>
                    <Link href="/" style={{ color: '#606070' }}>← Back to home</Link>
                </p>
            </div>
        </div>
    );
}
