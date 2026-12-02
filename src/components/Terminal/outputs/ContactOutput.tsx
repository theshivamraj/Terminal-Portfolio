import React from 'react';
import { USER_CONFIG } from '@/config/userConfig';

export const ContactOutput: React.FC = () => (
  <div className="pl-6 flex flex-col gap-2">
    {USER_CONFIG.socials.map((social) => {
      const isExternal = social.url.startsWith('http');
      return (
        <a
          key={social.name}
          href={social.url}
          {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className={`flex items-center ${social.color} hover:underline decoration-current underline-offset-4 w-fit`}
        >
          {social.icon}
          <span>{social.name}</span>
        </a>
      );
    })}
  </div>
);
