import React from 'react';
import { Skill } from '@/src/types/terminal';

interface SkillsOutputProps {
  skills: Skill[];
}

export const SkillsOutput: React.FC<SkillsOutputProps> = ({ skills }) => (
  <div className="pl-6 flex flex-wrap gap-3">
    {skills.map((skill) => (
      <span
        key={skill.name}
        className={`bg-surface0/50 ${skill.color} px-3 py-1 rounded text-base font-medium border border-surface1/50 hover:border-current transition-colors cursor-default`}
      >
        {skill.name}
      </span>
    ))}
  </div>
);
