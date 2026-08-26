import { useState, useRef, useEffect, type ChangeEvent, type FormEvent, type MouseEvent } from 'react';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Upload, 
  RotateCcw, 
  Film, 
  Image as ImageIcon, 
  Link as LinkIcon, 
  Check, 
  X,
  Sparkles,
  Repeat
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useProfileMedia, DEFAULT_PROFILE_IMAGE, DEFAULT_PROFILE_VIDEO } from '../utils/photoStorage';
import { useAdminMode } from '../utils/useAdminMode';

interface ProfilePortraitProps {
  variant?: 'hero' | 'about' | 'compact';
  className?: string;
}

export default function ProfilePortrait({ variant = 'about', className = '' }: ProfilePortraitProps) {
  const { media, setVideoUrl, setPhotoUrl, resetMedia } = useProfileMedia();
  const { isAdmin } = useAdminMode();
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoFileInputRef = useRef<HTMLInputElement>(null);
  const photoFileInputRef = useRef<HTMLInputElement>(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isLooping, setIsLooping] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [showUrlModal, setShowUrlModal] = useState(false);
  const [inputUrl, setInputUrl] = useState('');
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);

  // Auto-play on hover or load if it's a direct video
  useEffect(() => {
    if (videoRef.current && media.type === 'video') {
      videoRef.current.currentTime = 0;
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        // Autoplay may be blocked if unmuted
        setIsPlaying(false);
      });
    }
  }, [media.url, media.type]);

  const handleVideoFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadStatus('Loading video...');
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setVideoUrl(reader.result, file.name);
          setUploadStatus('Video updated!');
          setTimeout(() => setUploadStatus(null), 2500);
        }
      };
      reader.onerror = () => {
        setUploadStatus('Upload failed');
        setTimeout(() => setUploadStatus(null), 2500);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePhotoFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadStatus('Loading photo...');
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setPhotoUrl(reader.result);
          setUploadStatus('Photo updated!');
          setTimeout(() => setUploadStatus(null), 2500);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;

    const trimmed = inputUrl.trim();
    const isImg = /\.(jpg|jpeg|png|webp|gif|svg)(\?.*)?$/i.test(trimmed);
    if (isImg) {
      setPhotoUrl(trimmed);
    } else {
      setVideoUrl(trimmed, 'External Video Link');
    }
    setInputUrl('');
    setShowUrlModal(false);
    setUploadStatus('Media URL linked!');
    setTimeout(() => setUploadStatus(null), 2500);
  };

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
      document.exitFullscreen();
    } else {
      videoRef.current.requestFullscreen().catch(() => {});
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const total = videoRef.current.duration || 1;
    setCurrentTime(current);
    setProgress((current / total) * 100);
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

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Check if it's an external YouTube / Vimeo embed
  const isYouTube = media.url.includes('youtube.com') || media.url.includes('youtu.be');
  const isVimeo = media.url.includes('vimeo.com');

  const getEmbedUrl = (url: string) => {
    if (url.includes('youtube.com/watch?v=')) {
      const id = url.split('watch?v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}`;
    }
    if (url.includes('youtu.be/')) {
      const id = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}`;
    }
    if (url.includes('vimeo.com/')) {
      const id = url.split('vimeo.com/')[1]?.split('?')[0];
      return `https://player.vimeo.com/video/${id}?autoplay=1&muted=1&loop=1`;
    }
    return url;
  };

  // Compact variant for Hero or Top Bars
  if (variant === 'compact') {
    const displayThumb = media.type === 'image' ? media.url : (media.thumbnail || DEFAULT_PROFILE_IMAGE);
    return (
      <div className={`relative inline-flex items-center gap-3 ${className}`}>
        <div className="relative w-10 h-10 overflow-hidden border border-white/20 bg-[#161413]">
          <img
            src={displayThumb}
            alt={PERSONAL_INFO.name}
            className="w-full h-full object-cover object-top"
            referrerPolicy="no-referrer"
          />
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#C00000] ring-2 ring-[#0D0B0A]" />
        </div>
        <div className="text-left">
          <span className="text-xs font-bold text-white uppercase block leading-none">
            {PERSONAL_INFO.name}
          </span>
          <span className="text-[10px] text-[#C00000] font-mono-code uppercase tracking-wider block mt-0.5">
            // Motion Lead
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative bg-[#161413] border border-white/10 transition-all duration-300 overflow-hidden ${
        isHovered ? 'border-[#C00000]/80 shadow-[0_0_40px_rgba(192,0,0,0.25)]' : ''
      } ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Hidden File Inputs */}
      <input
        type="file"
        ref={videoFileInputRef}
        onChange={handleVideoFileChange}
        accept="video/mp4,video/webm,video/ogg,video/quicktime"
        className="hidden"
        aria-label="Upload profile video"
      />
      <input
        type="file"
        ref={photoFileInputRef}
        onChange={handlePhotoFileChange}
        accept="image/*"
        className="hidden"
        aria-label="Upload profile photo"
      />

      {/* Top Header & Status Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0D0B0A] border-b border-white/10 font-mono-code text-[10px]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-[#C00000] rounded-full animate-pulse" />
          <span className="text-white font-bold uppercase tracking-widest">
            {media.type === 'video' ? 'DIRECT PROFILE REEL' : 'HIGH-RES PORTRAIT'}
          </span>
          <span className="text-white/40 hidden sm:inline">| 60 FPS</span>
        </div>

        {uploadStatus && isAdmin && (
          <span className="text-[#C00000] font-bold text-[9px] animate-pulse">
            {uploadStatus}
          </span>
        )}

        {isAdmin && (
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => videoFileInputRef.current?.click()}
              className="px-2 py-0.5 bg-white/10 hover:bg-[#C00000] text-white text-[9px] uppercase font-mono-code flex items-center gap-1 transition-colors"
              title="Upload MP4/WebM Video File"
            >
              <Film className="w-3 h-3" />
              <span className="hidden sm:inline">UPLOAD VIDEO</span>
            </button>

            <button
              onClick={() => photoFileInputRef.current?.click()}
              className="px-2 py-0.5 bg-white/10 hover:bg-white/20 text-white text-[9px] uppercase font-mono-code flex items-center gap-1 transition-colors"
              title="Upload Profile Photo"
            >
              <ImageIcon className="w-3 h-3" />
              <span className="hidden sm:inline">PHOTO</span>
            </button>

            <button
              onClick={() => setShowUrlModal(true)}
              className="px-2 py-0.5 bg-white/10 hover:bg-white/20 text-white text-[9px] uppercase font-mono-code flex items-center gap-1 transition-colors"
              title="Paste Video or Image URL"
            >
              <LinkIcon className="w-3 h-3" />
              <span className="hidden sm:inline">URL</span>
            </button>

            <button
              onClick={resetMedia}
              className="p-1 text-white/40 hover:text-white transition-colors"
              title="Reset to default media"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>

      {/* Main Video / Image Display Area (Professional Cinema Frame) */}
      <div className="relative aspect-[3/4] sm:aspect-[4/5] w-full bg-[#0D0B0A] overflow-hidden group">
        {media.type === 'video' ? (
          isYouTube || isVimeo ? (
            <iframe
              src={getEmbedUrl(media.url)}
              title="Profile Video"
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="relative w-full h-full cursor-pointer" onClick={togglePlay}>
              <video
                ref={videoRef}
                src={media.url}
                poster={media.thumbnail || DEFAULT_PROFILE_IMAGE}
                className="w-full h-full object-cover object-center"
                playsInline
                autoPlay
                muted={isMuted}
                loop={isLooping}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />

              {/* Sleek Gradient Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B0A]/80 via-transparent to-black/20 pointer-events-none" />

              {/* Big Center Play/Pause Indicator (Smooth fade) */}
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition-all">
                  <div className="w-16 h-16 rounded-full bg-[#C00000] text-white flex items-center justify-center shadow-[0_0_30px_rgba(192,0,0,0.6)] transform hover:scale-110 transition-transform">
                    <Play className="w-7 h-7 fill-white translate-x-0.5" />
                  </div>
                </div>
              )}

              {/* Bottom Video Controls Overlay */}
              <div 
                className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/90 via-black/60 to-transparent flex flex-col gap-2 opacity-90 group-hover:opacity-100 transition-opacity"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Interactive Progress Bar */}
                <div 
                  className="w-full h-1.5 bg-white/20 hover:h-2.5 transition-all cursor-pointer relative"
                  onClick={handleSeek}
                >
                  <div 
                    className="h-full bg-[#C00000] relative"
                    style={{ width: `${progress}%` }}
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow" />
                  </div>
                </div>

                {/* Control Actions Row */}
                <div className="flex items-center justify-between font-mono-code text-[10px] text-white">
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={togglePlay}
                      className="text-white hover:text-[#C00000] transition-colors p-1"
                      title={isPlaying ? "Pause" : "Play"}
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                    </button>

                    <button 
                      onClick={toggleMute}
                      className="text-white/80 hover:text-white transition-colors p-1"
                      title={isMuted ? "Unmute Audio" : "Mute Audio"}
                    >
                      {isMuted ? <VolumeX className="w-4 h-4 text-white/50" /> : <Volume2 className="w-4 h-4 text-[#C00000]" />}
                    </button>

                    <button 
                      onClick={() => setIsLooping(!isLooping)}
                      className={`p-1 transition-colors ${isLooping ? 'text-[#C00000]' : 'text-white/40'}`}
                      title={isLooping ? "Loop Enabled" : "Loop Disabled"}
                    >
                      <Repeat className="w-3.5 h-3.5" />
                    </button>

                    <span className="text-white/60 text-[9px]">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[9px] text-[#C00000] font-bold tracking-widest uppercase">
                      4K REAL VIDEO
                    </span>
                    <button 
                      onClick={toggleFullscreen}
                      className="text-white/70 hover:text-white p-1"
                      title="Fullscreen"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        ) : (
          <div className="relative w-full h-full">
            <img
              src={media.url}
              alt={PERSONAL_INFO.name}
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B0A] via-transparent to-black/20 pointer-events-none" />
          </div>
        )}
      </div>

      {/* Footer Specification & Direct Quick Actions */}
      <div className="p-4 bg-[#161413] border-t border-white/10 flex items-center justify-between">
        <div>
          <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono-code block">
            OFFICIAL PROFILE REEL
          </span>
          <h4 className="font-display font-black text-sm text-white uppercase tracking-wider">
            {PERSONAL_INFO.name}
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => videoFileInputRef.current?.click()}
            className="px-3.5 py-1.5 bg-[#C00000] hover:bg-[#a00000] text-white font-display text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(192,0,0,0.3)]"
          >
            <Upload className="w-3 h-3" />
            <span>UPLOAD VIDEO</span>
          </button>
        </div>
      </div>

      {/* URL Input Modal */}
      {showUrlModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#161413] border border-white/20 p-6 max-w-md w-full shadow-2xl relative">
            <button
              onClick={() => setShowUrlModal(false)}
              className="absolute top-4 right-4 text-white/40 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-display font-bold text-lg text-white uppercase mb-2">
              Link Direct Video or Media
            </h3>
            <p className="text-xs text-white/60 mb-4 font-sans leading-relaxed">
              Paste a direct MP4/WebM video URL, YouTube link, Vimeo link, or high-res photo URL to showcase in your profile card.
            </p>

            <form onSubmit={handleUrlSubmit} className="space-y-4">
              <input
                type="url"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="https://example.com/video.mp4 or YouTube link"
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
                  <Check className="w-4 h-4" /> Save Media
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


