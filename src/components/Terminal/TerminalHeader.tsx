import React from 'react';
import { X } from 'lucide-react';
import { USER_CONFIG } from '@/config/userConfig';

interface TerminalHeaderProps {
  currentPath?: string;
}

export const TerminalHeader: React.FC<TerminalHeaderProps> = ({ currentPath = '~' }) => {
  const handleClose = () => {
    if (window.confirm('Do you want to exit the portfolio?')) {
      window.location.href = 'about:blank';
    }
  };

  return (
    <div className="bg-mantle/80 backdrop-blur-md px-4 py-2 flex items-center border-b border-surface0/50 shrink-0">
      <div className="flex-1 text-center text-overlay1 text-sm font-bold tracking-wide select-none">
        {USER_CONFIG.username}@{USER_CONFIG.hostname}: {currentPath}
      </div>
      <button
        type="button"
        onClick={handleClose}
        className="text-overlay1 hover:text-red transition-colors cursor-pointer p-1 rounded hover:bg-surface0/50"
        title="Exit"
        aria-label="Exit terminal"
      >
        <X size={14} />
      </button>
    </div>
  );
};
