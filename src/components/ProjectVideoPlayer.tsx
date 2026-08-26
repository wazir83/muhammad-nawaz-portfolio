import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Upload, Link as LinkIcon, Film, Check, AlertCircle, RefreshCw } from 'lucide-react';
import { Project } from '../types';
import { getProjectVideoBlob, saveProjectVideoBlob, clearProjectVideo } from '../utils/projectVideoStorage';

interface ProjectVideoPlayerProps {
  project: Project;
  onVideoUrlChange?: (newUrl: string) => void;
}

export default function ProjectVideoPlayer({ project }: ProjectVideoPlayerProps) {
  const [localVideoUrl, setLocalVideoUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [customUrl, setCustomUrl] = useState(project.videoUrl || '');
  const [activeUrl, setActiveUrl] = useState(project.videoUrl || '');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Load custom video blob from IndexedDB for this project if exists
  useEffect(() => {
    let objectUrl: string | null = null;
    let isMounted = true;

    async function loadStoredVideo() {
      try {
        const blob = await getProjectVideoBlob(project.id);
        if (blob && isMounted) {
          objectUrl = URL.createObjectURL(blob);
          setLocalVideoUrl(objectUrl);
          setIsPlaying(true);
        } else if (isMounted) {
          setLocalVideoUrl(null);
        }
      } catch (err) {
        console.error('Error loading stored video blob:', err);
      }
    }

    loadStoredVideo();
    setActiveUrl(project.videoUrl || '');
    setCustomUrl(project.videoUrl || '');

    const handleVideoUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<{ projectId: string }>;
      if (customEvent.detail?.projectId === project.id) {
        loadStoredVideo();
      }
    };

    window.addEventListener('project-video-updated', handleVideoUpdate);

    return () => {
      isMounted = false;
      window.removeEventListener('project-video-updated', handleVideoUpdate);
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [project.id, project.videoUrl]);

  // Handle local video file upload (MP4, MOV, WEBM)
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      await saveProjectVideoBlob(project.id, file);
      const url = URL.createObjectURL(file);
      setLocalVideoUrl(url);
      setIsPlaying(true);
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 3500);
    } catch (err) {
      console.error('Failed to save uploaded video file', err);
    } finally {
      setIsUploading(false);
    }
  };

  const handleClearLocalVideo = async () => {
    await clearProjectVideo(project.id);
    setLocalVideoUrl(null);
    setIsPlaying(false);
  };

  const handleSaveCustomUrl = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveUrl(customUrl.trim());
    setShowUrlInput(false);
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

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      setDuration(videoRef.current.duration || 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs)) return '00:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Convert standard YouTube or Vimeo URL to Embed URL
  const getEmbedUrl = (url: string): string | null => {
    if (!url) return null;
    // YouTube
    const ytMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    if (ytMatch && ytMatch[1]) {
      return `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0&modestbranding=1`;
    }
    // Vimeo
    const vimeoMatch = url.match(/vimeo\.com\/(?:channels\/(?:\w+\/)?|groups\/(?:[^\/]*)\/videos\/|album\/(?:\d+)\/video\/|)(\d+)/);
    if (vimeoMatch && vimeoMatch[1]) {
      return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1&color=C00000`;
    }
    return null;
  };

  const embedUrl = activeUrl ? getEmbedUrl(activeUrl) : null;
  const isDirectVideo = !!localVideoUrl || (activeUrl && (activeUrl.endsWith('.mp4') || activeUrl.endsWith('.webm') || activeUrl.includes('blob:')));

  return (
    <div className="space-y-3" ref={containerRef}>
      {/* Hidden file input for uploading videos directly from device */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept="video/mp4,video/webm,video/quicktime,video/mov,video/*"
        className="hidden"
      />

      {/* Main Video Frame */}
      <div className="relative aspect-video w-full bg-black border border-white/15 overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.9)] group">
        
        {/* State 1: Local or Direct Video Source */}
        {(localVideoUrl || isDirectVideo) ? (
          <div className="relative w-full h-full bg-black flex items-center justify-center">
            <video
              ref={videoRef}
              src={localVideoUrl || activeUrl}
              className="w-full h-full object-contain"
              playsInline
              autoPlay
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleTimeUpdate}
              onEnded={() => setIsPlaying(false)}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onClick={togglePlay}
            />

            {/* Top Video Status Overlay */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
              <div className="flex items-center gap-2 px-3 py-1 bg-black/80 backdrop-blur-md border border-[#C00000]/40 text-[#C00000] text-[10px] font-mono-code font-bold">
                <span className="w-2 h-2 rounded-full bg-[#C00000] animate-pulse" />
                <span>4K MASTER PROJECTION PLAYBACK</span>
              </div>
              {localVideoUrl && (
                <div className="px-2.5 py-1 bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 text-[10px] font-mono-code font-bold">
                  LOCAL ATTACHED VIDEO
                </div>
              )}
            </div>

            {/* Bottom Custom Playback Bar */}
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black via-black/80 to-transparent flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              {/* Progress Slider */}
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-1 bg-white/20 accent-[#C00000] cursor-pointer hover:h-1.5 transition-all"
              />

              <div className="flex items-center justify-between text-xs text-white/90">
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className="p-1.5 bg-[#C00000] text-white hover:bg-[#a00000] transition-colors"
                    title={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  </button>

                  <button
                    onClick={toggleMute}
                    className="p-1 text-white/70 hover:text-white transition-colors"
                    title={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4 text-[#C00000]" /> : <Volume2 className="w-4 h-4" />}
                  </button>

                  <span className="font-mono-code text-[11px] text-white/70">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={toggleFullscreen}
                    className="p-1 text-white/70 hover:text-white transition-colors"
                    title="Fullscreen"
                  >
                    <Maximize className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : embedUrl ? (
          /* State 2: YouTube / Vimeo Iframe Embed */
          <div className="w-full h-full relative">
            <iframe
              src={embedUrl}
              title={project.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        ) : (
          /* State 3: No video yet - Interactive Dropzone & Player Prompt */
          <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#181412] to-black">
            <img
              src={project.thumbnail}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover opacity-20 filter blur-xs"
            />
            <div className="absolute inset-0 bg-black/60" />

            <div className="relative z-10 max-w-md space-y-4">
              <div className="w-14 h-14 mx-auto bg-[#C00000]/20 border border-[#C00000] flex items-center justify-center text-[#C00000] shadow-[0_0_30px_rgba(192,0,0,0.5)]">
                <Film className="w-7 h-7" />
              </div>

              <div>
                <h4 className="font-display font-black text-lg text-white uppercase tracking-wider">
                  PROJECT VIDEO SHOWCASE
                </h4>
                <p className="text-xs text-white/60 font-sans mt-1">
                  Upload your video file directly from your computer or link a YouTube / Vimeo URL to play inside this project viewer.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className="px-4 py-2.5 bg-[#C00000] hover:bg-[#a00000] text-white font-display text-xs font-black tracking-widest uppercase flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(192,0,0,0.4)]"
                >
                  <Upload className="w-4 h-4" />
                  <span>{isUploading ? 'ATTACHING VIDEO...' : 'UPLOAD VIDEO FILE (.MP4)'}</span>
                </button>

                <button
                  onClick={() => setShowUrlInput(!showUrlInput)}
                  className="px-4 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-display text-xs font-black tracking-widest uppercase flex items-center gap-2 transition-all"
                >
                  <LinkIcon className="w-4 h-4" />
                  <span>PASTE VIDEO URL</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Upload confirmation notification */}
      {uploadSuccess && (
        <div className="p-3 bg-emerald-950/90 border border-emerald-500/50 text-emerald-300 text-xs font-mono-code flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Video file attached successfully and ready to play!</span>
        </div>
      )}

      {/* Video Source Utility Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-[#161413] border border-white/10 text-xs font-mono-code">
        <div className="flex items-center gap-2 text-white/70">
          <Film className="w-3.5 h-3.5 text-[#C00000]" />
          <span>VIDEO SOURCE:</span>
          <span className="text-white font-bold">
            {localVideoUrl ? 'Attached Local Video' : activeUrl ? 'External Stream' : 'None Set'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {localVideoUrl && (
            <button
              onClick={handleClearLocalVideo}
              className="px-2.5 py-1 bg-red-950/60 border border-red-500/30 text-red-300 hover:text-white text-[11px] font-bold transition-colors"
            >
              REMOVE ATTACHED VIDEO
            </button>
          )}

          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[11px] flex items-center gap-1.5 transition-colors font-bold"
          >
            <Upload className="w-3 h-3 text-[#C00000]" />
            <span>{localVideoUrl ? 'CHANGE VIDEO' : 'UPLOAD MP4'}</span>
          </button>

          <button
            onClick={() => setShowUrlInput(!showUrlInput)}
            className="px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[11px] flex items-center gap-1.5 transition-colors font-bold"
          >
            <LinkIcon className="w-3 h-3 text-[#C00000]" />
            <span>{showUrlInput ? 'CLOSE URL' : 'SET URL'}</span>
          </button>
        </div>
      </div>

      {/* URL Input Dropdown Form */}
      {showUrlInput && (
        <form onSubmit={handleSaveCustomUrl} className="p-4 bg-[#1b1816] border border-[#C00000]/40 space-y-3 animate-in fade-in">
          <div className="flex items-center gap-2 text-xs text-white font-display font-bold uppercase tracking-wider">
            <LinkIcon className="w-3.5 h-3.5 text-[#C00000]" />
            <span>ENTER YOUTUBE / VIMEO / DIRECT MP4 URL</span>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=... or direct .mp4 link"
              className="flex-1 px-3 py-2 bg-black border border-white/20 text-white text-xs font-mono-code focus:outline-none focus:border-[#C00000]"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-[#C00000] text-white font-display text-xs font-black uppercase tracking-wider hover:bg-[#a00000] transition-colors shrink-0"
            >
              APPLY URL
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
