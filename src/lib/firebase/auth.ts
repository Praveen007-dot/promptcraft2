'use client';

import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    signOut as firebaseSignOut,
    onAuthStateChanged,
    User,
    updateProfile,
} from 'firebase/auth';
import { auth } from './config';
import { createUserDocument } from './db';

const googleProvider = new GoogleAuthProvider();

export interface AuthResult {
    success: boolean;
    user?: User;
    error?: string;
}

// Sign up with email and password
export async function signUpWithEmail(
    email: string,
    password: string,
    name: string
): Promise<AuthResult> {
    if (!auth) {
        console.error('Firebase auth not initialized');
        return { success: false, error: 'Firebase not configured. Please check your settings.' };
    }

    try {
        const result = await createUserWithEmailAndPassword(auth, email, password);

        // Update display name
        await updateProfile(result.user, { displayName: name });

        // Create user document in Firestore
        try {
            await createUserDocument(result.user.uid, {
                name,
                email,
                createdAt: new Date(),
            });
        } catch (dbError) {
            console.warn('Failed to create user document:', dbError);
        }

        return { success: true, user: result.user };
    } catch (error: unknown) {
        console.error('Signup error:', error);
        const firebaseError = error as { code?: string; message?: string };

        // Better error messages
        if (firebaseError.code === 'auth/email-already-in-use') {
            return { success: false, error: 'This email is already registered. Try signing in instead.' };
        }
        if (firebaseError.code === 'auth/weak-password') {
            return { success: false, error: 'Password should be at least 6 characters.' };
        }
        if (firebaseError.code === 'auth/invalid-email') {
            return { success: false, error: 'Please enter a valid email address.' };
        }

        return { success: false, error: firebaseError.message || 'Signup failed' };
    }
}

// Sign in with email and password
export async function signInWithEmail(
    email: string,
    password: string
): Promise<AuthResult> {
    if (!auth) {
        console.error('Firebase auth not initialized');
        return { success: false, error: 'Firebase not configured. Please check your settings.' };
    }

    try {
        const result = await signInWithEmailAndPassword(auth, email, password);
        return { success: true, user: result.user };
    } catch (error: unknown) {
        console.error('Sign in error:', error);
        const firebaseError = error as { code?: string; message?: string };

        if (firebaseError.code === 'auth/user-not-found') {
            return { success: false, error: 'No account found with this email.' };
        }
        if (firebaseError.code === 'auth/wrong-password') {
            return { success: false, error: 'Incorrect password.' };
        }
        if (firebaseError.code === 'auth/invalid-credential') {
            return { success: false, error: 'Invalid email or password.' };
        }

        return { success: false, error: firebaseError.message || 'Sign in failed' };
    }
}

// Sign in with Google
export async function signInWithGoogle(): Promise<AuthResult> {
    if (!auth) {
        console.error('Firebase auth not initialized');
        return { success: false, error: 'Firebase not configured. Please check your settings.' };
    }

    try {
        const result = await signInWithPopup(auth, googleProvider);

        // Create or update user document
        try {
            await createUserDocument(result.user.uid, {
                name: result.user.displayName || 'User',
                email: result.user.email || '',
                createdAt: new Date(),
            });
        } catch (dbError) {
            console.warn('Failed to create user document:', dbError);
        }

        return { success: true, user: result.user };
    } catch (error: unknown) {
        console.error('Google sign in error:', error);
        const firebaseError = error as { code?: string; message?: string };

        if (firebaseError.code === 'auth/popup-closed-by-user') {
            return { success: false, error: 'Sign in was cancelled.' };
        }

        return { success: false, error: firebaseError.message || 'Google sign in failed' };
    }
}

// Sign out
export async function signOut(): Promise<{ success: boolean; error?: string }> {
    if (!auth) {
        return { success: false, error: 'Firebase not configured' };
    }

    try {
        await firebaseSignOut(auth);
        return { success: true };
    } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : 'Sign out failed';
        return { success: false, error: errorMessage };
    }
}

// Auth state listener
export function onAuthChange(callback: (user: User | null) => void): () => void {
    if (!auth) {
        console.warn('Firebase auth not available');
        callback(null);
        return () => { };
    }

    return onAuthStateChanged(auth, callback);
}

// Get current user
export function getCurrentUser(): User | null {
    return auth?.currentUser || null;
}
