import React, { useEffect, useState, useRef } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Sparkles,
  Film,
  Image as ImageIcon,
  Upload,
  Trash2,
  RotateCcw,
  Check,
  Plus,
} from 'lucide-react';
import { Project } from '../types';
import { PROJECTS } from '../data/portfolioData';
import ProjectVideoPlayer from './ProjectVideoPlayer';
import { useProjectCustomImages } from '../utils/projectImageStorage';
import { useAdminMode } from '../utils/useAdminMode';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (p: Project) => void;
}

export default function ProjectModal({ project, onClose, onSelectProject }: ProjectModalProps) {
  const [activeFrameIndex, setActiveFrameIndex] = useState(0);
  const [mediaMode, setMediaMode] = useState<'video' | 'stills'>('stills');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadFeedback, setUploadFeedback] = useState<string | null>(null);
  const { isAdmin } = useAdminMode();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    customThumbnail,
    customFrames,
    addFrame,
    setThumbnail,
    removeFrame,
    resetImages,
  } = useProjectCustomImages(project?.id);

  // Only user custom uploaded frames are used
  const displayFrames = customFrames || [];

  useEffect(() => {
    setActiveFrameIndex(0);
  }, [project]);

  // Keep activeFrameIndex in bounds if frames change
  useEffect(() => {
    if (activeFrameIndex >= displayFrames.length && displayFrames.length > 0) {
      setActiveFrameIndex(0);
    }
  }, [displayFrames.length, activeFrameIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (!project) return;

      const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
      if (e.key === 'ArrowRight' && currentIndex < PROJECTS.length - 1) {
        onSelectProject(PROJECTS[currentIndex + 1]);
      }
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        onSelectProject(PROJECTS[currentIndex - 1]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, onSelectProject]);

  if (!project) return null;

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject = currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  const currentFrameUrl = displayFrames[activeFrameIndex] || customThumbnail || project.thumbnail;
  const isCurrentFrameCustom = customFrames.includes(currentFrameUrl);
  const isCurrentFrameThumbnail = (customThumbnail || project.thumbnail) === currentFrameUrl;

  const handleFileUpload = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (PNG, JPG, SVG, WebP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result as string;
      await addFrame(dataUrl, true);
      setActiveFrameIndex(0);
      setMediaMode('stills');
      setUploadFeedback('Image uploaded and set as frame!');
      setTimeout(() => setUploadFeedback(null), 3000);
    };
    reader.readAsDataURL(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      handleFileUpload(files[0]);
    }
    // reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto bg-black/90 backdrop-blur-xl animate-in fade-in duration-200">
      {/* Backdrop click to close */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Hidden Global File Input for Still Upload */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileInputChange}
        accept="image/png,image/jpeg,image/jpg,image/webp,image/svg+xml,image/gif"
        className="hidden"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-5xl bg-[#0D0B0A] border border-white/15 shadow-[0_0_70px_rgba(192,0,0,0.35)] overflow-hidden my-auto z-10 text-left">
        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#161413]">
          <div className="flex items-center gap-3">
            <span className="font-hero font-black text-xl text-[#C00000]">{project.number}</span>
            <span className="text-white/20">/</span>
            <span className="font-mono-code text-[11px] uppercase tracking-widest text-white/80 font-bold">
              {project.category}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Prev/Next buttons */}
            <div className="flex items-center gap-1 bg-white/5 p-1 border border-white/10">
              <button
                onClick={() => prevProject && onSelectProject(prevProject)}
                disabled={!prevProject}
                className="p-1 text-white/50 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed"
                title="Previous Project"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => nextProject && onSelectProject(nextProject)}
                disabled={!nextProject}
                className="p-1 text-white/50 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed"
                title="Next Project"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-1.5 bg-white/5 hover:bg-[#C00000] text-white/70 hover:text-white border border-white/10 transition-colors"
              aria-label="Close Project Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="max-h-[80vh] overflow-y-auto p-6 sm:p-8 space-y-8">
          {/* Media View Mode Selector & Upload Control */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-1">
            <div className="flex items-center gap-2 p-1 bg-white/5 border border-white/10">
              <button
                onClick={() => setMediaMode('video')}
                className={`px-3 py-1.5 text-xs font-mono-code font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                  mediaMode === 'video'
                    ? 'bg-[#C00000] text-white shadow-[0_0_12px_rgba(192,0,0,0.6)]'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                <span>VIDEO SHOWCASE</span>
              </button>

              <button
                onClick={() => setMediaMode('stills')}
                className={`px-3 py-1.5 text-xs font-mono-code font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                  mediaMode === 'stills'
                    ? 'bg-[#C00000] text-white shadow-[0_0_12px_rgba(192,0,0,0.6)]'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>STILL FRAMES ({displayFrames.length})</span>
              </button>
            </div>

            {/* Upload Pic Action Button for Owner Only */}
            {isAdmin && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3.5 py-1.5 bg-[#C00000] hover:bg-[#a00000] text-white text-xs font-mono-code font-bold uppercase tracking-wider flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(192,0,0,0.5)] border border-[#C00000]"
                  title="Upload custom high-res picture or frame for this project"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>UPLOAD PIC / STILL</span>
                </button>

                {customFrames.length > 0 && (
                  <button
                    onClick={resetImages}
                    className="px-2.5 py-1.5 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-xs font-mono-code uppercase tracking-wider flex items-center gap-1.5 transition-all border border-white/10"
                    title="Reset custom uploaded images for this project"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">RESET</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Upload Feedback Toast */}
          {isAdmin && uploadFeedback && (
            <div className="p-3 bg-[#C00000]/20 border border-[#C00000] text-white font-mono-code text-xs flex items-center gap-2 animate-in fade-in">
              <Check className="w-4 h-4 text-[#C00000]" />
              <span>{uploadFeedback}</span>
            </div>
          )}

          {/* Main Media Display */}
          {mediaMode === 'video' ? (
            <ProjectVideoPlayer project={project} />
          ) : displayFrames.length === 0 ? (
            /* Empty Still Frames State */
            isAdmin ? (
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`relative aspect-video rounded-none bg-[#12100E] border-2 border-dashed flex flex-col items-center justify-center p-8 text-center cursor-pointer transition-all group ${
                  isDragging
                    ? 'border-[#C00000] bg-[#C00000]/10 scale-[0.99] ring-2 ring-[#C00000]'
                    : 'border-white/20 hover:border-[#C00000] hover:bg-white/[0.03]'
                }`}
              >
                <div className="w-16 h-16 rounded-full bg-white/5 group-hover:bg-[#C00000]/20 flex items-center justify-center text-[#C00000] mb-4 border border-white/10 group-hover:border-[#C00000] transition-all group-hover:scale-110">
                  <Upload className="w-7 h-7" />
                </div>

                <span className="font-display font-black text-xl text-white uppercase tracking-wider mb-2">
                  UPLOAD STILL FRAMES & PICTURES
                </span>
                <p className="font-mono-code text-xs text-white/60 max-w-md mb-6 leading-relaxed">
                  Click here or drag & drop high-resolution styleframes, production stills, or render shots for <span className="text-white font-bold">{project.title}</span>.
                </p>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                  className="px-6 py-3 bg-[#C00000] hover:bg-[#a00000] text-white font-display text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(192,0,0,0.5)] border border-[#C00000]"
                >
                  <Upload className="w-4 h-4" />
                  <span>SELECT IMAGE FROM DEVICE</span>
                </button>
              </div>
            ) : (
              <div className="relative aspect-video rounded-none bg-[#12100E] border border-white/10 flex flex-col items-center justify-center p-8 text-center">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-30 blur-sm"
                />
                <div className="relative z-10 space-y-2">
                  <Film className="w-10 h-10 text-[#C00000] mx-auto mb-2" />
                  <h4 className="font-display font-black text-xl text-white uppercase tracking-wider">
                    {project.title}
                  </h4>
                  <p className="font-mono-code text-xs text-white/60 max-w-md">
                    Switch to Video Showcase to watch the full motion breakdown.
                  </p>
                  <button
                    onClick={() => setMediaMode('video')}
                    className="mt-3 px-4 py-2 bg-[#C00000] text-white font-mono-code text-xs font-bold uppercase tracking-wider"
                  >
                    Watch Video
                  </button>
                </div>
              </div>
            )
          ) : (
            <div className="space-y-4">
              {/* Main Still Frame Display */}
              <div
                onDragOver={isAdmin ? handleDragOver : undefined}
                onDragLeave={isAdmin ? handleDragLeave : undefined}
                onDrop={isAdmin ? handleDrop : undefined}
                className={`relative aspect-video overflow-hidden bg-black border transition-all ${
                  isAdmin && isDragging
                    ? 'border-[#C00000] ring-2 ring-[#C00000] scale-[0.99]'
                    : 'border-white/10'
                }`}
              >
                <img
                  src={currentFrameUrl}
                  alt={`${project.title} - Frame ${activeFrameIndex + 1}`}
                  className="w-full h-full object-cover"
                />

                {/* Drag Overlay for Admin */}
                {isAdmin && isDragging && (
                  <div className="absolute inset-0 bg-[#C00000]/30 backdrop-blur-sm flex flex-col items-center justify-center text-white border-2 border-dashed border-white">
                    <Upload className="w-10 h-10 mb-2 animate-bounce" />
                    <span className="font-mono-code font-bold text-sm tracking-wider uppercase">
                      DROP IMAGE TO UPLOAD FOR THIS PROJECT
                    </span>
                  </div>
                )}

                {/* Top Badge: Frame Counter */}
                <div className="absolute top-3 right-3 flex items-center gap-2">
                  {isAdmin && isCurrentFrameCustom && (
                    <span className="px-2.5 py-1 bg-[#C00000] text-white text-[10px] font-mono-code font-bold uppercase tracking-wider shadow-[0_0_10px_rgba(192,0,0,0.8)]">
                      CUSTOM UPLOAD
                    </span>
                  )}
                  <div className="px-3 py-1 bg-black/80 backdrop-blur-md text-[10px] font-mono-code text-white/80 border border-white/10">
                    FRAME {activeFrameIndex + 1} OF {displayFrames.length}
                  </div>
                </div>

                {/* Bottom Frame Controls Bar for Admin */}
                {isAdmin && (
                  <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-auto">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setThumbnail(currentFrameUrl)}
                        className={`px-3 py-1.5 text-[10px] font-mono-code font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all backdrop-blur-md border ${
                          isCurrentFrameThumbnail
                            ? 'bg-[#C00000] text-white border-[#C00000]'
                            : 'bg-black/80 hover:bg-black text-white/80 hover:text-white border-white/20'
                        }`}
                        title="Use this picture as the main card thumbnail"
                      >
                        <Check className="w-3 h-3" />
                        <span>{isCurrentFrameThumbnail ? 'MAIN THUMBNAIL' : 'SET AS MAIN THUMB'}</span>
                      </button>

                      {isCurrentFrameCustom && (
                        <button
                          onClick={() => removeFrame(currentFrameUrl)}
                          className="px-2.5 py-1.5 bg-black/80 hover:bg-red-950/80 text-red-400 hover:text-red-300 text-[10px] font-mono-code font-bold uppercase tracking-wider flex items-center gap-1.5 border border-red-500/30 transition-all backdrop-blur-md"
                          title="Delete this uploaded picture"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>DELETE</span>
                        </button>
                      )}
                    </div>

                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3 py-1.5 bg-black/80 hover:bg-white/20 text-white text-[10px] font-mono-code font-bold uppercase tracking-wider flex items-center gap-1.5 border border-white/20 transition-all backdrop-blur-md"
                    >
                      <Plus className="w-3 h-3 text-[#C00000]" />
                      <span>ADD ANOTHER PICTURE</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Frame Selector Thumbnails */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono-code text-white/50">
                  <span>SELECT FRAME / STILL ({displayFrames.length} AVAILABLE)</span>
                  {isAdmin && (
                    <span className="text-white/30 hidden sm:inline">CLICK THUMBNAIL OR DRAG IMAGE ANYWHERE</span>
                  )}
                </div>

                <div className="flex items-center gap-3 overflow-x-auto pb-2 pt-1">
                  {displayFrames.map((frame, idx) => {
                    const isCustom = customFrames.includes(frame);
                    return (
                      <button
                        key={idx}
                        onClick={() => setActiveFrameIndex(idx)}
                        className={`relative w-24 h-14 overflow-hidden border transition-all shrink-0 group ${
                          activeFrameIndex === idx
                            ? 'border-[#C00000] shadow-[0_0_14px_rgba(192,0,0,0.7)] scale-105 ring-1 ring-[#C00000]'
                            : 'border-white/10 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={frame} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                        {isCustom && (
                          <div className="absolute top-1 left-1 w-2 h-2 rounded-full bg-[#C00000] shadow-[0_0_6px_#C00000]" />
                        )}
                        <span className="absolute bottom-1 right-1 px-1 bg-black/80 text-[8px] font-mono-code text-white/90">
                          #{idx + 1}
                        </span>
                      </button>
                    );
                  })}

                  {/* Add New Frame Tile - Only visible for Admin */}
                  {isAdmin && (
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="relative w-24 h-14 border border-dashed border-white/20 hover:border-[#C00000] bg-white/5 hover:bg-white/10 flex flex-col items-center justify-center gap-1 text-white/50 hover:text-white transition-all shrink-0"
                      title="Upload picture from device"
                    >
                      <Plus className="w-4 h-4 text-[#C00000]" />
                      <span className="text-[9px] font-mono-code uppercase font-bold">UPLOAD</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Project Title and Metadata Header */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <span className="font-mono-code text-[10px] text-[#C00000] uppercase tracking-widest block mb-1 font-bold">
                {project.role} &bull; {project.year}
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tight">
                {project.title}
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono-code text-xs shrink-0">
              <div className="p-3 bg-[#161413] border border-white/10">
                <span className="text-white/40 text-[10px] block">TIMELINE / DATES</span>
                <span className="text-[#C00000] font-bold text-[11px]">{project.dateRange || project.year}</span>
              </div>
              <div className="p-3 bg-[#161413] border border-white/10">
                <span className="text-white/40 text-[10px] block">CLIENT / BRAND</span>
                <span className="text-white font-bold truncate block">{project.client || 'Commercial'}</span>
              </div>
              <div className="p-3 bg-[#161413] border border-white/10">
                <span className="text-white/40 text-[10px] block">RUNTIME / FORMAT</span>
                <span className="text-white font-bold">{project.duration || '00:45'}</span>
              </div>
              <div className="p-3 bg-[#161413] border border-white/10">
                <span className="text-white/40 text-[10px] block">DELIVERY</span>
                <span className="text-white font-bold">Master 4K / DCI</span>
              </div>
            </div>
          </div>

          {/* External Campaign Link if Available */}
          {project.linkUrl && (
            <div className="p-4 bg-gradient-to-r from-[#E1306C]/10 via-[#C00000]/10 to-transparent border border-[#E1306C]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#E1306C] animate-ping" />
                <span className="font-mono-code text-xs text-white/90 font-bold tracking-wider uppercase">
                  OFFICIAL LIVE REEL / CAMPAIGN AVAILABLE
                </span>
              </div>
              <a
                href={project.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#E1306C] hover:bg-[#c8245c] text-white font-display text-xs font-black tracking-widest uppercase transition-all shadow-[0_0_20px_rgba(225,48,108,0.4)]"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{project.linkLabel || 'OPEN LIVE CAMPAIGN'}</span>
              </a>
            </div>
          )}

          {/* Full Narrative Overview */}
          <div className="space-y-3">
            <h3 className="font-display font-black text-lg text-white uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C00000]" />
              PROJECT OVERVIEW
            </h3>
            <p className="text-sm sm:text-base text-white/70 leading-relaxed font-normal">
              {project.fullDescription}
            </p>
          </div>

          {/* Tools & Tech Stack */}
          <div className="space-y-3 pt-2">
            <span className="font-mono-code text-[10px] text-white/40 uppercase tracking-widest block font-bold">
              SOFTWARE & RIGGING TOOLS USED:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {project.tools.map((t, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 bg-white/5 border border-white/10 text-xs font-mono-code text-white/90"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Navigation */}
        <div className="px-6 py-4 bg-[#161413] border-t border-white/10 flex items-center justify-between">
          <button
            onClick={() => prevProject && onSelectProject(prevProject)}
            disabled={!prevProject}
            className="flex items-center gap-2 text-xs font-mono-code text-white/60 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>PREVIOUS PROJECT</span>
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              onClose();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-5 py-2 bg-[#C00000] text-white font-display text-xs font-black uppercase tracking-widest hover:bg-[#a00000] transition-all shadow-[0_0_15px_rgba(192,0,0,0.4)]"
          >
            REQUEST SIMILAR PROJECT
          </a>

          <button
            onClick={() => nextProject && onSelectProject(nextProject)}
            disabled={!nextProject}
            className="flex items-center gap-2 text-xs font-mono-code text-white/60 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed"
          >
            <span>NEXT PROJECT</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
