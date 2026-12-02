# Terminal Portfolio

An interactive, terminal-style developer portfolio built with **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Motion**, styled with the **Catppuccin Mocha** color palette.

<!-- =========================================================
     LIVE DEPLOY & PREVIEW
     Replace the live demo URL below with your deployed link.
     ========================================================= -->

**Live Demo:** [https://your-live-deploy-url.com](https://your-live-deploy-url.com)

### Preview

![Terminal Portfolio Home](./docs/screenshots/home.jpg)

![Terminal Portfolio Commands](./docs/screenshots/commands.jpg)

---

## What I Built

Instead of a traditional static portfolio, I built an interactive command-line interface in the browser where visitors can explore my background, skills, projects, and contact info using real terminal-style commands:

- **Custom Terminal Engine (`src/hooks/useTerminal.ts`)**:
  - Parses user input, executes commands against a central registry, and appends typed `CommandResult` entries with unique IDs.
  - Supports **Tab autocomplete** (`getAutocompleteSuggestion`) for command names, directories (`cd`, `ls`), files (`cat`), and project names (`open`), plus longest-common-prefix completion.
  - Supports command history navigation with `ArrowUp` / `ArrowDown` (deduplicating consecutive identical commands) and automatic scroll-to-bottom on new output.
  - Tracks virtual working directory state (`~` and `~/projects`).
- **Command Registry & Virtual Filesystem (`src/config/commands.tsx`)**:
  - Implemented 13 commands: `help`, `about`, `skills`, `ls`, `cd`, `cat`, `open`, `contact`, `echo`, `whoami`, `date`, `clear`, and `exit`.
  - Simulated filesystem navigation across `~` (`about.txt`, `contact.txt`, `projects/`) and `~/projects` (`pathfinder-visualizer`, `classroom-connect`, `git-clone`).
- **Modular Terminal UI (`src/components/Terminal/`)**:
  - `TerminalHeader`: Displays the live `username@hostname: currentPath` status bar and exit action.
  - `TerminalHistory`: Renders command prompts and animated outputs using `motion/react`.
  - `TerminalPrompt`: Custom prompt with a blinking block cursor and keyboard handling.
  - `HomeOutput`: Features a neon-styled ASCII name banner, quick links (Resume, GitHub, LinkedIn, Instagram), and a **collapsible** floating **Now Listening** audio widget (playing *Powfu - death bed (coffee for your head)*) with play/pause and mute controls that preserve playback state when collapsed.
  - `ProjectsOutput` & `ProjectModal`: Clickable project grid that opens an accessible modal (`Escape` key support, backdrop close, `role="dialog"`) alongside CLI-based inspection via `open <project>` and `cat <project>`.
- **Typed Configuration (`src/config/userConfig.tsx`, `src/types/terminal.ts`)**:
  - Centralized personal details, skills, projects, links, and audio metadata behind strict TypeScript interfaces (`UserConfig`, `Project`, `Skill`, `Command`).
- **Catppuccin Mocha Theme & Local Assets (`src/index.css`, `public/`)**:
  - Configured Catppuccin Mocha color tokens with Tailwind CSS v4 `@theme`, `JetBrains Mono` typography, and a local starry-night background wallpaper (`public/bg.jpg`).

---

## What I Learnt

- **Command-Pattern Architecture in React**: Mapping CLI commands to pure `execute(args, context)` functions that return `React.ReactNode` makes adding new commands clean and extensible without cluttering UI components.
- **State & Focus Management**: Encapsulating terminal history, input state, and refs inside a custom `useTerminal` hook keeps `App.tsx` minimal, while checking `window.getSelection()` on container clicks prevents stealing focus when a user is copying text.
- **Strict TypeScript Discipline**: Enabling `strict`, `noUnusedLocals`, and `noUnusedParameters` alongside `@/*` path aliases catches subtle bugs early and keeps data configs (`USER_CONFIG`) consistent with UI components.
- **Accessibility & Modal UX**: Handling `Escape` key listeners with proper `useEffect` cleanup, `aria-modal="true"`, `aria-label`s, and `mailto:` vs external `target="_blank"` link behavior makes the interface usable for both keyboard and mouse users.
- **Tailwind CSS v4 `@theme`**: Defining custom design tokens directly in CSS (`@theme`) simplifies theming across components without a separate config file.

---

## Available Commands

| Command | Description |
| --- | --- |
| `help` | Display all available commands |
| `about` | Display information about me |
| `skills` | List technical skills |
| `ls [dir]` | List directory contents (`projects`, `./projects`, `~/projects`) |
| `cd <dir>` | Change directory (`~`, `projects`, `..`) |
| `cat <file>` | Read `about.txt`, `contact.txt`, or a project (`projects/<name>`) |
| `open <project>` | Open detailed project view in the terminal |
| `contact` | Show social and email links |
| `echo <text>` | Print text to the terminal |
| `whoami` | Display current user |
| `date` | Display current date and time |
| `clear` | Clear the terminal screen |
| `exit` | Exit the portfolio |

---

## Project Structure

```text
src/
├── App.tsx
├── index.css
├── main.tsx
├── config/
│   ├── commands.tsx
│   └── userConfig.tsx
├── hooks/
│   └── useTerminal.ts
├── types/
│   └── terminal.ts
└── components/
    └── Terminal/
        ├── TerminalHeader.tsx
        ├── TerminalHistory.tsx
        ├── TerminalPrompt.tsx
        └── outputs/
            ├── AboutOutput.tsx
            ├── ContactOutput.tsx
            ├── HelpOutput.tsx
            ├── HomeOutput.tsx
            ├── ProjectDetailsOutput.tsx
            ├── ProjectModal.tsx
            ├── ProjectsOutput.tsx
            └── SkillsOutput.tsx
```

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **Motion**
- **Lucide React**

---

## Getting Started

**Prerequisites:** Node.js (v18+ recommended)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Run type-checking and build for production:
   ```bash
   npm run lint
   npm run build
   ```
