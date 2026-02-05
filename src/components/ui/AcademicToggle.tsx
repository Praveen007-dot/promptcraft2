'use client';

import { useSettingsStore } from '@/lib/store';
import { IconBook } from './Icons';

interface AcademicToggleProps {
    className?: string;
}

export function AcademicToggle({ className = '' }: AcademicToggleProps) {
    const { academicMode, toggleAcademicMode } = useSettingsStore();

    return (
        <button
            onClick={toggleAcademicMode}
            className={`
        flex items-center gap-2 px-3 py-2 rounded-lg
        transition-all duration-200
        ${academicMode
                    ? 'bg-[#00ff88]/20 text-[#00ff88] border border-[#00ff88]/30'
                    : 'bg-[#1a1a2e] text-[#606070] border border-[#2a2a40] hover:border-[#3a3a50]'
                }
        ${className}
      `}
            title={academicMode ? 'Academic mode enabled' : 'Enable academic mode'}
        >
            <IconBook size={18} color={academicMode ? '#00ff88' : '#606070'} />
            <span className="text-sm font-medium">Academic</span>

            {/* Toggle indicator */}
            <div
                className={`
          w-8 h-4 rounded-full relative transition-colors duration-200
          ${academicMode ? 'bg-[#00ff88]' : 'bg-[#2a2a40]'}
        `}
            >
                <div
                    className={`
            absolute top-0.5 w-3 h-3 rounded-full bg-white shadow
            transition-transform duration-200
            ${academicMode ? 'translate-x-4' : 'translate-x-0.5'}
          `}
                />
            </div>
        </button>
    );
}

export default AcademicToggle;
