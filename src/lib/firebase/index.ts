export { app, auth, db, isFirebaseConfigured } from './config';
export {
    signUpWithEmail,
    signInWithEmail,
    signInWithGoogle,
    signOut,
    onAuthChange,
    getCurrentUser,
} from './auth';
export type { AuthResult } from './auth';
export {
    createUserDocument,
    getUserData,
    updateUserData,
    getProgress,
    updateProgress,
    updateStreak,
    getModules,
    getModule,
    getModulesByLevel,
    getPatterns,
    getPattern,
    getAssignments,
    getAssignment,
    getAssignmentsByLevel,
    createSubmission,
    getSubmission,
    getUserSubmissions,
    seedModules,
    seedPatterns,
    seedAssignments,
} from './db';
export type {
    UserData,
    ProgressData,
    ModuleData,
    ModuleContent,
    PatternData,
    AssignmentData,
    SubmissionData,
} from './db';
