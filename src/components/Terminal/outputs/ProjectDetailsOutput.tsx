import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Project } from '@/src/types/terminal';

interface ProjectDetailsOutputProps {
  project: Project;
}

export const ProjectDetailsOutput: React.FC<ProjectDetailsOutputProps> = ({
  project,
}): React.ReactElement => (
  <div className="pl-6 text-text max-w-3xl space-y-4">
    <div className="flex items-center gap-2 text-blue font-bold text-xl">
      {project.icon}
      {project.name}
    </div>

    <div className="text-subtext1 italic border-l-2 border-sapphire pl-3">
      {project.description}
    </div>

    <div className="h-px bg-surface1 w-full opacity-30" />

    {project.details ? (
      <>
        <p className="leading-relaxed">{project.details}</p>
        <div className="h-px bg-surface1 w-full opacity-30 my-4" />
      </>
    ) : null}

    {project.techUsed && project.techUsed.length > 0 ? (
      <>
        <div>
          <p className="text-base font-semibold text-overlay1 mb-2">
            Tech Stack:
          </p>
          <div className="flex flex-wrap gap-2 ml-2">
            {project.techUsed.map((tech: string) => (
              <span
                key={tech}
                className="inline-block bg-surface1/50 text-text text-sm px-2 py-1 rounded border border-surface2 font-mono"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
        <div className="h-px bg-surface1 w-full opacity-30 my-4" />
      </>
    ) : null}

    <div className="space-y-2">
      <p className="text-base font-semibold text-overlay1">Links:</p>
      <div className="ml-2 space-y-1 font-mono text-base">
        {project.liveLink ? (
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sapphire hover:text-blue transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            {project.liveLink}
          </a>
        ) : null}
        {project.githubLink ? (
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-green hover:text-teal transition-colors"
          >
            <Github className="w-4 h-4" />
            {project.githubLink}
          </a>
        ) : null}
      </div>
    </div>
  </div>
);
