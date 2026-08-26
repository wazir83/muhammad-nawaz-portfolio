import type { ReactNode } from 'react';
import { ArrowUpRight, Film, Zap, Scissors, Smartphone, Sparkles, Cpu } from 'lucide-react';
import { SERVICES_DATA } from '../data/portfolioData';

const ICONS_MAP: Record<string, ReactNode> = {
  Film: <Film className="w-5 h-5 text-red-500" />,
  Zap: <Zap className="w-5 h-5 text-red-500" />,
  Scissors: <Scissors className="w-5 h-5 text-red-500" />,
  Smartphone: <Smartphone className="w-5 h-5 text-red-500" />,
  Sparkles: <Sparkles className="w-5 h-5 text-red-500" />,
  Cpu: <Cpu className="w-5 h-5 text-red-500" />,
};

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  return (
    <section
      id="services"
      className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5 overflow-hidden"
      aria-label="Services and Capabilities"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Header Tag */}
        <div className="flex items-center gap-3 mb-12">
          <span className="text-[10px] text-[#C00000] font-bold tracking-[0.3em] uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#C00000] rounded-full" />
            // 03 CAPABILITIES & ARSENAL
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent" />
        </div>

        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <h2 className="font-hero text-4xl sm:text-6xl md:text-7xl font-black text-white uppercase tracking-tight leading-none">
              WHAT{' '}
              <span
                className="text-transparent inline-block font-black"
                style={{ WebkitTextStroke: '1.5px #C00000' }}
              >
                I DO.
              </span>
            </h2>
            <p className="font-sans text-white/60 text-sm sm:text-base mt-2 max-w-xl">
              End-to-end motion design and video editing services designed to give your brand an unmistakable visual presence.
            </p>
          </div>
          <div className="font-mono-code text-[11px] text-white/40 uppercase tracking-widest">
            [ 06 CORE DISCIPLINES ]
          </div>
        </div>

        {/* Clean Editorial Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.number}
              onClick={() => onSelectService(service.title)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onSelectService(service.title)}
              className="group relative p-7 bg-[#161413] border border-white/10 hover:border-[#C00000]/60 border-l-4 border-l-[#C00000] transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              <div>
                {/* Number & Icon header */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-impact text-3xl text-white/40 group-hover:text-[#C00000] italic transition-colors">
                    {service.number}
                  </span>
                  <div className="p-2.5 bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                    {ICONS_MAP[service.iconName] || <Film className="w-5 h-5 text-[#C00000]" />}
                  </div>
                </div>

                {/* Service Title & Tagline */}
                <h3 className="font-display font-black text-2xl text-white group-hover:text-[#C00000] transition-colors uppercase tracking-tight mb-1">
                  {service.title}
                </h3>
                <p className="font-mono-code text-[11px] text-[#C00000] tracking-wide mb-4 uppercase font-semibold">
                  {service.tagline}
                </p>

                {/* Description */}
                <p className="text-white/60 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                  {service.description}
                </p>

                {/* Deliverables checklist */}
                <div className="space-y-1.5 mb-6 pt-4 border-t border-white/10">
                  <span className="text-[9px] font-mono-code text-white/40 uppercase tracking-widest block font-bold">
                    DELIVERABLES:
                  </span>
                  {service.deliverables.map((item, dIdx) => (
                    <div key={dIdx} className="text-xs text-white/80 flex items-center gap-2">
                      <span className="w-1 h-1 bg-[#C00000]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Trigger Action */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-mono-code text-white/50 group-hover:text-white transition-colors">
                <span className="tracking-widest uppercase font-bold">INQUIRE ABOUT THIS DISCIPLINE</span>
                <div className="w-6 h-6 bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#C00000] group-hover:text-white transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
