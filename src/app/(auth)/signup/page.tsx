'use client';

import { useState } from 'react';
import Link from 'next/link';
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';

export default function SignupPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            setLoading(false);
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            setLoading(false);
            return;
        }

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
            const result = await createUserWithEmailAndPassword(auth, email, password);
            await updateProfile(result.user, { displayName: name });

            setSuccess(`Account created! Welcome, ${name}!`);

            setTimeout(() => {
                window.location.href = '/dashboard';
            }, 1000);
        } catch (err: any) {
            console.error('Signup error:', err);
            if (err.code === 'auth/email-already-in-use') {
                setError('This email is already registered. Try signing in instead.');
            } else if (err.code === 'auth/weak-password') {
                setError('Password should be at least 6 characters.');
            } else if (err.code === 'auth/invalid-email') {
                setError('Please enter a valid email address.');
            } else {
                setError(err.message || 'Failed to sign up');
            }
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
                    Create Account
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

                <form onSubmit={handleSignup}>
                    <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', color: '#a0a0b0' }}>
                            Name
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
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
                            placeholder="Your name"
                        />
                    </div>

                    <div style={{ marginBottom: '16px' }}>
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

                    <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', color: '#a0a0b0' }}>
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength={6}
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

                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', color: '#a0a0b0' }}>
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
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
                        {loading ? 'Creating account...' : 'Create Account'}
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '20px', color: '#808090' }}>
                    Already have an account?{' '}
                    <Link href="/login" style={{ color: '#00ff88' }}>Sign in</Link>
                </p>

                <p style={{ textAlign: 'center', marginTop: '10px' }}>
                    <Link href="/" style={{ color: '#606070' }}>← Back to home</Link>
                </p>
            </div>
        </div>
    );
}
