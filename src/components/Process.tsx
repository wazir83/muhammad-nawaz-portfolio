import { useState, type ReactNode } from 'react';
import { Search, Map, Palette, Film, Sliders, CheckCircle, Clock, ChevronRight } from 'lucide-react';
import { PROCESS_DATA } from '../data/portfolioData';

const STEP_ICONS: Record<string, ReactNode> = {
  '01': <Search className="w-5 h-5" />,
  '02': <Map className="w-5 h-5" />,
  '03': <Palette className="w-5 h-5" />,
  '04': <Film className="w-5 h-5" />,
  '05': <Sliders className="w-5 h-5" />,
  '06': <CheckCircle className="w-5 h-5" />,
};

export default function Process() {
  const [activeStep, setActiveStep] = useState<string>('01');

  return (
    <section
      id="process"
      className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5 overflow-hidden"
      aria-label="Creative Process and Workflow"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header Tag */}
        <div className="flex items-center gap-3 mb-12">
          <span className="text-[10px] text-[#C00000] font-bold tracking-[0.3em] uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#C00000] rounded-full" />
            // 07 PRODUCTION METHODOLOGY
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent" />
        </div>

        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <h2 className="font-hero text-4xl sm:text-6xl md:text-7xl font-black text-white uppercase tracking-tight leading-none">
              THE CREATIVE{' '}
              <span
                className="text-transparent inline-block font-black"
                style={{ WebkitTextStroke: '1.5px #C00000' }}
              >
                PROCESS.
              </span>
            </h2>
            <p className="font-sans text-white/60 text-sm sm:text-base mt-2 max-w-xl">
              A structured 6-stage workflow engineered to guarantee visual precision, rapid feedback cycles, and zero timeline surprises.
            </p>
          </div>
          <div className="font-mono-code text-[11px] text-white/40 uppercase tracking-widest">
            [ 01 DISCOVER → 06 DELIVER ]
          </div>
        </div>

        {/* Interactive Vertical Timeline Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Step Selector List (6 Steps) */}
          <div className="lg:col-span-5 space-y-2.5">
            {PROCESS_DATA.map((step) => {
              const isSelected = activeStep === step.number;
              return (
                <div
                  key={step.number}
                  onClick={() => setActiveStep(step.number)}
                  onMouseEnter={() => setActiveStep(step.number)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setActiveStep(step.number)}
                  className={`group relative p-4 sm:p-5 border transition-all duration-200 cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#161413] border-white/20 border-l-4 border-l-[#C00000] translate-x-1.5'
                      : 'bg-[#161413]/50 border-white/5 hover:border-white/15 hover:bg-[#161413]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-impact text-2xl italic transition-colors ${
                        isSelected ? 'text-[#C00000]' : 'text-white/30 group-hover:text-white/60'
                      }`}
                    >
                      {step.number}
                    </span>
                    <div>
                      <span className="font-mono-code text-[9px] text-[#C00000] uppercase tracking-widest block font-bold">
                        STAGE {step.number} &bull; {step.phase}
                      </span>
                      <h3 className="font-display font-black text-sm sm:text-base text-white uppercase tracking-wide">
                        {step.title}
                      </h3>
                    </div>
                  </div>

                  <div
                    className={`w-8 h-8 flex items-center justify-center transition-all ${
                      isSelected
                        ? 'bg-[#C00000] text-white'
                        : 'bg-white/5 text-white/40 group-hover:text-white'
                    }`}
                  >
                    {STEP_ICONS[step.number] || <ChevronRight className="w-4 h-4" />}
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT: Active Step Deep Dive Detail View */}
          <div className="lg:col-span-7 sticky top-28">
            {(() => {
              const current = PROCESS_DATA.find((s) => s.number === activeStep) || PROCESS_DATA[0];
              return (
                <div className="p-8 sm:p-10 bg-[#161413] border border-white/10 border-t-4 border-t-[#C00000] animate-in fade-in zoom-in-95 duration-200 text-left">
                  
                  {/* Top Badge */}
                  <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
                    <div className="flex items-center gap-3">
                      <span className="font-impact text-4xl sm:text-5xl text-[#C00000] italic">
                        {current.number}
                      </span>
                      <div>
                        <span className="font-mono-code text-[10px] text-[#C00000] tracking-widest uppercase font-bold block">
                          PHASE: {current.phase}
                        </span>
                        <h3 className="font-display font-black text-xl sm:text-2xl text-white uppercase">
                          {current.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 text-xs font-mono-code text-white/80">
                      <Clock className="w-3.5 h-3.5 text-[#C00000]" />
                      <span>{current.timelineEst}</span>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-8 font-normal">
                    {current.description}
                  </p>

                  {/* Step Deliverables/Key Actions */}
                  <div className="space-y-3 mb-8">
                    <span className="font-mono-code text-[10px] text-white/40 uppercase tracking-widest block font-bold">
                      KEY ACTIONS & DELIVERABLES IN THIS STAGE:
                    </span>
                    <div className="space-y-2">
                      {current.details.map((detail, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-3.5 bg-white/5 border border-white/5"
                        >
                          <div className="w-5 h-5 bg-[#C00000] text-white flex items-center justify-center font-mono-code text-xs shrink-0 mt-0.5 font-bold">
                            {idx + 1}
                          </div>
                          <span className="text-xs sm:text-sm text-white/90 font-normal">
                            {detail}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Assurance */}
                  <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono-code text-white/50">
                    <span>
                      Client approval required before proceeding to next phase
                    </span>
                    <span className="text-[#C00000] font-bold uppercase tracking-wider">100% COLLABORATIVE</span>
                  </div>

                </div>
              );
            })()}
          </div>

        </div>

      </div>
    </section>
  );
}
