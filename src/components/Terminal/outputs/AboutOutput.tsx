import React from 'react';
import { USER_CONFIG } from '@/src/config/userConfig';

export const AboutOutput: React.FC = () => (
  <div className="pl-6 text-text leading-relaxed max-w-4xl">
    {USER_CONFIG.about.paragraphs.map((p, i) => (
      <p key={i} className={i < USER_CONFIG.about.paragraphs.length - 1 ? "mb-2" : ""}>{p}</p>
    ))}
  </div>
);
