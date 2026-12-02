import { Folder, Terminal as TerminalIcon, Github, Linkedin, Mail, Instagram, FileText } from 'lucide-react';
import { UserConfig } from '@/types/terminal';

export const USER_CONFIG: UserConfig = {
  username: 'shivam',
  hostname: 'archrx5500m',

  name: 'SHIVAM',
  fullName: 'Shivam Raj',
  asciiName: `
███████╗██╗  ██╗██╗██╗   ██╗ █████╗ ███╗   ███╗
██╔════╝██║  ██║██║██║   ██║██╔══██╗████╗ ████║
███████╗███████║██║██║   ██║███████║██╔████╔██║
╚════██║██╔══██║██║╚██╗ ██╔╝██╔══██║██║╚██╔╝██║
███████║██║  ██║██║ ╚████╔╝ ██║  ██║██║ ╚═╝ ██║
╚══════╝╚═╝  ╚═╝╚═╝  ╚═══╝  ╚═╝  ╚═╝╚═╝     ╚═╝
`,

  welcomeMessage: 'Welcome to my portfolio! — Type help for a list of supported commands.',

  about: {
    paragraphs: [
      "Hello! I'm a passionate full-stack developer who loves building clean, efficient, and user-centric web applications.",
      "I specialize in modern JavaScript frameworks and scalable backend architectures. When I'm not coding, I'm likely exploring new tech.",
    ],
  },

  skills: [
    { name: 'React', color: 'text-blue' },
    { name: 'Node.js', color: 'text-green' },
    { name: 'Python', color: 'text-yellow' },
    { name: 'TypeScript', color: 'text-mauve' },
    { name: 'MongoDB', color: 'text-peach' },
    { name: 'PostgreSQL', color: 'text-teal' },
  ],

  projects: [
    {
      name: 'pathfinder-visualizer',
      icon: <Folder className="text-sapphire w-4 h-4 mr-2 shrink-0" />,
      perm: '-rwxr-xr-x',
      description: 'Interactive visualizer for BFS, DFS, Dijkstra & A* with real-time animations built using React + TypeScript.',
      details:
        "A web application that visualizes pathfinding algorithms like Dijkstra's, A*, BFS, and DFS. Features include real-time animations, custom grid sizes, and obstacle placement. Built with React and TypeScript.",
      coverImage: 'https://via.placeholder.com/800x400?text=Pathfinder+Visualizer',
      liveLink: 'https://pathfinder-visualizer.example.com',
      githubLink: 'https://github.com/Shivamraj2006/pathfinder-visualizer',
      techUsed: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    },
    {
      name: 'classroom-connect',
      icon: <Folder className="text-mauve w-4 h-4 mr-2 shrink-0" />,
      perm: '-rwxr-xr-x',
      description: 'Role-based event & room booking system using Flutter, Node.js, Express & MongoDB with real-time availability.',
      details:
        'A comprehensive platform for managing classroom bookings and events. Includes role-based access control (Admin/Student), real-time notifications, and a mobile app built with Flutter. Backend powered by Node.js and MongoDB.',
      coverImage: 'https://via.placeholder.com/800x400?text=Classroom+Connect',
      liveLink: 'https://classroom-connect.example.com',
      githubLink: 'https://github.com/Shivamraj2006/classroom-connect',
      techUsed: ['Flutter', 'Node.js', 'Express', 'MongoDB', 'Firebase'],
    },
    {
      name: 'git-clone',
      icon: <TerminalIcon className="text-green w-4 h-4 mr-2 shrink-0" />,
      perm: '-rwxr--r--',
      description: 'Lightweight Git-like VCS built in C++ supporting commit, branch, diff, merge using SHA-1 & zlib compression.',
      details:
        'A miniature version of Git implemented in C++. Supports core version control features like init, add, commit, branch, and merge. Uses SHA-1 for hashing and zlib for data compression.',
      coverImage: 'https://via.placeholder.com/800x400?text=Git+Clone',
      liveLink: 'https://github.com/Shivamraj2006/git-clone',
      githubLink: 'https://github.com/Shivamraj2006/git-clone',
      techUsed: ['C++', 'SHA-1', 'Zlib', 'Git Internals'],
    },
  ],

  links: [
    {
      name: 'Resume',
      icon: <FileText className="w-4 h-4" />,
      label: 'Download my resume...',
      url: 'https://drive.google.com/file/d/1WqNJkEGjV6NHr7-TVZG6J8PYpCXf2krb/view?usp=sharing',
      color: 'text-text',
    },
    {
      name: 'GitHub',
      icon: <Github className="w-4 h-4" />,
      label: 'github/shivamraj2006',
      url: 'https://github.com/theshivamraj',
      color: 'text-text',
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin className="w-4 h-4" />,
      label: 'linkedin/email.shivamraj',
      url: 'https://www.linkedin.com/in/emailshivamraj/',
      color: 'text-text',
    },
    {
      name: 'Instagram',
      icon: <Instagram className="w-4 h-4" />,
      label: 'instagram/the_shivam__raj',
      url: 'https://instagram.com/not_shivamraj',
      color: 'text-text',
    },
  ],

  socials: [
    {
      name: 'GitHub',
      icon: <Github className="w-4 h-4 mr-2" />,
      url: 'https://github.com/theshivamraj',
      color: 'text-lavender',
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin className="w-4 h-4 mr-2" />,
      url: 'https://www.linkedin.com/in/emailshivamraj/',
      color: 'text-blue',
    },
    {
      name: 'Email',
      icon: <Mail className="w-4 h-4 mr-2" />,
      url: 'mailto:email.shivamraj@gmail.com',
      color: 'text-red',
    },
  ],

  nowListening: {
    track: 'death bed (coffee for your head)',
    artist: 'Powfu',
    audioSrc: '/Powfu - death bed (coffee for your head).mp3',
  },
};
