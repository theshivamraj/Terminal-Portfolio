/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback } from 'react';
import { TerminalHeader } from './components/Terminal/TerminalHeader';
import { TerminalHistory } from './components/Terminal/TerminalHistory';
import { TerminalPrompt } from './components/Terminal/TerminalPrompt';
import { HomeOutput } from './components/Terminal/outputs/HomeOutput';
import { COMMANDS } from '@/src/config/commands';
import { useTerminal } from './hooks/useTerminal';
import { CommandContext } from '@/src/types/terminal';

export default function App() {
  const handleExecute = useCallback((commandName: string, args: string[], context: CommandContext) => {
    const cmd = COMMANDS[commandName.toLowerCase()];

    if (cmd) {
      return cmd.execute(args, context);
    }

    return (
      <div className="pl-6 text-red">
        Command not found: <span className="font-bold">{commandName}</span>. 
        Type <span className="text-blue">'help'</span> for available commands.
      </div>
    );
  }, []);

  const {
    history,
    inputValue,
    setInputValue,
    handleKeyDown,
    scrollRef,
    inputRef,
    currentPath,
  } = useTerminal({
    onExecute: handleExecute,
    initialHistory: [{ type: 'component', content: <HomeOutput />, command: '', path: '~' }]
  });

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <div className="h-screen w-full flex flex-col p-0 sm:p-8 overflow-hidden" onClick={focusInput}>
      <div className="flex-1 w-full bg-base/60 backdrop-blur-xl rounded-none sm:rounded-xl border border-surface0/50 flex flex-col shadow-2xl overflow-hidden">
        <TerminalHeader />

        {/* Terminal Body */}
        <div 
          ref={scrollRef}
          className="flex-1 p-4 sm:p-8 overflow-y-auto scroll-smooth"
        >
          <TerminalHistory history={history} />

          <TerminalPrompt 
            inputRef={inputRef}
            inputValue={inputValue}
            setInputValue={setInputValue}
            onKeyDown={handleKeyDown}
            currentPath={currentPath}
          />
        </div>
      </div>
    </div>
  );
}
