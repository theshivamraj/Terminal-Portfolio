import React from 'react';
import { Command } from '@/src/types/terminal';

interface HelpOutputProps {
  commands: Record<string, Command>;
}

export const HelpOutput: React.FC<HelpOutputProps> = ({ commands }) => (
  <div className="pl-6 text-base space-y-1">
    {(Object.values(commands) as Command[]).map((cmd) => (
      <div key={cmd.name} className="flex gap-4">
        <span className="text-yellow w-20 shrink-0">{cmd.name}</span>
        <span className="text-text">{cmd.description}</span>
      </div>
    ))}
  </div>
);
