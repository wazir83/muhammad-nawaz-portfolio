import type { ReactNode } from 'react';
import { Check, Sparkles, Film, Video, PenTool } from 'lucide-react';
import { SKILLS_DATA, TOOLS_DATA } from '../data/portfolioData';

const SKILL_ICONS: Record<string, ReactNode> = {
  ANIMATION: <Film className="w-4 h-4 text-[#C00000]" />,
  'VIDEO & POST-PRODUCTION': <Video className="w-4 h-4 text-[#C00000]" />,
  'DESIGN & VISUAL STORY': <PenTool className="w-4 h-4 text-[#C00000]" />,
};

export default function SkillsTools() {
  return (
    <section
      id="skills"
      className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5 overflow-hidden"
      aria-label="Skills and Production Tools"
    >
      <div className="max-w-7xl mx-auto space-y-20">
        
        {/* SKILLS SECTION */}
        <div>
          {/* Section Tag */}
          <div className="flex items-center gap-3 mb-12">
            <span className="text-[10px] text-[#C00000] font-bold tracking-[0.3em] uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#C00000] rounded-full" />
              // 05 TECHNICAL CAPABILITIES
            </span>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent" />
          </div>

          {/* Title */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div>
              <h2 className="font-hero text-4xl sm:text-6xl md:text-7xl font-black text-white uppercase tracking-tight leading-none">
                SKILLS &{' '}
                <span
                  className="text-transparent inline-block font-black"
                  style={{ WebkitTextStroke: '1.5px #C00000' }}
                >
                  EXPERTISE.
                </span>
              </h2>
              <p className="font-sans text-white/60 text-sm sm:text-base mt-2 max-w-xl">
                Disciplines refined over years of hands-on production in agency and commercial motion pipelines.
              </p>
            </div>
            <div className="font-mono-code text-[11px] text-white/40 uppercase tracking-widest">
              [ 03 CORE DOMAINS ]
            </div>
          </div>

          {/* Categorized Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SKILLS_DATA.map((cat, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 bg-[#161413] border border-white/10 hover:border-[#C00000]/60 border-l-4 border-l-[#C00000] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 bg-white/5 border border-white/10">
                        {SKILL_ICONS[cat.category] || <Sparkles className="w-4 h-4 text-[#C00000]" />}
                      </div>
                      <h3 className="font-display font-black text-lg text-white tracking-wider uppercase">
                        {cat.category}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs text-white/60 leading-relaxed mb-6 font-normal">
                    {cat.description}
                  </p>

                  {/* Skills List */}
                  <div className="space-y-2.5">
                    {cat.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-3 bg-white/5 border border-white/5 hover:border-white/20 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-sans font-bold text-sm text-white">
                            {skill.name}
                          </span>
                          <span className="px-2 py-0.5 text-[9px] font-mono-code font-bold uppercase bg-[#C00000] text-white">
                            {skill.level}
                          </span>
                        </div>
                        <div className="text-[11px] font-mono-code text-white/50">
                          {skill.focus}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SOFTWARE & TOOLS SECTION */}
        <div className="pt-12 border-t border-white/5">
          <div className="flex items-center gap-3 mb-10">
            <span className="text-[10px] text-[#C00000] font-bold tracking-[0.3em] uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#C00000] rounded-full" />
              // 06 SOFTWARE & WORKFLOW STACK
            </span>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h3 className="font-hero text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
                PRODUCTION{' '}
                <span
                  className="text-transparent inline-block font-black"
                  style={{ WebkitTextStroke: '1.5px #C00000' }}
                >
                  TOOLS.
                </span>
              </h3>
              <p className="font-sans text-white/60 text-xs sm:text-sm mt-1 max-w-lg">
                Industry-standard toolset combined with specialized rigging plugins and next-generation generative AI workflows.
              </p>
            </div>
            <span className="text-[11px] font-mono-code text-white/40 uppercase tracking-widest">[ 08 PRIMARY TOOLS ]</span>
          </div>

          {/* Tools Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TOOLS_DATA.map((tool, tIdx) => (
              <div
                key={tIdx}
                className="group relative p-5 bg-[#161413] border border-white/10 hover:border-[#C00000]/60 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2 py-0.5 text-[9px] font-mono-code uppercase font-bold bg-white/5 border border-white/10 text-white/70">
                      {tool.badge}
                    </span>
                    <span className="font-mono-code text-[11px] text-white/30">
                      #{String(tIdx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h4 className="font-display font-black text-base text-white group-hover:text-[#C00000] transition-colors uppercase mb-1">
                    {tool.name}
                  </h4>
                  <div className="font-mono-code text-[11px] text-[#C00000] mb-2 font-semibold">
                    {tool.category}
                  </div>
                  <p className="text-xs text-white/50 leading-relaxed font-normal">
                    {tool.purpose}
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-mono-code text-white/50">
                  <span className="flex items-center gap-1.5 text-white/80">
                    <Check className="w-3.5 h-3.5 text-[#C00000]" /> Production-Ready
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
