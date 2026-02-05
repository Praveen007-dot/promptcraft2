'use client';

import { HTMLAttributes, forwardRef } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'glass' | 'bordered';
    glow?: boolean;
    interactive?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
    ({
        children,
        variant = 'default',
        glow = false,
        interactive = false,
        className = '',
        ...props
    }, ref) => {
        const baseStyles = `
      relative rounded-xl overflow-hidden
      transition-all duration-300 ease-out
    `;

        const variants = {
            default: `
        bg-[#12121a]/90 backdrop-blur-sm
        border border-[#2a2a40]
      `,
            glass: `
        bg-[#12121a]/50 backdrop-blur-md
        border border-[#ffffff]/10
      `,
            bordered: `
        bg-[#0a0a0f]
        border-2 border-[#00ff88]/20
      `,
        };

        const interactiveStyles = interactive ? `
      cursor-pointer
      hover:border-[#00ff88]/50
      hover:transform hover:translate-y-[-2px]
      active:translate-y-[0px]
    ` : '';

        const glowStyles = glow ? `
      shadow-[0_0_40px_rgba(0,255,136,0.1)]
      hover:shadow-[0_0_60px_rgba(0,255,136,0.2)]
    ` : '';

        return (
            <div
                ref={ref}
                className={`${baseStyles} ${variants[variant]} ${interactiveStyles} ${glowStyles} ${className}`}
                {...props}
            >
                {/* Gradient border effect */}
                {glow && (
                    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#00ff88]/20 via-transparent to-[#00ff88]/10 opacity-0 hover:opacity-100 transition-opacity duration-300" />
                )}

                {children}
            </div>
        );
    }
);

Card.displayName = 'Card';

// Card sub-components
export function CardHeader({ children, className = '' }: { children: React.ReactNode; className?: string }) {
    return (
        <div className={`px-6 py-4 border-b border-[#2a2a40] ${className}`}>
            {children}
        </div>
    );
}

export function CardContent({ children, className = '' }: { children: React.ReactNode; className?: string }) {
    return (
        <div className={`px-6 py-4 ${className}`}>
            {children}
        </div>
    );
}

export function CardFooter({ children, className = '' }: { children: React.ReactNode; className?: string }) {
    return (
        <div className={`px-6 py-4 border-t border-[#2a2a40] ${className}`}>
            {children}
        </div>
    );
}

export default Card;
