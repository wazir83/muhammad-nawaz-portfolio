import { useState, useEffect, useRef, type ChangeEvent, type FormEvent, type MouseEvent } from 'react';
import { 
  X, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Upload, 
  RotateCcw, 
  Link as LinkIcon, 
  Film, 
  Check, 
  Sparkles, 
  ArrowUpRight,
  Repeat
} from 'lucide-react';
import { useShowreelMedia, DEFAULT_SHOWREEL_POSTER } from '../utils/showreelStorage';

interface ShowreelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ShowreelModal({ isOpen, onClose }: ShowreelModalProps) {
  const { showreel, setVideoUrl, resetShowreel } = useShowreelMedia();
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isLooping, setIsLooping] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);
  const [showUrlModal, setShowUrlModal] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);

  // Keyboard accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === ' ') {
        e.preventDefault();
        togglePlay();
      }
      if (e.key === 'm' || e.key === 'M') {
        toggleMute();
      }
      if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isPlaying, isMuted]);

  // Handle Autoplay when opened
  useEffect(() => {
    if (isOpen && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        setIsPlaying(false);
      });
    }
  }, [isOpen, showreel.videoUrl]);

  if (!isOpen) return null;

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const toggleFullscreen = () => {
    if (!videoRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      videoRef.current.requestFullscreen().catch(() => {});
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const curr = videoRef.current.currentTime;
    const dur = videoRef.current.duration || 1;
    setCurrentTime(curr);
    setProgress((curr / dur) * 100);
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration || 0);
  };

  const handleSeek = (e: MouseEvent<HTMLDivElement>) => {
    if (!videoRef.current || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickPos = (e.clientX - rect.left) / rect.width;
    videoRef.current.currentTime = clickPos * duration;
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadStatus('Uploading Reel Video...');
      const reader = new FileReader();
      reader.onload = async () => {
        if (typeof reader.result === 'string') {
          await setVideoUrl(reader.result, file.name);
          setUploadStatus('Reel Video Saved!');
          setTimeout(() => setUploadStatus(null), 3000);
        }
      };
      reader.onerror = () => {
        setUploadStatus('Upload failed');
        setTimeout(() => setUploadStatus(null), 3000);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    await setVideoUrl(urlInput.trim(), 'Linked Reel Video');
    setUrlInput('');
    setShowUrlModal(false);
    setUploadStatus('Reel URL Linked!');
    setTimeout(() => setUploadStatus(null), 3000);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const isYouTube = showreel.videoUrl.includes('youtube.com') || showreel.videoUrl.includes('youtu.be');
  const isVimeo = showreel.videoUrl.includes('vimeo.com');

  const getEmbedUrl = (url: string) => {
    if (url.includes('youtube.com/watch?v=')) {
      const id = url.split('watch?v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${id}?autoplay=1&mute=0&loop=1&playlist=${id}`;
    }
    if (url.includes('youtu.be/')) {
      const id = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${id}?autoplay=1&mute=0&loop=1&playlist=${id}`;
    }
    if (url.includes('vimeo.com/')) {
      const id = url.split('vimeo.com/')[1]?.split('?')[0];
      return `https://player.vimeo.com/video/${id}?autoplay=1&muted=0&loop=1`;
    }
    return url;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-black/90 backdrop-blur-2xl animate-in fade-in duration-200">
      
      {/* Backdrop */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Hidden File Input for Video Reel */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept="video/mp4,video/webm,video/ogg,video/quicktime"
        className="hidden"
        aria-label="Upload showreel video file"
      />

      {/* Showreel Cinema Container */}
      <div className="relative w-full max-w-5xl bg-[#0D0B0A] border border-white/15 shadow-[0_0_90px_rgba(192,0,0,0.45)] overflow-hidden my-auto z-10 flex flex-col text-left">
        
        {/* Top Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#161413]">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 bg-[#C00000] rounded-full animate-pulse shadow-[0_0_8px_#C00000]" />
            <div>
              <span className="font-display font-black text-xs sm:text-sm tracking-wider text-white uppercase block">
                {showreel.title}
              </span>
              <span className="text-[10px] text-white/50 font-mono-code hidden sm:block">
                {showreel.filename ? `FILE: ${showreel.filename}` : showreel.subtitle}
              </span>
            </div>
          </div>

          {uploadStatus && (
            <span className="text-[#C00000] font-bold text-xs animate-pulse font-mono-code">
              {uploadStatus}
            </span>
          )}

          {/* Quick Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-1.5 bg-[#C00000] hover:bg-[#a00000] text-white text-[10px] font-bold uppercase tracking-wider font-mono-code flex items-center gap-1.5 transition-all shadow-[0_0_12px_rgba(192,0,0,0.3)]"
              title="Upload your MP4/WebM Reel Video"
            >
              <Upload className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">UPLOAD REEL</span>
            </button>

            <button
              onClick={() => setShowUrlModal(true)}
              className="px-2.5 py-1.5 bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold uppercase tracking-wider font-mono-code flex items-center gap-1 transition-colors"
              title="Link Reel URL / YouTube / Vimeo"
            >
              <LinkIcon className="w-3 h-3" />
              <span className="hidden sm:inline">LINK URL</span>
            </button>

            <button
              onClick={resetShowreel}
              className="p-1.5 bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-colors"
              title="Reset Reel to default demo"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={onClose}
              className="p-1.5 bg-white/5 hover:bg-[#C00000] text-white/70 hover:text-white border border-white/10 transition-colors ml-1"
              aria-label="Close Showreel"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Cinema Stage */}
        <div className="relative aspect-video bg-black overflow-hidden group">
          {isYouTube || isVimeo ? (
            <iframe
              src={getEmbedUrl(showreel.videoUrl)}
              title="Showreel Video"
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="relative w-full h-full cursor-pointer" onClick={togglePlay}>
              <video
                ref={videoRef}
                src={showreel.videoUrl}
                poster={showreel.poster || DEFAULT_SHOWREEL_POSTER}
                className="w-full h-full object-contain bg-black"
                playsInline
                autoPlay
                muted={isMuted}
                loop={isLooping}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />

              {/* Watermark / HUD Badge */}
              <div className="absolute top-4 left-5 flex items-center gap-2 font-mono-code text-[10px] sm:text-[11px] text-white/80 bg-black/75 backdrop-blur-md px-3 py-1 border border-white/10 pointer-events-none">
                <span className="text-[#C00000] font-bold">REC ●</span>
                <span>4K DCI MOTION SHOWREEL // 60 FPS</span>
              </div>

              <div className="absolute top-4 right-5 font-mono-code text-[11px] text-[#C00000] font-bold bg-black/75 backdrop-blur-md px-3 py-1 border border-white/10 pointer-events-none">
                {formatTime(currentTime)} / {formatTime(duration)}
              </div>

              {/* Center Play/Pause Indicator on paused state */}
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition-all">
                  <div className="w-20 h-20 rounded-full bg-[#C00000] text-white flex items-center justify-center shadow-[0_0_40px_rgba(192,0,0,0.8)] border border-white/20 transform scale-110 transition-transform">
                    <Play className="w-8 h-8 fill-white translate-x-0.5" />
                  </div>
                </div>
              )}

              {/* Player Bottom Scrubber Bar & Controls */}
              <div 
                className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent flex flex-col gap-2 opacity-95 group-hover:opacity-100 transition-opacity"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Interactive Progress Track */}
                <div
                  className="relative w-full h-1.5 hover:h-2.5 bg-white/20 cursor-pointer transition-all"
                  onClick={handleSeek}
                >
                  <div
                    className="h-full bg-[#C00000] relative"
                    style={{ width: `${progress}%` }}
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_8px_#C00000]" />
                  </div>
                </div>

                {/* Bottom Action Controls */}
                <div className="flex items-center justify-between text-xs font-mono-code text-white/80 pt-1">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={togglePlay}
                      className="p-1 hover:bg-white/10 text-white transition-colors"
                      title={isPlaying ? "Pause (Space)" : "Play (Space)"}
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                    </button>

                    <button
                      onClick={toggleMute}
                      className="p-1 hover:bg-white/10 text-white transition-colors"
                      title={isMuted ? "Unmute (M)" : "Mute (M)"}
                    >
                      {isMuted ? <VolumeX className="w-4 h-4 text-[#C00000]" /> : <Volume2 className="w-4 h-4" />}
                    </button>

                    <button
                      onClick={() => setIsLooping(!isLooping)}
                      className={`p-1 transition-colors ${isLooping ? 'text-[#C00000]' : 'text-white/40'}`}
                      title={isLooping ? "Loop Enabled" : "Loop Disabled"}
                    >
                      <Repeat className="w-4 h-4" />
                    </button>

                    <span className="text-white/60 text-[11px]">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="hidden sm:inline text-[10px] text-white/40 font-mono-code">
                      HOTKEYS: <kbd className="text-white">SPACE</kbd> (PLAY), <kbd className="text-white">M</kbd> (MUTE), <kbd className="text-white">F</kbd> (FULL)
                    </span>
                    <button
                      onClick={toggleFullscreen}
                      className="p-1 hover:bg-white/10 text-white/80 hover:text-white transition-colors"
                      title="Fullscreen (F)"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer info & Direct Upload Action */}
        <div className="px-6 py-4 bg-[#161413] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 bg-white/10 hover:bg-[#C00000] text-white font-display text-[11px] font-black uppercase tracking-widest transition-all flex items-center gap-2 border border-white/10"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>UPLOAD NEW REEL (.MP4)</span>
            </button>
            <span className="text-xs text-white/40 font-sans hidden md:inline">
              Upload custom showreel file to showcase in your portfolio
            </span>
          </div>

          <a
            href="#contact"
            onClick={() => {
              onClose();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-5 py-2 bg-[#C00000] text-white font-display text-xs font-black uppercase tracking-widest hover:bg-[#a00000] transition-all flex items-center justify-center gap-1.5 shadow-[0_0_20px_rgba(192,0,0,0.4)]"
          >
            <span>BOOK A PROJECT BRIEF</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>

      {/* URL Input Modal */}
      {showUrlModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#161413] border border-white/20 p-6 max-w-md w-full shadow-2xl relative">
            <button
              onClick={() => setShowUrlModal(false)}
              className="absolute top-4 right-4 text-white/40 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-display font-bold text-lg text-white uppercase mb-2">
              Link Showreel Video URL
            </h3>
            <p className="text-xs text-white/60 mb-4 font-sans leading-relaxed">
              Enter a direct MP4/WebM video URL, YouTube link, or Vimeo video link to use as your master motion showreel.
            </p>

            <form onSubmit={handleUrlSubmit} className="space-y-4">
              <input
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://example.com/my-showreel.mp4 or YouTube link"
                required
                className="w-full bg-[#0D0B0A] border border-white/20 px-3 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#C00000]"
              />

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowUrlModal(false)}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-xs font-bold uppercase text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#C00000] hover:bg-[#a00000] text-xs font-bold uppercase text-white flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" /> Save Reel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
