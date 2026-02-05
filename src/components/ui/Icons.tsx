'use client';

// Custom geometric icons - NO icon libraries, NO emojis
// All icons are inline SVG with consistent styling

interface IconProps {
    size?: number;
    color?: string;
    className?: string;
}

const defaultProps: IconProps = {
    size: 24,
    color: 'currentColor',
    className: '',
};

// Navigation & UI Icons
export function IconHome({ size = 24, color = 'currentColor', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path
                d="M3 12L12 3L21 12"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M5 10V19C5 19.5523 5.44772 20 6 20H18C18.5523 20 19 19.5523 19 19V10"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
            />
            <path
                d="M9 20V14H15V20"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function IconMenu({ size = 24, color = 'currentColor', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <line x1="4" y1="6" x2="20" y2="6" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <line x1="4" y1="12" x2="20" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <line x1="4" y1="18" x2="20" y2="18" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}

export function IconClose({ size = 24, color = 'currentColor', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <line x1="6" y1="6" x2="18" y2="18" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <line x1="18" y1="6" x2="6" y2="18" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}

// Learning & Progress Icons
export function IconBook({ size = 24, color = 'currentColor', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path
                d="M4 4H8C10 4 12 5 12 7V20C12 18 10 17 8 17H4V4Z"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M20 4H16C14 4 12 5 12 7V20C12 18 14 17 16 17H20V4Z"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function IconModule({ size = 24, color = 'currentColor', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <rect x="3" y="3" width="7" height="7" rx="1" stroke={color} strokeWidth="2" />
            <rect x="14" y="3" width="7" height="7" rx="1" stroke={color} strokeWidth="2" />
            <rect x="3" y="14" width="7" height="7" rx="1" stroke={color} strokeWidth="2" />
            <rect x="14" y="14" width="7" height="7" rx="1" stroke={color} strokeWidth="2" />
        </svg>
    );
}

export function IconProgress({ size = 24, color = 'currentColor', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2" opacity="0.3" />
            <path
                d="M12 3C16.9706 3 21 7.02944 21 12"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
            />
            <circle cx="12" cy="12" r="3" fill={color} />
        </svg>
    );
}

// Action Icons
export function IconPlay({ size = 24, color = 'currentColor', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <polygon
                points="6,4 20,12 6,20"
                fill={color}
            />
        </svg>
    );
}

export function IconCheck({ size = 24, color = 'currentColor', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <polyline
                points="4,12 9,17 20,6"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
        </svg>
    );
}

export function IconLock({ size = 24, color = 'currentColor', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <rect x="5" y="11" width="14" height="10" rx="2" stroke={color} strokeWidth="2" />
            <path
                d="M8 11V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V11"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
            />
            <circle cx="12" cy="16" r="1.5" fill={color} />
        </svg>
    );
}

export function IconUnlock({ size = 24, color = 'currentColor', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <rect x="5" y="11" width="14" height="10" rx="2" stroke={color} strokeWidth="2" />
            <path
                d="M8 11V7C8 4.79086 9.79086 3 12 3C13.5 3 14.8 3.8 15.5 5"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
            />
            <circle cx="12" cy="16" r="1.5" fill={color} />
        </svg>
    );
}

// Tool Icons
export function IconCode({ size = 24, color = 'currentColor', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <polyline
                points="8,6 3,12 8,18"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <polyline
                points="16,6 21,12 16,18"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function IconDebug({ size = 24, color = 'currentColor', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <circle cx="12" cy="12" r="4" stroke={color} strokeWidth="2" />
            <path d="M12 2V6" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <path d="M12 18V22" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <path d="M2 12H6" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <path d="M18 12H22" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <path d="M4.93 4.93L7.76 7.76" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <path d="M16.24 16.24L19.07 19.07" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <path d="M4.93 19.07L7.76 16.24" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <path d="M16.24 7.76L19.07 4.93" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}

export function IconVault({ size = 24, color = 'currentColor', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <rect x="3" y="4" width="18" height="16" rx="2" stroke={color} strokeWidth="2" />
            <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="2" />
            <line x1="12" y1="9" x2="12" y2="6" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}

// User Icons
export function IconUser({ size = 24, color = 'currentColor', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <circle cx="12" cy="8" r="4" stroke={color} strokeWidth="2" />
            <path
                d="M4 20C4 16.6863 7.58172 14 12 14C16.4183 14 20 16.6863 20 20"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    );
}

export function IconSettings({ size = 24, color = 'currentColor', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="2" />
            <path
                d="M12 2V4M12 20V22M2 12H4M20 12H22M4.93 4.93L6.34 6.34M17.66 17.66L19.07 19.07M4.93 19.07L6.34 17.66M17.66 6.34L19.07 4.93"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    );
}

export function IconLogout({ size = 24, color = 'currentColor', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path
                d="M15 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H15"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
            />
            <path d="M10 12H3M3 12L6 9M3 12L6 15" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

// Status Icons
export function IconSuccess({ size = 24, color = '#00ff88', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2" />
            <polyline
                points="8,12 11,15 16,9"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function IconWarning({ size = 24, color = '#ffaa00', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path
                d="M12 3L22 20H2L12 3Z"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <line x1="12" y1="10" x2="12" y2="14" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <circle cx="12" cy="17" r="1" fill={color} />
        </svg>
    );
}

export function IconError({ size = 24, color = '#ff4444', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2" />
            <line x1="8" y1="8" x2="16" y2="16" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <line x1="16" y1="8" x2="8" y2="16" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}

// Arrow Icons
export function IconArrowRight({ size = 24, color = 'currentColor', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <line x1="4" y1="12" x2="20" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <polyline points="14,6 20,12 14,18" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function IconArrowLeft({ size = 24, color = 'currentColor', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <line x1="20" y1="12" x2="4" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <polyline points="10,6 4,12 10,18" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function IconChevronDown({ size = 24, color = 'currentColor', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <polyline points="6,9 12,15 18,9" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

// Streak/Fire Icon
export function IconStreak({ size = 24, color = '#ff6b00', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <path
                d="M12 2C12 2 8 7 8 11C8 13.5 9.5 16 12 16C14.5 16 16 13.5 16 11C16 7 12 2 12 2Z"
                fill={color}
                opacity="0.3"
            />
            <path
                d="M12 22C17 22 20 17.5 20 13C20 8 15 4 12 2C12 2 14 7 14 11C14 14 12.5 16 12 16C11.5 16 10 14 10 11C10 7 12 2 12 2C9 4 4 8 4 13C4 17.5 7 22 12 22Z"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

// Copy Icon
export function IconCopy({ size = 24, color = 'currentColor', className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
            <rect x="9" y="9" width="11" height="11" rx="2" stroke={color} strokeWidth="2" />
            <path
                d="M5 15H4C3.44772 15 3 14.5523 3 14V5C3 4.44772 3.44772 4 4 4H13C13.5523 4 14 4.44772 14 5V6"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    );
}

// Google Icon for auth
export function IconGoogle({ size = 24, className = '' }: IconProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
            <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
            />
            <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
            />
            <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
            />
            <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
            />
        </svg>
    );
}

export default {
    IconHome,
    IconMenu,
    IconClose,
    IconBook,
    IconModule,
    IconProgress,
    IconPlay,
    IconCheck,
    IconLock,
    IconUnlock,
    IconCode,
    IconDebug,
    IconVault,
    IconUser,
    IconSettings,
    IconLogout,
    IconSuccess,
    IconWarning,
    IconError,
    IconArrowRight,
    IconArrowLeft,
    IconChevronDown,
    IconStreak,
    IconCopy,
    IconGoogle,
};
