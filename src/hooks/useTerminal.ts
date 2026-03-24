import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CommandResult, CommandContext } from '@/src/types/terminal';

interface UseTerminalProps {
  onExecute: (command: string, args: string[], context: CommandContext) => React.ReactNode | void;
  initialHistory?: CommandResult[];
}

export const useTerminal = ({ onExecute, initialHistory = [] }: UseTerminalProps) => {
  const [history, setHistory] = useState<CommandResult[]>(initialHistory);
  const [inputValue, setInputValue] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [currentPath, setCurrentPath] = useState('~');
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [history, scrollToBottom]);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const executeCommand = useCallback((input: string) => {
    const trimmedInput = input.trim();
    if (!trimmedInput) return;

    setCommandHistory(prev => [input, ...prev]);
    setHistoryIndex(-1);

    // Basic parser: split by space, but handle quotes later if needed
    const parts = trimmedInput.split(/\s+/);
    const commandName = parts[0].toLowerCase();
    const args = parts.slice(1);

    const context: CommandContext = {
      clearHistory,
      setInputValue,
      currentPath,
      setCurrentPath,
    };

    const result = onExecute(commandName, args, context);
    
    if (result !== undefined) {
      setHistory(prev => [...prev, { type: 'component', content: result, command: input, path: currentPath }]);
    }
    
    setInputValue('');
  }, [onExecute, clearHistory, currentPath]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      executeCommand(inputValue);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        const nextIndex = historyIndex + 1;
        setHistoryIndex(nextIndex);
        setInputValue(commandHistory[nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInputValue(commandHistory[nextIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputValue('');
      }
    }
  };

  return {
    history,
    inputValue,
    setInputValue,
    handleKeyDown,
    scrollRef,
    inputRef,
    clearHistory,
    executeCommand,
    currentPath,
    setCurrentPath
  };
};
