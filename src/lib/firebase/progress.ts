import { getFirestore, doc, getDoc, setDoc, updateDoc, increment, arrayUnion } from 'firebase/firestore';
import { getApps } from 'firebase/app';

interface UserProgress {
    level: number;
    xp: number;
    streak: number;
    lastActiveDate: string; // ISO date string
    completedAssignments: string[];
    totalCompleted: number;
}

const DEFAULT_PROGRESS: UserProgress = {
    level: 1,
    xp: 0,
    streak: 0,
    lastActiveDate: new Date().toISOString().split('T')[0],
    completedAssignments: [],
    totalCompleted: 0,
};

// Initialize Firestore
function getFirestoreInstance() {
    if (getApps().length === 0) {
        throw new Error('Firebase not initialized');
    }
    return getFirestore(getApps()[0]);
}

// Calculate level from XP (200 XP per level for easier progression)
export function calculateLevel(xp: number): number {
    return Math.floor(xp / 200) + 1;
}

// Get level label
export function getLevelLabel(level: number): string {
    if (level <= 2) return 'Beginner';
    if (level <= 4) return 'Intermediate';
    if (level <= 6) return 'Advanced';
    return 'Expert';
}

// Get user progress from Firestore
export async function getUserProgress(uid: string): Promise<UserProgress> {
    try {
        const db = getFirestoreInstance();
        const progressRef = doc(db, 'users', uid, 'data', 'progress');
        const progressSnap = await getDoc(progressRef);

        if (progressSnap.exists()) {
            const data = progressSnap.data() as UserProgress;
            // Recalculate level in case XP changed
            data.level = calculateLevel(data.xp);
            return data;
        } else {
            // Create default progress for new user
            await setDoc(progressRef, DEFAULT_PROGRESS);
            return DEFAULT_PROGRESS;
        }
    } catch (error) {
        console.error('Error fetching user progress:', error);
        return DEFAULT_PROGRESS;
    }
}

// Update streak based on last active date
export async function updateStreak(uid: string): Promise<number> {
    try {
        const db = getFirestoreInstance();
        const progressRef = doc(db, 'users', uid, 'data', 'progress');
        const progressSnap = await getDoc(progressRef);

        const today = new Date().toISOString().split('T')[0];

        if (!progressSnap.exists()) {
            // New user - set streak to 1
            await setDoc(progressRef, {
                ...DEFAULT_PROGRESS,
                streak: 1,
                lastActiveDate: today,
            });
            return 1;
        }

        const data = progressSnap.data() as UserProgress;
        const lastActive = new Date(data.lastActiveDate);
        const currentDate = new Date(today);
        const diffDays = Math.floor((currentDate.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24));

        let newStreak = data.streak;

        if (diffDays === 0) {
            // Same day - no change
            return data.streak;
        } else if (diffDays === 1) {
            // Next day - increment streak
            newStreak = data.streak + 1;
        } else {
            // Missed days - reset to 1
            newStreak = 1;
        }

        await updateDoc(progressRef, {
            streak: newStreak,
            lastActiveDate: today,
        });

        return newStreak;
    } catch (error) {
        console.error('Error updating streak:', error);
        return 0;
    }
}

// Mark assignment as completed and award XP
export async function completeAssignment(uid: string, assignmentId: string): Promise<{ xp: number; level: number; leveledUp: boolean }> {
    try {
        const db = getFirestoreInstance();
        const progressRef = doc(db, 'users', uid, 'data', 'progress');
        const progressSnap = await getDoc(progressRef);

        const XP_PER_ASSIGNMENT = 100;

        if (!progressSnap.exists()) {
            // Create initial progress
            const initialXP = XP_PER_ASSIGNMENT;
            const initialLevel = calculateLevel(initialXP);
            await setDoc(progressRef, {
                ...DEFAULT_PROGRESS,
                xp: initialXP,
                level: initialLevel,
                completedAssignments: [assignmentId],
                totalCompleted: 1,
            });
            return { xp: initialXP, level: initialLevel, leveledUp: true };
        }

        const data = progressSnap.data() as UserProgress;

        // Check if already completed
        if (data.completedAssignments.includes(assignmentId)) {
            return { xp: data.xp, level: data.level, leveledUp: false };
        }

        // Add XP and mark completed
        const newXP = data.xp + XP_PER_ASSIGNMENT;
        const oldLevel = data.level;
        const newLevel = calculateLevel(newXP);
        const leveledUp = newLevel > oldLevel;

        await updateDoc(progressRef, {
            xp: newXP,
            level: newLevel,
            completedAssignments: arrayUnion(assignmentId),
            totalCompleted: increment(1),
        });

        return { xp: newXP, level: newLevel, leveledUp };
    } catch (error) {
        console.error('Error completing assignment:', error);
        return { xp: 0, level: 1, leveledUp: false };
    }
}

// Check if assignment is completed
export async function isAssignmentCompleted(uid: string, assignmentId: string): Promise<boolean> {
    try {
        const progress = await getUserProgress(uid);
        return progress.completedAssignments.includes(assignmentId);
    } catch (error) {
        console.error('Error checking assignment completion:', error);
        return false;
    }
}
