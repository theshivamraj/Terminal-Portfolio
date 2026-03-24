import React, { useState, useRef } from 'react';
import { Music, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { USER_CONFIG } from '@/src/config/userConfig';

export const HomeOutput: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const handleTerminalFocus = () => {
    if (!hasInteracted && audioRef.current) {
      audioRef.current.play().catch(err => console.log('Play error:', err));
      setIsPlaying(true);
      setHasInteracted(true);
    }
  };

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.log('Play error:', err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
  };

  return (
    <div className="space-y-8" onClick={handleTerminalFocus}>
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Big Name */}
        <div className="flex flex-col">
          <div className="flex flex-col">
            <pre className="pl-3 pr-3 font-mono text-sm sm:text-base md:text-lg lg:text-xl text-[#39ff14] leading-tight whitespace-pre overflow-x-auto [text-shadow:_0_0_6px_#39ff14,_0_0_16px_#39ff14]">
              {USER_CONFIG.asciiName}
            </pre>
          </div>
        </div>

        {/* Info Column */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-subtext1">
            <span className="text-overlay2 opacity-70">person :</span>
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
                <span className="text-sm text-overlay">{link.name}</span>
                <span className="text-overlay1">→</span>
                <span className="text-sm text-overlay2 opacity-70">{link.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="text-green/80 text-base">
        {USER_CONFIG.welcomeMessage}
      </div>

      {/* Listening Widget */}
      <div className="fixed bottom-8 right-8 bg-mantle/60 backdrop-blur-xl border border-green/30 rounded-lg p-4 flex items-center gap-4 shadow-2xl max-w-sm">
        <audio
          ref={audioRef}
          src={USER_CONFIG.nowListening.audioSrc}
          onEnded={handleAudioEnded}
          loop
        />
        
        <div className="bg-green/20 p-2 rounded-full">
          <Music className="text-green w-6 h-6" />
        </div>
        
        <div className="flex flex-col flex-1 min-w-0">
          <span className="text-[10px] uppercase tracking-widest text-overlay1">Now Listening to...</span>
          <span className="text-base font-bold text-text truncate">{USER_CONFIG.nowListening.track}</span>
          <span className="text-sm text-subtext0 truncate">{USER_CONFIG.nowListening.artist}</span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={togglePlayPause}
            className="text-green hover:text-green/80 transition-colors p-1 rounded hover:bg-surface0/50"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          </button>
          
          <button
            onClick={toggleMute}
            className="text-green hover:text-green/80 transition-colors p-1 rounded hover:bg-surface0/50"
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
};
