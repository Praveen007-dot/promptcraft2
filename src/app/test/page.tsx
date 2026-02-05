'use client';

import { useState, useEffect } from 'react';
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';

export default function TestPage() {
    const [status, setStatus] = useState('Checking...');
    const [email, setEmail] = useState('test@example.com');
    const [password, setPassword] = useState('test123456');
    const [result, setResult] = useState('');

    useEffect(() => {
        // Check environment variables
        const config = {
            apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
            authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
            projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
        };

        if (config.apiKey && config.authDomain && config.projectId) {
            setStatus(`✅ Firebase Config Found:\n- API Key: ${config.apiKey.substring(0, 10)}...\n- Auth Domain: ${config.authDomain}\n- Project ID: ${config.projectId}`);
        } else {
            setStatus(`❌ Missing Firebase Config:\n- API Key: ${config.apiKey ? 'OK' : 'MISSING'}\n- Auth Domain: ${config.authDomain ? 'OK' : 'MISSING'}\n- Project ID: ${config.projectId ? 'OK' : 'MISSING'}`);
        }
    }, []);

    const testSignup = async () => {
        setResult('Testing signup...');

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
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            setResult(`✅ SUCCESS! User created: ${userCredential.user.email}`);
        } catch (error: any) {
            setResult(`❌ ERROR: ${error.code} - ${error.message}`);
        }
    };

    const testLogin = async () => {
        setResult('Testing login...');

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
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            setResult(`✅ SUCCESS! Logged in: ${userCredential.user.email}`);
        } catch (error: any) {
            setResult(`❌ ERROR: ${error.code} - ${error.message}`);
        }
    };

    return (
        <div style={{ padding: '40px', fontFamily: 'monospace', background: '#0a0a0f', color: '#e0e0e8', minHeight: '100vh' }}>
            <h1 style={{ color: '#00ff88' }}>Firebase Test Page</h1>

            <div style={{ background: '#1a1a2e', padding: '20px', borderRadius: '8px', marginBottom: '20px', whiteSpace: 'pre-wrap' }}>
                <strong>Config Status:</strong>
                <br />{status}
            </div>

            <div style={{ marginBottom: '20px' }}>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    style={{ padding: '10px', marginRight: '10px', background: '#2a2a40', border: 'none', color: '#fff', borderRadius: '4px' }}
                />
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    style={{ padding: '10px', marginRight: '10px', background: '#2a2a40', border: 'none', color: '#fff', borderRadius: '4px' }}
                />
            </div>

            <div style={{ marginBottom: '20px' }}>
                <button
                    onClick={testSignup}
                    style={{ padding: '10px 20px', marginRight: '10px', background: '#00ff88', color: '#000', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    Test Signup
                </button>
                <button
                    onClick={testLogin}
                    style={{ padding: '10px 20px', background: '#0088ff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    Test Login
                </button>
            </div>

            {result && (
                <div style={{ background: '#1a1a2e', padding: '20px', borderRadius: '8px', whiteSpace: 'pre-wrap' }}>
                    <strong>Result:</strong>
                    <br />{result}
                </div>
            )}
        </div>
    );
}
