import React from 'react';

export type CommandResult = {
  type: 'text' | 'component';
  content: React.ReactNode;
  command: string;
  path?: string;
};

export type Skill = {
  name: string;
  color: string;
};

export type Project = {
  name: string;
  icon: React.ReactNode;
  perm: string;
  description: string;
  details?: string;
  coverImage?: string;
  liveLink?: string;
  githubLink?: string;
  techUsed?: string[];
};

export interface CommandContext {
  clearHistory: () => void;
  setInputValue: (val: string) => void;
  currentPath: string;
  setCurrentPath: (path: string) => void;
}

export interface Command {
  name: string;
  description: string;
  execute: (args: string[], context: CommandContext) => React.ReactNode | void;
}
