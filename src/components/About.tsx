import { CheckCircle2, Award, Sparkles, Compass, Target } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import ProfilePortrait from './ProfilePortrait';

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5 overflow-hidden"
      aria-label="About Muhammad Nawaz"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header with Editorial Tag */}
        <div className="flex items-center gap-3 mb-12">
          <span className="text-[10px] text-[#C00000] font-bold tracking-[0.3em] uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#C00000] rounded-full" />
            // 01 BACKGROUND & PHILOSOPHY
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent" />
        </div>

        {/* Section Title */}
        <h2 className="font-hero text-4xl sm:text-6xl md:text-7xl font-black text-white uppercase tracking-tight mb-14">
          ABOUT{' '}
          <span
            className="text-transparent inline-block font-black"
            style={{ WebkitTextStroke: '1.5px #C00000' }}
          >
            ME.
          </span>
        </h2>

        {/* Split Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT COLUMN: Profile Portrait & Core Metadata */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Embedded Profile Portrait with Adobe Ps badge & HUD crosshairs */}
            <ProfilePortrait variant="about" />

            {/* Core Manifesto Card */}
            <div className="relative p-6 bg-[#161413] border border-white/10 border-l-4 border-l-[#C00000]">
              <div className="text-[10px] text-[#C00000] font-bold tracking-[0.2em] uppercase mb-3">
                // CORE MANIFESTO
              </div>

              <blockquote className="font-display font-bold text-lg sm:text-xl text-white leading-snug tracking-normal mb-4">
                “{PERSONAL_INFO.shortBio}”
              </blockquote>

              <p className="text-xs font-sans text-white/60 leading-relaxed">
                Whether it's a 15-second viral hook or a comprehensive 2D product explainer, I build motion that captures eyeballs, communicates complex ideas effortlessly, and leaves a memorable emotional imprint.
              </p>
            </div>

            {/* Metadata Grid Block */}
            <div className="grid grid-cols-2 gap-3 font-mono-code text-xs">
              <div className="p-4 bg-[#161413] border border-white/10">
                <span className="text-white/40 text-[9px] uppercase tracking-widest block mb-1">ROLE</span>
                <span className="text-white font-bold text-xs">Lead Animator & Motion Designer</span>
              </div>

              <div className="p-4 bg-[#161413] border border-white/10">
                <span className="text-white/40 text-[9px] uppercase tracking-widest block mb-1">LOCATION</span>
                <span className="text-white font-bold text-xs">Islamabad / Worldwide Remote</span>
              </div>

              <div className="p-4 bg-[#161413] border border-white/10">
                <span className="text-white/40 text-[9px] uppercase tracking-widest block mb-1">SPECIALIZATION</span>
                <span className="text-[#C00000] font-bold text-xs">2D Animation & Kinetic Motion</span>
              </div>

              <div className="p-4 bg-[#161413] border border-white/10">
                <span className="text-white/40 text-[9px] uppercase tracking-widest block mb-1">AVAILABILITY</span>
                <span className="text-white font-bold text-xs flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C00000] animate-pulse" />
                  Open for Projects
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: In-depth Biography & What Sets Work Apart */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="p-6 sm:p-8 bg-[#161413] border border-white/10 space-y-4 text-sm sm:text-base text-white/70 font-normal leading-relaxed">
              <p>
                Hello, I'm <strong className="text-white font-semibold">Muhammad Nawaz</strong>. Over the past 2+ years, I have dedicated myself to mastering the craft of visual motion. My work spans across high-velocity 2D character animations, kinetic identity systems, broadcast-level commercial video editing, and modern AI-augmented motion pipelines.
              </p>
              
              <p className="text-white/60">
                At <strong className="text-white">Movingstone Digital</strong> and through independent client engagements, I collaborate with digital agencies, technology innovators, content creators, and brand directors to translate intricate products into compelling narrative films.
              </p>
            </div>

            {/* What Makes My Work Different Section */}
            <div className="space-y-4">
              <div className="text-[10px] text-[#C00000] font-bold tracking-[0.3em] uppercase flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#C00000]" />
                // WHAT MAKES MY WORK DIFFERENT
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 bg-[#161413] border border-white/10 hover:border-[#C00000]/60 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-4 h-4 text-[#C00000]" />
                    <h4 className="font-bold text-xs text-white uppercase tracking-wider">Kinetic Precision</h4>
                  </div>
                  <p className="text-xs text-white/50 leading-relaxed">
                    Custom velocity easing curves and frame-by-frame scrutiny—no robotic or floaty motion presets.
                  </p>
                </div>

                <div className="p-4 bg-[#161413] border border-white/10 hover:border-[#C00000]/60 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <Compass className="w-4 h-4 text-[#C00000]" />
                    <h4 className="font-bold text-xs text-white uppercase tracking-wider">Narrative-Driven Pacing</h4>
                  </div>
                  <p className="text-xs text-white/50 leading-relaxed">
                    Every cut, wipe, and character motion is anchored directly in the psychological rhythm of the story.
                  </p>
                </div>

                <div className="p-4 bg-[#161413] border border-white/10 hover:border-[#C00000]/60 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="w-4 h-4 text-[#C00000]" />
                    <h4 className="font-bold text-xs text-white uppercase tracking-wider">Audio-Visual Sync</h4>
                  </div>
                  <p className="text-xs text-white/50 leading-relaxed">
                    Multi-layer foley sound design, whooshes, and sub-bass impacts mixed directly into the animation.
                  </p>
                </div>

                <div className="p-4 bg-[#161413] border border-white/10 hover:border-[#C00000]/60 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-4 h-4 text-[#C00000]" />
                    <h4 className="font-bold text-xs text-white uppercase tracking-wider">Modular Pipelines</h4>
                  </div>
                  <p className="text-xs text-white/50 leading-relaxed">
                    Clean Illustrator vector rigging and Premiere MOGRTs for rapid iteration and format adaptability.
                  </p>
                </div>
              </div>
            </div>

            {/* Types of Clients Handled Callout */}
            <div className="p-5 bg-[#C00000] text-white">
              <span className="font-mono-code text-[10px] uppercase tracking-widest text-white/80 font-bold block mb-1">
                CURRENT FOCUS & CLIENT ROSTER
              </span>
              <p className="text-xs sm:text-sm font-semibold leading-relaxed">
                SaaS & Fintech Product Explainers &bull; YouTube Creator Networks &bull; Commercial Brand Spot Teasers &bull; E-commerce Motion Advertisements &bull; Broadcast Motion Packages.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
