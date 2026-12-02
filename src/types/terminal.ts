import React from 'react';

export type CommandResult = {
  id: string;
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

export type UserLink = {
  name: string;
  icon: React.ReactNode;
  label: string;
  url: string;
  color: string;
};

export type SocialLink = {
  name: string;
  icon: React.ReactNode;
  url: string;
  color: string;
};

export interface UserConfig {
  username: string;
  hostname: string;
  name: string;
  fullName: string;
  asciiName: string;
  welcomeMessage: string;
  about: {
    paragraphs: string[];
  };
  skills: Skill[];
  projects: Project[];
  links: UserLink[];
  socials: SocialLink[];
  nowListening: {
    track: string;
    artist: string;
    audioSrc: string;
  };
}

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
