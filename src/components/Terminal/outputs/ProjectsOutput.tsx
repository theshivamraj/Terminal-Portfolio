import React, { useState } from 'react';
import { Project } from '@/src/types/terminal';
import { ProjectModal } from './ProjectModal';

interface ProjectsOutputProps {
  projects: Project[];
}

export const ProjectsOutput: React.FC<ProjectsOutputProps> = ({ projects }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <div className="pl-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-base max-w-5xl">
        {projects.map((project) => (
          <div
            key={project.name}
            onClick={() => setSelectedProject(project)}
            className="flex items-center group cursor-pointer p-2 hover:bg-surface0/50 rounded transition-colors"
          >
            {project.icon}
            <span className="text-text group-hover:underline decoration-current underline-offset-4">
              {project.name}
            </span>
            <span className="text-overlay0 ml-auto text-sm font-mono">{project.perm}</span>
          </div>
        ))}
      </div>
      
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
};
