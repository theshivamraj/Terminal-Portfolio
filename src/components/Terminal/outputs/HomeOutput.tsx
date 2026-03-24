import React from 'react';
import { Music } from 'lucide-react';
import { USER_CONFIG } from '@/src/config/userConfig';

export const HomeOutput: React.FC = () => (
  <div className="space-y-8">
    <div className="flex flex-col md:flex-row gap-8 items-start">
      {/* Big Name */}
      <div className="flex flex-col">
        <div className="flex flex-col">
          <pre className="pl-3 pr-3 font-mono text-xs sm:text-sm md:text-base lg:text-lg text-[#39ff14] leading-tight whitespace-pre overflow-x-auto [text-shadow:_0_0_6px_#39ff14,_0_0_16px_#39ff14]">
            {USER_CONFIG.asciiName}
          </pre>
        </div>
      </div>

      {/* Info Column */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2 text-subtext1">
          <span className="material-symbols-outlined text-sm">person</span>
          <span className="font-bold">{USER_CONFIG.fullName}</span>
        </div>
        <div className="h-px bg-surface1 w-full opacity-50"></div>
        
        <div className="flex flex-col gap-2">
          {USER_CONFIG.links.map((link) => (
            <a 
              key={link.name}
              href={link.url}
              className="flex items-center gap-3 group hover:text-blue transition-colors"
            >
              <span className="text-overlay1 group-hover:text-blue">{link.icon}</span>
              <span className="text-sm">{link.name}</span>
              <span className="text-overlay1">→</span>
              <span className="text-xs text-overlay2 opacity-70">{link.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>

    <div className="text-green/80 text-sm">
      {USER_CONFIG.welcomeMessage}
    </div>

    {/* Listening Widget */}
    <div className="fixed bottom-8 right-8 bg-mantle/60 backdrop-blur-xl border border-green/30 rounded-lg p-4 flex items-center gap-4 shadow-2xl">
      <div className="bg-green/20 p-2 rounded-full">
        <Music className="text-green w-6 h-6" />
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] uppercase tracking-widest text-overlay1">Now Listening to...</span>
        <span className="text-sm font-bold text-text">Track: {USER_CONFIG.nowListening.track}</span>
        <span className="text-xs text-subtext0">Artist: {USER_CONFIG.nowListening.artist}</span>
      </div>
    </div>
  </div>
);
