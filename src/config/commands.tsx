import React from 'react';
import { Command, CommandContext } from '@/src/types/terminal';
import { AboutOutput } from '@/src/components/Terminal/outputs/AboutOutput';
import { SkillsOutput } from '@/src/components/Terminal/outputs/SkillsOutput';
import { ProjectsOutput } from '@/src/components/Terminal/outputs/ProjectsOutput';
import { ProjectDetailsOutput } from '@/src/components/Terminal/outputs/ProjectDetailsOutput';
import { HelpOutput } from '@/src/components/Terminal/outputs/HelpOutput';
import { ContactOutput } from '@/src/components/Terminal/outputs/ContactOutput';
import { USER_CONFIG } from '@/src/config/userConfig';

export const COMMANDS: Record<string, Command> = {
  about: {
    name: 'about',
    description: 'Display information about me',
    execute: () => <AboutOutput />
  },
  skills: {
    name: 'skills',
    description: 'List my technical skills',
    execute: () => <SkillsOutput skills={USER_CONFIG.skills} />
  },
  ls: {
    name: 'ls',
    description: 'List directory contents',
    execute: (args, context) => {
      const target = args[0] || '.';
      
      if (target === './projects' || (context.currentPath === '~/projects' && target === '.')) {
        return <ProjectsOutput projects={USER_CONFIG.projects} />;
      }

      if (context.currentPath === '~' && target === '.') {
        return (
          <div className="pl-6 space-y-2">
            <div className="flex gap-8">
              <span className="text-blue font-bold">projects/</span>
              <span className="text-text">about.txt</span>
              <span className="text-text">contact.txt</span>
            </div>
            <div className="text-overlay2 text-sm italic">Tip: Try 'cd projects' to enter the directory.</div>
          </div>
        );
      }

      if (context.currentPath === '~/projects' && target === '.') {
        return (
          <div className="pl-6 flex flex-wrap gap-6">
            {USER_CONFIG.projects.map(p => (
              <span key={p.name} className="text-text">{p.name}</span>
            ))}
          </div>
        );
      }

      return <div className="pl-6 text-red">ls: cannot access '{target}': No such file or directory</div>;
    }
  },
  cd: {
    name: 'cd',
    description: 'Change directory',
    execute: (args, context) => {
      const target = args[0] || '~';
      
      if (target === '~' || target === '/') {
        context.setCurrentPath('~');
        return;
      }
      
      if (target === 'projects' || target === './projects') {
        context.setCurrentPath('~/projects');
        return;
      }

      if (target === '..') {
        context.setCurrentPath('~');
        return;
      }

      return <div className="pl-6 text-red">cd: {target}: No such directory</div>;
    }
  },
  cat: {
    name: 'cat',
    description: 'Display file content',
    execute: (args, context) => {
      const target = args[0];
      if (!target) return <div className="pl-6 text-red">cat: missing file operand</div>;

      if (target === 'about.txt' && context.currentPath === '~') {
        return (
          <div className="pl-6 text-text max-w-2xl space-y-2">
            {USER_CONFIG.about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        );
      }

      if (target === 'contact.txt' && context.currentPath === '~') {
        return <ContactOutput />;
      }

      // Check projects
      const project = USER_CONFIG.projects.find(p => p.name === target);
      if (project && context.currentPath === '~/projects') {
        return (
          <div className="pl-6 text-text max-w-2xl space-y-4">
            <div className="flex items-center gap-2 text-blue font-bold text-xl">
              {project.icon}
              {project.name}
            </div>
            <p className="text-subtext1 italic">{project.description}</p>
            <div className="h-px bg-surface1 w-full opacity-30"></div>
            <p className="leading-relaxed">{project.details}</p>
          </div>
        );
      }

      return <div className="pl-6 text-red">cat: {target}: No such file</div>;
    }
  },
  open: {
    name: 'open',
    description: 'Open a project to view details',
    execute: (args) => {
      const projectName = args[0];
      if (!projectName) {
        return <div className="pl-6 text-red">open: missing project name</div>;
      }

      const project = USER_CONFIG.projects.find(p => p.name === projectName);
      if (!project) {
        return (
          <div className="pl-6 text-red">
            open: project '{projectName}' not found
            <div className="text-overlay2 text-sm mt-2">Available projects: {USER_CONFIG.projects.map(p => p.name).join(', ')}</div>
          </div>
        );
      }

      return <ProjectDetailsOutput project={project} />;
    }
  },
  contact: {
    name: 'contact',
    description: 'Show contact information',
    execute: () => <ContactOutput />
  },
  help: {
    name: 'help',
    description: 'Display available commands',
    execute: () => <HelpOutput commands={COMMANDS} />
  },
  clear: {
    name: 'clear',
    description: 'Clear the terminal screen',
    execute: (_, context) => {
      context.clearHistory();
    }
  },
  exit: {
    name: 'exit',
    description: 'Exit the portfolio',
    execute: () => {
      if (window.confirm("Do you want to exit the portfolio?")) {
        window.location.href = "about:blank";
      }
    }
  },
  echo: {
    name: 'echo',
    description: 'Print text to the terminal',
    execute: (args) => <div className="pl-6 text-text">{args.join(' ')}</div>
  },
  whoami: {
    name: 'whoami',
    description: 'Display current user',
    execute: () => <div className="pl-6 text-text">{USER_CONFIG.username}</div>
  },
  date: {
    name: 'date',
    description: 'Display current date and time',
    execute: () => <div className="pl-6 text-text">{new Date().toLocaleString()}</div>
  }
};
