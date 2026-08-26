import { Briefcase, Calendar, MapPin, Check } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolioData';

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5 overflow-hidden"
      aria-label="Professional Experience"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-12">
          <span className="text-[10px] text-[#C00000] font-bold tracking-[0.3em] uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#C00000] rounded-full" />
            // 02 CAREER TIMELINE
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent" />
        </div>

        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <h2 className="font-hero text-4xl sm:text-6xl md:text-7xl font-black text-white uppercase tracking-tight leading-none">
              WORK{' '}
              <span
                className="text-transparent inline-block font-black"
                style={{ WebkitTextStroke: '1.5px #C00000' }}
              >
                EXPERIENCE.
              </span>
            </h2>
            <p className="font-sans text-white/60 text-sm sm:text-base mt-2 max-w-xl">
              A track record of high-performance animation and motion design across agencies, digital startups, and international creators.
            </p>
          </div>
          <div className="font-mono-code text-[11px] text-white/40 uppercase tracking-widest">
            [ 2024 — PRESENT // 2+ YEARS ]
          </div>
        </div>

        {/* Editorial Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-8 before:absolute before:left-2 sm:before:left-3.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/10">
          
          {EXPERIENCE_DATA.map((item, index) => (
            <div
              key={item.id}
              className="relative group transition-all duration-300"
            >
              {/* Timeline Indicator Node */}
              <div className="absolute -left-[27px] sm:-left-[35px] top-4 w-3 h-3 bg-[#C00000] shadow-[0_0_8px_#C00000] group-hover:scale-125 transition-transform duration-300" />

              {/* Experience Card */}
              <div className="bg-[#161413] border border-white/10 border-l-4 border-l-[#C00000] p-6 sm:p-8 hover:border-white/20 transition-all duration-300">
                
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10 mb-5">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Briefcase className="w-4 h-4 text-[#C00000]" />
                      <h3 className="font-display font-black text-xl sm:text-2xl text-white tracking-wide uppercase">
                        {item.role}
                      </h3>
                    </div>
                    <div className="font-sans font-bold text-sm sm:text-base text-[#C00000]">
                      {item.organization}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono-code text-white/70">
                    <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1 border border-white/10">
                      <Calendar className="w-3.5 h-3.5 text-[#C00000]" />
                      {item.period}
                    </span>
                    <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1 border border-white/10">
                      <MapPin className="w-3.5 h-3.5 text-white/40" />
                      {item.location}
                    </span>
                  </div>
                </div>

                {/* Narrative description */}
                <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                  {item.description}
                </p>

                {/* Key Responsibilities */}
                <div className="space-y-2.5 mb-6">
                  <span className="text-[10px] font-mono-code text-white/40 uppercase tracking-widest block font-bold">
                    KEY RESPONSIBILITIES & ACCOMPLISHMENTS:
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {item.responsibilities.map((resp, rIdx) => (
                      <div key={rIdx} className="flex items-start gap-2.5 text-xs text-white/80 p-2.5 bg-white/5 border border-white/5">
                        <Check className="w-3.5 h-3.5 text-[#C00000] shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills tags */}
                <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/10">
                  <span className="text-[10px] font-mono-code text-white/40 uppercase mr-1">STACK:</span>
                  {item.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 bg-white/5 border border-white/10 text-white/60 text-[10px] font-mono-code uppercase font-semibold"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
