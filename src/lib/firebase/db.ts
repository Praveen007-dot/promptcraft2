import {
    doc,
    setDoc,
    getDoc,
    updateDoc,
    collection,
    getDocs,
    query,
    where,
    orderBy,
    limit,
    Timestamp,
    serverTimestamp,
    writeBatch,
} from 'firebase/firestore';
import { db } from './config';

// ============================================
// TYPE DEFINITIONS
// ============================================

export interface UserData {
    name: string;
    email: string;
    createdAt: Date | Timestamp;
}

export interface ProgressData {
    currentLevel: number;
    weakAreas: string[];
    streak: number;
    completedAssignments: string[];
    lastActiveAt?: Date | Timestamp;
}

export interface ModuleData {
    id?: string;
    title: string;
    level: number;
    order: number;
    content: ModuleContent[];
}

export interface ModuleContent {
    type: 'text' | 'example' | 'exercise';
    title: string;
    body: string;
    badExample?: string;
    goodExample?: string;
}

export interface PatternData {
    id?: string;
    name: string;
    whenToUse: string;
    template: string;
    example: string;
    mistakes: string[];
}

export interface AssignmentData {
    id?: string;
    title: string;
    scenario: string;
    constraints: string[];
    requiredOutput: string;
    level: number;
}

export interface SubmissionData {
    uid: string;
    assignmentId: string;
    prompt: string;
    score: number;
    feedback: string[];
    attempts: number;
    submittedAt: Date | Timestamp;
    passed: boolean;
}

// ============================================
// USER OPERATIONS
// ============================================

export async function createUserDocument(uid: string, userData: UserData): Promise<void> {
    if (!db) throw new Error('Firestore not initialized');

    const userRef = doc(db, 'users', uid);
    const existing = await getDoc(userRef);

    if (!existing.exists()) {
        await setDoc(userRef, {
            ...userData,
            createdAt: serverTimestamp(),
        });

        // Initialize progress document
        await setDoc(doc(db, 'progress', uid), {
            currentLevel: 1,
            weakAreas: [],
            streak: 0,
            completedAssignments: [],
            lastActiveAt: serverTimestamp(),
        });
    }
}

export async function getUserData(uid: string): Promise<UserData | null> {
    if (!db) return null;

    const userRef = doc(db, 'users', uid);
    const snapshot = await getDoc(userRef);

    return snapshot.exists() ? (snapshot.data() as UserData) : null;
}

export async function updateUserData(uid: string, data: Partial<UserData>): Promise<void> {
    if (!db) throw new Error('Firestore not initialized');

    const userRef = doc(db, 'users', uid);
    await updateDoc(userRef, data);
}

// ============================================
// PROGRESS OPERATIONS
// ============================================

export async function getProgress(uid: string): Promise<ProgressData | null> {
    if (!db) return null;

    const progressRef = doc(db, 'progress', uid);
    const snapshot = await getDoc(progressRef);

    return snapshot.exists() ? (snapshot.data() as ProgressData) : null;
}

export async function updateProgress(uid: string, data: Partial<ProgressData>): Promise<void> {
    if (!db) throw new Error('Firestore not initialized');

    const progressRef = doc(db, 'progress', uid);
    await updateDoc(progressRef, {
        ...data,
        lastActiveAt: serverTimestamp(),
    });
}

export async function updateStreak(uid: string): Promise<number> {
    if (!db) throw new Error('Firestore not initialized');

    const progress = await getProgress(uid);
    if (!progress) return 0;

    const lastActive = progress.lastActiveAt;
    const now = new Date();
    let newStreak = progress.streak;

    if (lastActive) {
        const lastDate = lastActive instanceof Timestamp ? lastActive.toDate() : lastActive;
        const daysDiff = Math.floor((now.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));

        if (daysDiff === 0) {
            // Same day, no change
        } else if (daysDiff === 1) {
            // Consecutive day, increment streak
            newStreak += 1;
        } else {
            // Streak broken
            newStreak = 1;
        }
    } else {
        newStreak = 1;
    }

    await updateProgress(uid, { streak: newStreak });
    return newStreak;
}

// ============================================
// MODULE OPERATIONS
// ============================================

export async function getModules(): Promise<ModuleData[]> {
    if (!db) return [];

    const modulesRef = collection(db, 'modules');
    const q = query(modulesRef, orderBy('order', 'asc'));
    const snapshot = await getDocs(q);

    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ModuleData));
}

export async function getModule(moduleId: string): Promise<ModuleData | null> {
    if (!db) return null;

    const moduleRef = doc(db, 'modules', moduleId);
    const snapshot = await getDoc(moduleRef);

    return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } as ModuleData : null;
}

export async function getModulesByLevel(level: number): Promise<ModuleData[]> {
    if (!db) return [];

    const modulesRef = collection(db, 'modules');
    const q = query(modulesRef, where('level', '==', level), orderBy('order', 'asc'));
    const snapshot = await getDocs(q);

    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ModuleData));
}

// ============================================
// PATTERN OPERATIONS
// ============================================

export async function getPatterns(): Promise<PatternData[]> {
    if (!db) return [];

    const patternsRef = collection(db, 'patterns');
    const snapshot = await getDocs(patternsRef);

    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PatternData));
}

export async function getPattern(patternId: string): Promise<PatternData | null> {
    if (!db) return null;

    const patternRef = doc(db, 'patterns', patternId);
    const snapshot = await getDoc(patternRef);

    return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } as PatternData : null;
}

// ============================================
// ASSIGNMENT OPERATIONS
// ============================================

export async function getAssignments(): Promise<AssignmentData[]> {
    if (!db) return [];

    const assignmentsRef = collection(db, 'assignments');
    const q = query(assignmentsRef, orderBy('level', 'asc'));
    const snapshot = await getDocs(q);

    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as AssignmentData));
}

export async function getAssignment(assignmentId: string): Promise<AssignmentData | null> {
    if (!db) return null;

    const assignmentRef = doc(db, 'assignments', assignmentId);
    const snapshot = await getDoc(assignmentRef);

    return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } as AssignmentData : null;
}

export async function getAssignmentsByLevel(level: number): Promise<AssignmentData[]> {
    if (!db) return [];

    const assignmentsRef = collection(db, 'assignments');
    const q = query(assignmentsRef, where('level', '<=', level), orderBy('level', 'asc'));
    const snapshot = await getDocs(q);

    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as AssignmentData));
}

// ============================================
// SUBMISSION OPERATIONS
// ============================================

export async function createSubmission(
    uid: string,
    assignmentId: string,
    prompt: string,
    score: number,
    feedback: string[],
    passed: boolean
): Promise<void> {
    if (!db) throw new Error('Firestore not initialized');

    const submissionId = `${uid}_${assignmentId}`;
    const submissionRef = doc(db, 'submissions', submissionId);
    const existing = await getDoc(submissionRef);

    const attempts = existing.exists() ? (existing.data().attempts || 0) + 1 : 1;

    await setDoc(submissionRef, {
        uid,
        assignmentId,
        prompt,
        score,
        feedback,
        attempts,
        passed,
        submittedAt: serverTimestamp(),
    });

    // Update completed assignments if passed
    if (passed) {
        const progress = await getProgress(uid);
        if (progress && !progress.completedAssignments.includes(assignmentId)) {
            await updateProgress(uid, {
                completedAssignments: [...progress.completedAssignments, assignmentId],
            });
        }
    }
}

export async function getSubmission(uid: string, assignmentId: string): Promise<SubmissionData | null> {
    if (!db) return null;

    const submissionId = `${uid}_${assignmentId}`;
    const submissionRef = doc(db, 'submissions', submissionId);
    const snapshot = await getDoc(submissionRef);

    return snapshot.exists() ? (snapshot.data() as SubmissionData) : null;
}

export async function getUserSubmissions(uid: string): Promise<SubmissionData[]> {
    if (!db) return [];

    const submissionsRef = collection(db, 'submissions');
    const q = query(submissionsRef, where('uid', '==', uid), orderBy('submittedAt', 'desc'), limit(20));
    const snapshot = await getDocs(q);

    return snapshot.docs.map(doc => doc.data() as SubmissionData);
}

// ============================================
// BATCH OPERATIONS
// ============================================

export async function seedModules(modules: Omit<ModuleData, 'id'>[]): Promise<void> {
    if (!db) throw new Error('Firestore not initialized');

    const batch = writeBatch(db);

    modules.forEach((module, index) => {
        const moduleRef = doc(collection(db!, 'modules'));
        batch.set(moduleRef, { ...module, order: index + 1 });
    });

    await batch.commit();
}

export async function seedPatterns(patterns: Omit<PatternData, 'id'>[]): Promise<void> {
    if (!db) throw new Error('Firestore not initialized');

    const batch = writeBatch(db);

    patterns.forEach(pattern => {
        const patternRef = doc(collection(db!, 'patterns'));
        batch.set(patternRef, pattern);
    });

    await batch.commit();
}

export async function seedAssignments(assignments: Omit<AssignmentData, 'id'>[]): Promise<void> {
    if (!db) throw new Error('Firestore not initialized');

    const batch = writeBatch(db);

    assignments.forEach(assignment => {
        const assignmentRef = doc(collection(db!, 'assignments'));
        batch.set(assignmentRef, assignment);
    });

    await batch.commit();
}
