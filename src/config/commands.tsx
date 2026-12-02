import { Command } from '@/types/terminal';
import { AboutOutput } from '@/components/Terminal/outputs/AboutOutput';
import { SkillsOutput } from '@/components/Terminal/outputs/SkillsOutput';
import { ProjectsOutput } from '@/components/Terminal/outputs/ProjectsOutput';
import { ProjectDetailsOutput } from '@/components/Terminal/outputs/ProjectDetailsOutput';
import { HelpOutput } from '@/components/Terminal/outputs/HelpOutput';
import { ContactOutput } from '@/components/Terminal/outputs/ContactOutput';
import { USER_CONFIG } from '@/config/userConfig';

const isProjectsDirTarget = (target: string, currentPath: string): boolean => {
  const normalized = target.replace(/\/+$/, '');
  if (normalized === 'projects' || normalized === './projects') {
    return currentPath === '~';
  }
  return normalized === '~/projects' || (currentPath === '~/projects' && normalized === '.');
};

export const COMMANDS: Record<string, Command> = {
  about: {
    name: 'about',
    description: 'Display information about me',
    execute: () => <AboutOutput />,
  },
  skills: {
    name: 'skills',
    description: 'List my technical skills',
    execute: () => <SkillsOutput skills={USER_CONFIG.skills} />,
  },
  ls: {
    name: 'ls',
    description: 'List directory contents',
    execute: (args, context) => {
      const target = args[0] || '.';

      if (isProjectsDirTarget(target, context.currentPath)) {
        return <ProjectsOutput projects={USER_CONFIG.projects} />;
      }

      if (context.currentPath === '~' && (target === '.' || target === '~')) {
        return (
          <div className="pl-6 space-y-2">
            <div className="flex gap-8">
              <span className="text-blue font-bold">projects/</span>
              <span className="text-text">about.txt</span>
              <span className="text-text">contact.txt</span>
            </div>
            <div className="text-overlay2 text-sm italic">
              Tip: Try &apos;cd projects&apos; to enter the directory.
            </div>
          </div>
        );
      }

      return (
        <div className="pl-6 text-red">
          ls: cannot access &apos;{target}&apos;: No such file or directory
        </div>
      );
    },
  },
  cd: {
    name: 'cd',
    description: 'Change directory',
    execute: (args, context) => {
      const target = (args[0] || '~').replace(/\/+$/, '') || '/';

      if (target === '~' || target === '/') {
        context.setCurrentPath('~');
        return;
      }

      if (
        target === '~/projects' ||
        (context.currentPath === '~' && (target === 'projects' || target === './projects'))
      ) {
        context.setCurrentPath('~/projects');
        return;
      }

      if (target === '..') {
        context.setCurrentPath('~');
        return;
      }

      return <div className="pl-6 text-red">cd: {args[0]}: No such directory</div>;
    },
  },
  cat: {
    name: 'cat',
    description: 'Display file content',
    execute: (args, context) => {
      const target = args[0];
      if (!target) {
        return <div className="pl-6 text-red">cat: missing file operand</div>;
      }

      if (target === 'about.txt' && context.currentPath === '~') {
        return <AboutOutput />;
      }

      if (target === 'contact.txt' && context.currentPath === '~') {
        return <ContactOutput />;
      }

      const projectName = target.startsWith('projects/')
        ? target.slice('projects/'.length)
        : target;
      const canAccessProject =
        context.currentPath === '~/projects' ||
        (context.currentPath === '~' && target.startsWith('projects/'));

      if (canAccessProject) {
        const project = USER_CONFIG.projects.find((p) => p.name === projectName);
        if (project) {
          return <ProjectDetailsOutput project={project} />;
        }
      }

      return <div className="pl-6 text-red">cat: {target}: No such file</div>;
    },
  },
  open: {
    name: 'open',
    description: 'Open a project to view details',
    execute: (args) => {
      const projectName = args[0];
      if (!projectName) {
        return <div className="pl-6 text-red">open: missing project name</div>;
      }

      const project = USER_CONFIG.projects.find((p) => p.name === projectName);
      if (!project) {
        return (
          <div className="pl-6 text-red">
            open: project &apos;{projectName}&apos; not found
            <div className="text-overlay2 text-sm mt-2">
              Available projects: {USER_CONFIG.projects.map((p) => p.name).join(', ')}
            </div>
          </div>
        );
      }

      return <ProjectDetailsOutput project={project} />;
    },
  },
  contact: {
    name: 'contact',
    description: 'Show contact information',
    execute: () => <ContactOutput />,
  },
  help: {
    name: 'help',
    description: 'Display available commands',
    execute: () => <HelpOutput commands={COMMANDS} />,
  },
  clear: {
    name: 'clear',
    description: 'Clear the terminal screen',
    execute: (_, context) => {
      context.clearHistory();
    },
  },
  exit: {
    name: 'exit',
    description: 'Exit the portfolio',
    execute: () => {
      if (window.confirm('Do you want to exit the portfolio?')) {
        window.location.href = 'about:blank';
      }
    },
  },
  echo: {
    name: 'echo',
    description: 'Print text to the terminal',
    execute: (args) => <div className="pl-6 text-text">{args.join(' ')}</div>,
  },
  whoami: {
    name: 'whoami',
    description: 'Display current user',
    execute: () => <div className="pl-6 text-text">{USER_CONFIG.username}</div>,
  },
  date: {
    name: 'date',
    description: 'Display current date and time',
    execute: () => <div className="pl-6 text-text">{new Date().toLocaleString()}</div>,
  },
};

const getLongestCommonPrefix = (items: string[]): string => {
  if (items.length === 0) return '';
  let prefix = items[0];
  for (let i = 1; i < items.length; i++) {
    while (!items[i].startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
      if (!prefix) return '';
    }
  }
  return prefix;
};

export const getAutocompleteSuggestion = (
  input: string,
  currentPath: string
): string | null => {
  const trimmedStart = input.trimStart();
  if (!trimmedStart) return null;

  const hasSpace = /\s/.test(trimmedStart);
  if (!hasSpace) {
    const matches = Object.keys(COMMANDS).filter((cmd) =>
      cmd.startsWith(trimmedStart.toLowerCase())
    );
    if (matches.length === 1) return matches[0];
    if (matches.length > 1) {
      const lcp = getLongestCommonPrefix(matches);
      return lcp.length > trimmedStart.length ? lcp : null;
    }
    return null;
  }

  const parts = trimmedStart.split(/\s+/);
  if (parts.length > 2) return null;

  const [rawCommand, argPrefix = ''] = parts;
  const command = rawCommand.toLowerCase();
  const projectNames = USER_CONFIG.projects.map((p) => p.name);

  let candidates: string[] = [];
  if (command === 'open') {
    candidates = projectNames;
  } else if (command === 'cd') {
    candidates = currentPath === '~' ? ['projects', '~'] : ['~', '..'];
  } else if (command === 'ls') {
    candidates = currentPath === '~' ? ['projects', '~/projects'] : ['.'];
  } else if (command === 'cat') {
    if (currentPath === '~') {
      candidates = argPrefix.startsWith('projects/')
        ? projectNames.map((name) => `projects/${name}`)
        : ['about.txt', 'contact.txt', 'projects/'];
    } else {
      candidates = projectNames;
    }
  }

  const matches = candidates.filter((c) =>
    c.toLowerCase().startsWith(argPrefix.toLowerCase())
  );
  if (matches.length === 1) return `${rawCommand} ${matches[0]}`;
  if (matches.length > 1) {
    const lcp = getLongestCommonPrefix(matches);
    return lcp.length > argPrefix.length ? `${rawCommand} ${lcp}` : null;
  }

  return null;
};
