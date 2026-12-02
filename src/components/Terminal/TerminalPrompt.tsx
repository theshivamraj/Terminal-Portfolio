import React from 'react';
import { USER_CONFIG } from '@/config/userConfig';

interface TerminalPromptProps {
  inputRef: React.RefObject<HTMLInputElement | null>;
  inputValue: string;
  setInputValue: (value: string) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  currentPath: string;
}

export const TerminalPrompt: React.FC<TerminalPromptProps> = ({
  inputRef,
  inputValue,
  setInputValue,
  onKeyDown,
  currentPath,
}) => {
  return (
    <div className="flex items-center mt-6 group">
      <span className="text-green font-bold shrink-0">
        {USER_CONFIG.username}@{USER_CONFIG.hostname}
      </span>
      <span className="text-text shrink-0">:</span>
      <span className="text-blue font-bold shrink-0">{currentPath}</span>
      <span className="text-text shrink-0 ml-1">$</span>
      <div className="relative flex-1 ml-2">
        <input
          ref={inputRef}
          type="text"
          autoFocus
          aria-label="Terminal command input"
          className={`w-full bg-transparent border-none outline-none text-text p-0 focus:ring-0 font-mono ${
            inputValue === '' ? 'caret-transparent' : ''
          }`}
          value={inputValue}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}
          onKeyDown={onKeyDown}
          spellCheck={false}
          autoComplete="off"
        />
        {inputValue === '' && (
          <div className="absolute left-0 top-0 w-2.5 h-5 bg-text cursor-blink pointer-events-none" />
        )}
      </div>
    </div>
  );
};
