import { useState } from 'react';
import { ArrowUpRight, Play, Eye, Sparkles, Filter, Calendar, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { useProjectCustomImages } from '../utils/projectImageStorage';

interface SelectedWorkProps {
  onSelectProject: (project: Project) => void;
}

const CATEGORIES = ['ALL', 'Commercials', 'Motion Graphics', '2D Animation', 'Projection Mapping', 'Video Editing'] as const;

export default function SelectedWork({ onSelectProject }: SelectedWorkProps) {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const { allProjectImages } = useProjectCustomImages();

  const filteredProjects = activeCategory === 'ALL'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <section
      id="work"
      className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5 overflow-hidden"
      aria-label="Selected Motion & Animation Projects"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header Tag */}
        <div className="flex items-center gap-3 mb-12">
          <span className="text-[10px] text-[#C00000] font-bold tracking-[0.3em] uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#C00000] rounded-full" />
            // 04 SELECTED WORK & ARCHIVE
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent" />
        </div>

        {/* Title & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="font-hero text-4xl sm:text-6xl md:text-7xl font-black text-white uppercase tracking-tight leading-none">
              SELECTED{' '}
              <span
                className="text-transparent inline-block font-black"
                style={{ WebkitTextStroke: '1.5px #C00000' }}
              >
                WORK.
              </span>
            </h2>
            <p className="font-sans text-white/60 text-sm sm:text-base mt-2 max-w-xl">
              Major campaign productions, 2D animations, large-scale projection mappings, summit visual packages, and viral edits.
            </p>
          </div>

          {/* Filter Pills from Theme */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#161413] border border-white/10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 text-[10px] font-mono-code tracking-widest uppercase transition-all ${
                  activeCategory === cat
                    ? 'bg-[#C00000] text-white font-bold shadow-[0_0_12px_rgba(192,0,0,0.5)]'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Work Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredProjects.map((project) => {
            return (
              <div
                key={project.id}
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onSelectProject(project)}
                className="group relative bg-[#161413] border border-white/10 hover:border-[#C00000]/60 overflow-hidden cursor-pointer transition-all duration-300 flex flex-col justify-between"
              >
                {/* Media Thumbnail Container */}
                <div className="relative aspect-[16/10] overflow-hidden bg-black border-b border-white/10">
                  <img
                    src={allProjectImages[project.id]?.customThumbnail || project.thumbnail}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-hover:brightness-110"
                  />

                  {/* Crimson Gradient Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B0A] via-transparent to-black/30 opacity-70 group-hover:opacity-50 transition-opacity" />
                  <div className="absolute inset-0 bg-[#C00000]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-screen" />

                  {/* Top Floating Badge Bar */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                    <span className="font-impact text-2xl sm:text-3xl text-white italic drop-shadow-md">
                      {project.number}
                    </span>
                    <span className="px-3 py-1 bg-black/80 backdrop-blur-md border border-white/15 font-mono-code text-[10px] uppercase tracking-widest text-white font-bold">
                      {project.category}
                    </span>
                  </div>

                  {/* Hover Center Action Badge */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-95 group-hover:scale-100 pointer-events-none">
                    <div className="px-5 py-2.5 bg-[#C00000] text-white font-display text-[11px] font-black tracking-widest uppercase flex items-center gap-2 shadow-[0_0_25px_rgba(192,0,0,0.8)]">
                      <Eye className="w-4 h-4" />
                      <span>VIEW PROJECT</span>
                    </div>
                  </div>
                </div>

                {/* Card Meta Content */}
                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono-code text-[#C00000] uppercase tracking-widest font-bold flex items-center gap-1.5">
                        <Calendar className="w-3 h-3 text-[#C00000]" />
                        {project.dateRange || `${project.year}`}
                      </span>
                      <span className="text-[10px] font-mono-code text-white/40 uppercase">
                        {project.duration || project.role}
                      </span>
                    </div>

                    <h3 className="font-display font-black text-2xl sm:text-3xl text-white group-hover:text-[#C00000] transition-colors uppercase tracking-tight mb-3">
                      {project.title}
                    </h3>

                    <p className="text-white/70 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Tools & CTA Footer */}
                  <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    {/* Tool chips */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.tools.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 bg-white/5 border border-white/10 text-white/70 text-[10px] font-mono-code uppercase"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3 self-end sm:self-center">
                      {project.linkUrl && (
                        <a
                          href={project.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-[11px] font-mono-code text-[#E1306C] hover:text-white px-2.5 py-1 bg-[#E1306C]/10 hover:bg-[#E1306C] border border-[#E1306C]/40 transition-all font-bold"
                          title="Open Live Instagram Reel"
                        >
                          <span>REEL</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}

                      <div className="flex items-center gap-1.5 text-[11px] font-mono-code text-white/70 group-hover:text-[#C00000] transition-colors font-bold">
                        <span className="uppercase tracking-wider">VIEW DETAILS</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
