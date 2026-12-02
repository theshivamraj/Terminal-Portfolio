import React, { useState, useRef } from 'react';
import { Music, Play, Pause, Volume2, VolumeX, ChevronDown, ChevronUp } from 'lucide-react';
import { USER_CONFIG } from '@/config/userConfig';

export const HomeOutput: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const togglePlayPause = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;

    const nextMuted = !isMuted;
    audioRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="flex flex-col">
          <pre className="pl-3 pr-3 font-mono text-sm sm:text-base md:text-lg lg:text-xl text-[#39ff14] leading-tight whitespace-pre overflow-x-auto [text-shadow:_0_0_6px_#39ff14,_0_0_16px_#39ff14]">
            {USER_CONFIG.asciiName}
          </pre>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-subtext1">
            <span className="text-overlay2 opacity-70">person :</span>
            <span className="font-bold">{USER_CONFIG.fullName}</span>
          </div>
          <div className="h-px bg-surface1 w-full opacity-50" />

          <div className="flex flex-col gap-2">
            {USER_CONFIG.links.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group hover:text-blue transition-colors"
              >
                <span className="text-overlay1 group-hover:text-blue">{link.icon}</span>
                <span className="text-sm text-overlay1 group-hover:text-blue">{link.name}</span>
                <span className="text-overlay1">→</span>
                <span className="text-sm text-overlay2 opacity-70">{link.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="text-green/80 text-base">{USER_CONFIG.welcomeMessage}</div>

      <div
        onClick={(e) => e.stopPropagation()}
        className={`fixed bottom-8 right-8 bg-mantle/60 backdrop-blur-xl border border-green/30 rounded-lg shadow-2xl transition-all ${
          isCollapsed ? 'p-2.5 flex items-center gap-2' : 'p-4 flex items-center gap-4 max-w-sm'
        }`}
      >
        <audio
          ref={audioRef}
          src={USER_CONFIG.nowListening.audioSrc}
          onEnded={handleAudioEnded}
          loop
        />

        <div className="bg-green/20 p-2 rounded-full shrink-0">
          <Music className={`text-green ${isCollapsed ? 'w-4 h-4' : 'w-6 h-6'}`} />
        </div>

        {!isCollapsed && (
          <div className="flex flex-col flex-1 min-w-0">
            <span className="text-[10px] uppercase tracking-widest text-overlay1">
              Now Listening to...
            </span>
            <span className="text-base font-bold text-text truncate">
              {USER_CONFIG.nowListening.track}
            </span>
            <span className="text-sm text-subtext0 truncate">
              {USER_CONFIG.nowListening.artist}
            </span>
          </div>
        )}

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={togglePlayPause}
            className="text-green hover:text-green/80 transition-colors p-1 rounded hover:bg-surface0/50 cursor-pointer"
            title={isPlaying ? 'Pause' : 'Play'}
            aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          </button>

          {!isCollapsed && (
            <button
              type="button"
              onClick={toggleMute}
              className="text-green hover:text-green/80 transition-colors p-1 rounded hover:bg-surface0/50 cursor-pointer"
              title={isMuted ? 'Unmute' : 'Mute'}
              aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsCollapsed((prev) => !prev)}
            className="text-overlay1 hover:text-text transition-colors p-1 rounded hover:bg-surface0/50 cursor-pointer"
            title={isCollapsed ? 'Expand player' : 'Collapse player'}
            aria-label={isCollapsed ? 'Expand music player' : 'Collapse music player'}
            aria-expanded={!isCollapsed}
          >
            {isCollapsed ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};
