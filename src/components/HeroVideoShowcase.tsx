import { useState, useRef, useEffect, type ChangeEvent, type FormEvent } from 'react';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Upload, 
  RotateCcw, 
  Link as LinkIcon, 
  Check, 
  X, 
  Film, 
  Sparkles, 
  Video, 
  Layers,
  ChevronRight,
  Eye
} from 'lucide-react';
import { useHeroVideos, type HeroVideoItem } from '../utils/heroVideosStorage';
import { useAdminMode } from '../utils/useAdminMode';

interface HeroVideoShowcaseProps {
  onOpenShowreel?: () => void;
}

export default function HeroVideoShowcase({ onOpenShowreel }: HeroVideoShowcaseProps) {
  const { videos, updateVideoSlot, resetVideos } = useHeroVideos();
  const { isAdmin } = useAdminMode();
  
  const [activeSlotIndex, setActiveSlotIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'focus' | 'triptych'>('focus');
  const [isGlobalMuted, setIsGlobalMuted] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [uploadingSlot, setUploadingSlot] = useState<number | null>(null);
  const [showUrlModalSlot, setShowUrlModalSlot] = useState<number | null>(null);
  const [inputUrl, setInputUrl] = useState<string>('');
  const [inputTitle, setInputTitle] = useState<string>('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const mainVideoRef = useRef<HTMLVideoElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeVideo = videos[activeSlotIndex] || videos[0];

  // Auto-play videos reliably
  useEffect(() => {
    videoRefs.current.forEach((vid) => {
      if (vid) {
        vid.play().catch(() => {});
      }
    });
    if (mainVideoRef.current) {
      mainVideoRef.current.play().catch(() => {});
    }
  }, [activeSlotIndex, videos, isPlaying]);

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const targetSlot = uploadingSlot ?? activeSlotIndex;

    if (file && targetSlot !== null) {
      setStatusMessage(`Uploading to Slot 0${targetSlot + 1}...`);
      const reader = new FileReader();
      reader.onload = async () => {
        if (typeof reader.result === 'string') {
          await updateVideoSlot(targetSlot, {
            videoUrl: reader.result,
            filename: file.name,
          });
          setStatusMessage(`Slot 0${targetSlot + 1} Video Updated!`);
          setTimeout(() => setStatusMessage(null), 3000);
        }
      };
      reader.onerror = () => {
        setStatusMessage('Upload failed');
        setTimeout(() => setStatusMessage(null), 3000);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUploadForSlot = (slotIdx: number) => {
    setUploadingSlot(slotIdx);
    fileInputRef.current?.click();
  };

  const openUrlModalForSlot = (slotIdx: number) => {
    setShowUrlModalSlot(slotIdx);
    setInputUrl(videos[slotIdx]?.videoUrl || '');
    setInputTitle(videos[slotIdx]?.title || '');
  };

  const handleUrlSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (showUrlModalSlot === null || !inputUrl.trim()) return;

    await updateVideoSlot(showUrlModalSlot, {
      videoUrl: inputUrl.trim(),
      title: inputTitle.trim() || videos[showUrlModalSlot]?.title,
      filename: 'External Video URL',
    });

    setStatusMessage(`Slot 0${showUrlModalSlot + 1} URL Linked!`);
    setTimeout(() => setStatusMessage(null), 3000);
    setShowUrlModalSlot(null);
    setInputUrl('');
    setInputTitle('');
  };

  const toggleMainPlay = () => {
    if (mainVideoRef.current) {
      if (mainVideoRef.current.paused) {
        mainVideoRef.current.play();
        setIsPlaying(true);
      } else {
        mainVideoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    const newMuteState = !isGlobalMuted;
    setIsGlobalMuted(newMuteState);
    if (mainVideoRef.current) {
      mainVideoRef.current.muted = newMuteState;
    }
    videoRefs.current.forEach((vid) => {
      if (vid) vid.muted = newMuteState;
    });
  };

  const handleFullscreen = () => {
    if (mainVideoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      } else {
        mainVideoRef.current.requestFullscreen().catch(() => {});
      }
    }
  };

  const isYouTube = (url: string) => url.includes('youtube.com') || url.includes('youtu.be');
  const isVimeo = (url: string) => url.includes('vimeo.com');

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

  return (
    <div className="w-full max-w-5xl bg-[#120f14] border border-white/15 overflow-hidden transition-all duration-300 hover:border-[#C00000]/60 shadow-[0_0_60px_rgba(0,0,0,0.85)] my-8">
      
      {/* Hidden Global Video File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept="video/mp4,video/webm,video/ogg,video/quicktime"
        className="hidden"
        aria-label="Upload showcase video"
      />

      {/* Top Header & Slot Controls */}
      <div className="flex flex-wrap items-center justify-between px-4 sm:px-6 py-3.5 bg-[#18141a] border-b border-white/10 text-left gap-3">
        
        {/* Left Status Indicator */}
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-[#C00000] shadow-[0_0_10px_#C00000] animate-pulse" />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono-code text-[11px] font-bold tracking-[0.2em] uppercase text-white">
                // SHOWCASE VIDEOS (AUTOPLAY ACTIVE)
              </span>
              <span className="px-1.5 py-0.2 bg-[#C00000]/20 border border-[#C00000]/40 text-[#C00000] font-mono-code text-[9px] font-bold hidden sm:inline">
                3 SLOTS
              </span>
            </div>
            <span className="text-[10px] text-white/50 font-mono-code block">
              {isAdmin ? "Automatic video loops • Select slot or upload custom .mp4" : "Automatic video loops • Select a showcase slot to preview"}
            </span>
          </div>
        </div>

        {isAdmin && statusMessage && (
          <span className="text-[#C00000] font-bold text-xs font-mono-code animate-pulse">
            {statusMessage}
          </span>
        )}

        {/* Center / Right Mode & Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          
          {/* View Mode Toggle: Focus Cinema vs 3-Screen Grid */}
          <div className="flex items-center bg-black/50 border border-white/10 p-0.5">
            <button
              onClick={() => setViewMode('focus')}
              className={`px-2.5 py-1 text-[10px] font-mono-code font-bold uppercase transition-all ${
                viewMode === 'focus'
                  ? 'bg-[#C00000] text-white shadow-[0_0_8px_rgba(192,0,0,0.5)]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Focus Cinema
            </button>
            <button
              onClick={() => setViewMode('triptych')}
              className={`px-2.5 py-1 text-[10px] font-mono-code font-bold uppercase transition-all ${
                viewMode === 'triptych'
                  ? 'bg-[#C00000] text-white shadow-[0_0_8px_rgba(192,0,0,0.5)]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              3-Video Grid
            </button>
          </div>

          {/* Quick Upload Button for owner only */}
          {isAdmin && (
            <>
              <button
                onClick={() => triggerUploadForSlot(activeSlotIndex)}
                className="px-3 py-1 bg-[#C00000] hover:bg-[#a00000] text-white text-[10px] font-mono-code font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-[0_0_12px_rgba(192,0,0,0.35)]"
                title={`Upload new video for Slot 0${activeSlotIndex + 1}`}
              >
                <Upload className="w-3 h-3" />
                <span>UPLOAD VIDEO</span>
              </button>

              <button
                onClick={() => openUrlModalForSlot(activeSlotIndex)}
                className="p-1.5 bg-white/5 hover:bg-white/15 text-white/70 hover:text-white border border-white/10 transition-colors"
                title="Link Video URL"
              >
                <LinkIcon className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={resetVideos}
                className="p-1.5 bg-white/5 hover:bg-white/15 text-white/40 hover:text-white border border-white/10 transition-colors"
                title="Reset to default showcase videos"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Video Stage */}
      {viewMode === 'focus' ? (
        <div className="relative aspect-[16/9] sm:aspect-[21/9] bg-black overflow-hidden group">
          {isYouTube(activeVideo.videoUrl) || isVimeo(activeVideo.videoUrl) ? (
            <iframe
              src={getEmbedUrl(activeVideo.videoUrl)}
              title={activeVideo.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="relative w-full h-full cursor-pointer" onClick={toggleMainPlay}>
              <video
                ref={mainVideoRef}
                src={activeVideo.videoUrl}
                poster={activeVideo.poster}
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted={isGlobalMuted}
                playsInline
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />

              {/* Dark Gradient Vignette for cinematic look */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#120f14] via-transparent to-black/30 pointer-events-none" />

              {/* HUD Overlays */}
              <div className="absolute top-4 left-4 flex items-center gap-2 font-mono-code text-[10px] text-white/90 bg-black/70 backdrop-blur-md px-3 py-1 border border-white/15 pointer-events-none">
                <span className="w-2 h-2 rounded-full bg-[#C00000] animate-pulse" />
                <span className="font-bold uppercase tracking-wider">{activeVideo.tag}</span>
                <span className="text-white/40">| AUTO-LOOP</span>
              </div>

              {isAdmin && (
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      triggerUploadForSlot(activeSlotIndex);
                    }}
                    className="px-2.5 py-1 bg-black/75 backdrop-blur-md hover:bg-[#C00000] text-white font-mono-code text-[10px] uppercase tracking-wider border border-white/20 transition-colors flex items-center gap-1.5"
                  >
                    <Upload className="w-3 h-3" />
                    <span className="hidden sm:inline">REPLACE SLOT 0{activeSlotIndex + 1}</span>
                  </button>
                </div>
              )}

              {/* Center Play/Pause icon if paused */}
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition-all">
                  <div className="w-16 h-16 rounded-full bg-[#C00000] text-white flex items-center justify-center shadow-[0_0_30px_rgba(192,0,0,0.8)]">
                    <Play className="w-7 h-7 fill-white translate-x-0.5" />
                  </div>
                </div>
              )}

              {/* Bottom Playback Overlay */}
              <div 
                className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-4 font-mono-code text-[11px] text-white/80 bg-black/80 backdrop-blur-md px-4 py-2 border border-white/15"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-3">
                  <button
                    onClick={toggleMainPlay}
                    className="p-1 hover:text-[#C00000] transition-colors"
                    title={isPlaying ? "Pause" : "Play"}
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                  </button>

                  <button
                    onClick={toggleMute}
                    className="p-1 hover:text-[#C00000] transition-colors"
                    title={isGlobalMuted ? "Unmute Audio" : "Mute Audio"}
                  >
                    {isGlobalMuted ? <VolumeX className="w-4 h-4 text-white/50" /> : <Volume2 className="w-4 h-4 text-[#C00000]" />}
                  </button>

                  <span className="text-[10px] text-white/70 font-bold uppercase tracking-wider truncate max-w-[200px] sm:max-w-xs">
                    {activeVideo.title}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline text-[9px] text-[#C00000] font-bold tracking-widest uppercase bg-[#C00000]/10 px-2 py-0.5 border border-[#C00000]/30">
                    60 FPS 4K
                  </span>
                  <button
                    onClick={handleFullscreen}
                    className="p-1 hover:text-white transition-colors text-white/70"
                    title="Fullscreen"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* 3-Video Grid Mode: All 3 Videos playing simultaneously */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-1 bg-black p-1 border-b border-white/10">
          {videos.map((vid, idx) => (
            <div
              key={vid.id}
              onClick={() => setActiveSlotIndex(idx)}
              className={`relative aspect-[16/9] md:aspect-[4/5] bg-[#0d0a0e] overflow-hidden group cursor-pointer border transition-all ${
                activeSlotIndex === idx
                  ? 'border-[#C00000] shadow-[0_0_20px_rgba(192,0,0,0.4)]'
                  : 'border-white/10 hover:border-white/30 opacity-85 hover:opacity-100'
              }`}
            >
              <video
                ref={(el) => { videoRefs.current[idx] = el; }}
                src={vid.videoUrl}
                poster={vid.poster}
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted={isGlobalMuted}
                playsInline
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40 pointer-events-none" />

              {/* Slot Indicator */}
              <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 font-mono-code text-[9px] text-white bg-black/80 px-2 py-0.5 border border-white/15">
                <span className="text-[#C00000] font-bold">0{idx + 1}</span>
                <span className="uppercase">{vid.tag}</span>
              </div>

              {/* Quick Slot Upload Button for Admin Only */}
              {isAdmin && (
                <div className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      triggerUploadForSlot(idx);
                    }}
                    className="p-1 bg-[#C00000] text-white hover:bg-[#a00000] shadow transition-colors"
                    title={`Upload to Slot 0${idx + 1}`}
                  >
                    <Upload className="w-3 h-3" />
                  </button>
                </div>
              )}

              {/* Bottom Label */}
              <div className="absolute bottom-2.5 inset-x-2.5 text-left font-mono-code">
                <span className="text-[10px] font-bold text-white uppercase block truncate">
                  {vid.title}
                </span>
                <span className="text-[8px] text-white/50 block">
                  {vid.filename || 'AUTOPLAY ACTIVE'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Interactive 3-Slot Selector Cards */}
      <div className="p-4 sm:p-5 bg-[#161413] border-t border-white/10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {videos.map((vid, idx) => {
            const isCurrent = activeSlotIndex === idx;
            return (
              <div
                key={vid.id}
                onClick={() => setActiveSlotIndex(idx)}
                className={`p-3.5 border transition-all cursor-pointer text-left flex flex-col justify-between relative ${
                  isCurrent
                    ? 'border-[#C00000] bg-[#C00000]/10 shadow-[0_0_20px_rgba(192,0,0,0.2)]'
                    : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/[0.08]'
                }`}
              >
                {/* Active Indicator Pin */}
                {isCurrent && (
                  <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-[#C00000] shadow-[0_0_8px_#C00000] rounded-full" />
                )}

                <div>
                  <div className="flex items-center justify-between font-mono-code text-[10px] mb-1.5">
                    <span className="text-[#C00000] font-black">
                      SLOT 0{idx + 1}
                    </span>
                    <span className="text-white/40 text-[9px] uppercase">
                      {vid.tag}
                    </span>
                  </div>

                  <h4 className="font-display font-black text-xs text-white uppercase tracking-wider line-clamp-1 mb-1">
                    {vid.title}
                  </h4>

                  <span className="text-[10px] text-white/50 font-sans block truncate mb-1">
                    {vid.filename ? `File: ${vid.filename}` : 'Continuous frame loop'}
                  </span>
                </div>

                {/* Slot Specific Action Buttons for Admin Only */}
                {isAdmin && (
                  <div className="flex items-center gap-1.5 pt-2 border-t border-white/10 font-mono-code text-[9px]">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        triggerUploadForSlot(idx);
                      }}
                      className="flex-1 py-1 px-2 bg-white/10 hover:bg-[#C00000] text-white font-bold uppercase transition-colors flex items-center justify-center gap-1"
                      title={`Upload MP4 for slot 0${idx + 1}`}
                    >
                      <Upload className="w-2.5 h-2.5" />
                      <span>Upload</span>
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openUrlModalForSlot(idx);
                      }}
                      className="py-1 px-2 bg-white/5 hover:bg-white/15 text-white/70 hover:text-white transition-colors"
                      title="Paste Link URL"
                    >
                      <LinkIcon className="w-2.5 h-2.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* URL Link Modal */}
      {showUrlModalSlot !== null && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#161413] border border-white/20 p-6 max-w-md w-full shadow-2xl relative text-left">
            <button
              onClick={() => setShowUrlModalSlot(null)}
              className="absolute top-4 right-4 text-white/40 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-display font-bold text-lg text-white uppercase mb-1">
              Link Video for Slot 0{showUrlModalSlot + 1}
            </h3>
            <p className="text-xs text-white/60 mb-4 font-sans leading-relaxed">
              Enter a direct MP4/WebM video URL, YouTube link, or Vimeo video link.
            </p>

            <form onSubmit={handleUrlSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] text-white/60 uppercase font-mono-code block mb-1">
                  Video Title / Tagline
                </label>
                <input
                  type="text"
                  value={inputTitle}
                  onChange={(e) => setInputTitle(e.target.value)}
                  placeholder="e.g. 2D Explainer Showcase"
                  className="w-full bg-[#0D0B0A] border border-white/20 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#C00000]"
                />
              </div>

              <div>
                <label className="text-[10px] text-white/60 uppercase font-mono-code block mb-1">
                  Video URL (.mp4, YouTube, Vimeo)
                </label>
                <input
                  type="url"
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  placeholder="https://example.com/video.mp4"
                  required
                  className="w-full bg-[#0D0B0A] border border-white/20 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#C00000]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowUrlModalSlot(null)}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-xs font-bold uppercase text-white font-mono-code"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#C00000] hover:bg-[#a00000] text-xs font-bold uppercase text-white font-mono-code flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" /> Save Slot 0{showUrlModalSlot + 1}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
