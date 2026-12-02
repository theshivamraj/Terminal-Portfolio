import React, { useEffect } from 'react';
import { X, ExternalLink, Github } from 'lucide-react';
import { Project } from '@/types/terminal';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 z-40 transition-opacity"
        onClick={onClose}
        role="presentation"
      />
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="bg-base/95 border border-surface2 rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sticky top-0 bg-base border-b border-surface2 flex items-center justify-between p-4">
            <h2 id="project-modal-title" className="text-xl font-bold text-text">
              {project.name}
            </h2>
            <button
              onClick={onClose}
              className="text-overlay1 hover:text-text transition-colors cursor-pointer"
              type="button"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {project.coverImage ? (
              <div className="rounded-lg overflow-hidden border border-surface1 bg-surface0">
                <img
                  src={project.coverImage}
                  alt={project.name}
                  className="w-full h-64 object-cover"
                />
              </div>
            ) : null}

            <div>
              <h3 className="text-base font-semibold text-overlay1 mb-2">
                Description
              </h3>
              <p className="text-base text-text leading-relaxed">
                {project.description}
              </p>
            </div>

            {project.techUsed && project.techUsed.length > 0 ? (
              <div>
                <h3 className="text-base font-semibold text-overlay1 mb-2">
                  Tech Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techUsed.map((tech: string) => (
                    <span
                      key={tech}
                      className="inline-block bg-surface1 text-text text-sm px-3 py-1 rounded-full border border-surface2"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            {project.details ? (
              <div>
                <h3 className="text-base font-semibold text-overlay1 mb-2">
                  Details
                </h3>
                <p className="text-base text-text leading-relaxed">
                  {project.details}
                </p>
              </div>
            ) : null}

            <div className="flex gap-3 pt-2 border-t border-surface1">
              {project.liveLink ? (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-sapphire/20 text-sapphire border border-sapphire/50 px-4 py-2 rounded transition-all hover:bg-sapphire/30 font-mono text-base flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              ) : null}
              {project.githubLink ? (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-green/20 text-green border border-green/50 px-4 py-2 rounded transition-all hover:bg-green/30 font-mono text-base flex items-center justify-center gap-2"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
