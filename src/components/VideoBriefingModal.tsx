import React, { useState } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Maximize, RotateCcw } from 'lucide-react';

interface VideoBriefingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VideoBriefingModal: React.FC<VideoBriefingModalProps> = ({ isOpen, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(38);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#111317] rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
        
        {/* Top Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-black/60 border-b border-white/10 text-white text-xs">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C29236] animate-pulse"></span>
            <span className="font-semibold tracking-wide">
              Tiger Chamber of Commerce · Singapore 2027 Convening Film
            </span>
            <span className="text-neutral-400 font-mono hidden sm:inline">| 4K Master Cinema</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Display */}
        <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden group">
          
          {/* Real Background Cinematic Photography (Singapore Skyline at Twilight) */}
          <img
            src="/images/singapore-skyline.jpg"
            alt="Singapore Marina Bay Skyline at Dusk"
            className="absolute inset-0 w-full h-full object-cover filter brightness-[0.78] contrast-[1.08] transition-transform duration-1000 group-hover:scale-105"
          />

          {/* Cinematic Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/60 pointer-events-none" />

          {/* Animated Overlay Text & Visual Film Titles */}
          <div className="relative z-10 text-center px-6 max-w-xl">
            <div className="inline-block px-3 py-1 rounded-full bg-[#C29236]/30 border border-[#C29236]/60 text-[#F5D061] text-[11px] font-mono uppercase tracking-widest mb-3 backdrop-blur-sm">
              Inaugural Convening · Singapore
            </div>
            <h3 className="text-2xl sm:text-4xl font-bold text-white tracking-tight leading-tight mb-2">
              The Davos of the East
            </h3>
            <p className="text-xs sm:text-sm text-neutral-300 font-normal">
              Convening 500+ business titans, sovereign wealth allocators, and fast-growing enterprises across the Asian Tiger corridors.
            </p>
          </div>

          {/* Play/Pause Large Center Trigger */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute inset-0 z-20 flex items-center justify-center bg-black/10 hover:bg-black/20 transition-all"
            aria-label={isPlaying ? 'Pause film' : 'Play film'}
          >
            {!isPlaying && (
              <div className="w-16 h-16 rounded-full bg-white/90 text-black flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
                <Play className="w-7 h-7 fill-current translate-x-0.5" />
              </div>
            )}
          </button>

          {/* Video Control Bar */}
          <div className="absolute bottom-0 inset-x-0 z-30 p-4 bg-gradient-to-t from-black/95 to-transparent flex flex-col gap-2">
            
            {/* Progress Bar */}
            <div 
              className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden cursor-pointer relative"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pos = (e.clientX - rect.left) / rect.width;
                setProgress(Math.round(pos * 100));
              }}
            >
              <div 
                className="h-full bg-[#C29236] transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Controls Row */}
            <div className="flex items-center justify-between text-white text-xs pt-1">
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="hover:text-[#C29236] transition-colors"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                </button>
                <button 
                  onClick={() => setIsMuted(!isMuted)}
                  className="hover:text-[#C29236] transition-colors"
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <span className="font-mono text-[11px] text-neutral-400">
                  0:41 / 1:45
                </span>
              </div>

              <div className="flex items-center gap-3 text-neutral-400">
                <span className="text-[11px] font-mono uppercase bg-white/10 px-2 py-0.5 rounded text-white">4K UHD</span>
                <button onClick={() => alert('Fullscreen cinema activated.')} className="hover:text-white transition-colors">
                  <Maximize className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
