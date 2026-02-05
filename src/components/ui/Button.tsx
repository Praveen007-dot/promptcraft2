'use client';

import { ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({
        children,
        variant = 'primary',
        size = 'md',
        loading = false,
        disabled,
        className = '',
        ...props
    }, ref) => {
        const baseStyles = `
      relative inline-flex items-center justify-center font-medium
      transition-all duration-200 ease-out
      focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0a0a0f]
      disabled:opacity-50 disabled:cursor-not-allowed
      overflow-hidden group
    `;

        const variants = {
            primary: `
        bg-gradient-to-r from-[#00ff88] to-[#00cc6a]
        text-[#0a0a0f] font-semibold
        hover:shadow-[0_0_30px_rgba(0,255,136,0.4)]
        focus:ring-[#00ff88]
        active:scale-[0.98]
      `,
            secondary: `
        bg-[#1a1a2e] border border-[#00ff88]/30
        text-[#00ff88]
        hover:bg-[#252540] hover:border-[#00ff88]/50
        focus:ring-[#00ff88]
        active:scale-[0.98]
      `,
            ghost: `
        bg-transparent
        text-[#a0a0b0]
        hover:text-[#00ff88] hover:bg-[#1a1a2e]
        focus:ring-[#00ff88]
      `,
            danger: `
        bg-gradient-to-r from-[#ff4444] to-[#cc3333]
        text-white font-semibold
        hover:shadow-[0_0_30px_rgba(255,68,68,0.4)]
        focus:ring-[#ff4444]
        active:scale-[0.98]
      `,
        };

        const sizes = {
            sm: 'px-3 py-1.5 text-sm rounded-md',
            md: 'px-5 py-2.5 text-base rounded-lg',
            lg: 'px-8 py-3.5 text-lg rounded-xl',
        };

        return (
            <button
                ref={ref}
                disabled={disabled || loading}
                className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
                {...props}
            >
                {/* Glow effect on hover */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />

                {/* Loading spinner */}
                {loading && (
                    <span className="mr-2">
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                            <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                            />
                            <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                        </svg>
                    </span>
                )}

                <span className="relative z-10">{children}</span>
            </button>
        );
    }
);

Button.displayName = 'Button';

export default Button;
