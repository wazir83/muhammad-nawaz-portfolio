import { ArrowDown, ArrowUpRight, Film, Sparkles, Video, Layers } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useProfilePhoto } from '../utils/photoStorage';
import HeroVideoShowcase from './HeroVideoShowcase';

interface HeroProps {
  onOpenShowreel: () => void;
}

export default function Hero({ onOpenShowreel }: HeroProps) {
  const { photoUrl } = useProfilePhoto();

  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
      aria-label="Hero Section"
    >
      <div className="max-w-6xl mx-auto w-full flex flex-col items-center text-center relative z-10">
        
        {/* Availability Live Badge with Profile Portrait Thumbnail */}
        <div className="flex items-center gap-3 mb-6 bg-white/5 border border-white/10 px-3.5 py-1.5 backdrop-blur-sm">
          <div className="relative w-6 h-6 rounded-full overflow-hidden border border-[#C00000] bg-[#161413] shrink-0">
            <img
              src={photoUrl}
              alt="Muhammad Nawaz"
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#C00000] shadow-[0_0_8px_#C00000] animate-pulse"></div>
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/70">
              {PERSONAL_INFO.availability}
            </span>
          </div>
        </div>

        {/* Hero Title with Kinetic Clean Sans-Serif Typography & Crimson Stroke */}
        <h1 className="font-hero text-5xl sm:text-7xl md:text-8xl lg:text-[96px] font-black tracking-tight uppercase leading-[0.95] mb-6 max-w-5xl text-white">
          TURNING IDEAS <br />
          INTO{' '}
          <span
            className="text-transparent inline-block font-black"
            style={{ WebkitTextStroke: '1.5px #C00000' }}
          >
            MOTION.
          </span>
        </h1>

        {/* Roles Pill Tags */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] uppercase font-bold tracking-widest text-white/80 mb-6 max-w-3xl">
          <span className="px-3 py-1 bg-white/5 border border-white/10 flex items-center gap-1.5">
            <Film className="w-3 h-3 text-[#C00000]" /> 2D ANIMATION
          </span>
          <span className="px-3 py-1 bg-white/5 border border-white/10 flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-[#C00000]" /> MOTION GRAPHICS
          </span>
          <span className="px-3 py-1 bg-white/5 border border-white/10 flex items-center gap-1.5">
            <Video className="w-3 h-3 text-[#C00000]" /> VIDEO EDITING
          </span>
          <span className="px-3 py-1 bg-white/5 border border-white/10 flex items-center gap-1.5">
            <Layers className="w-3 h-3 text-[#C00000]" /> VISUAL STORYTELLING
          </span>
        </div>

        {/* Narrative Description */}
        <p className="text-white/60 max-w-xl text-sm sm:text-base leading-relaxed mb-10 font-sans">
          Professional Animator & Video Editor specializing in 2D Motion Graphics, Visual Storytelling, commercial explainer videos, and high-impact social content. Based at the intersection of creativity and technical precision.
        </p>

        {/* Dual Primary CTA Buttons with Artistic Flair */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md mb-14">
          <button
            onClick={scrollToWork}
            className="w-full sm:w-auto px-7 py-3 bg-[#C00000] hover:bg-[#a00000] text-white text-[11px] font-black italic uppercase tracking-widest flex items-center justify-center gap-2 transition-all group shadow-[0_0_20px_rgba(192,0,0,0.35)]"
          >
            <span>VIEW SELECTED WORK</span>
            <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
          </button>

          <button
            onClick={scrollToContact}
            className="w-full sm:w-auto px-7 py-3 border border-[#C00000] text-[#C00000] hover:bg-[#C00000] hover:text-white text-[11px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all group"
          >
            <span>LET'S WORK TOGETHER</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Interactive Multi-Video Hero Showcase (3 Autoplaying Video Slots with Direct Uploader) */}
        <HeroVideoShowcase onOpenShowreel={onOpenShowreel} />

        {/* Quantitative Credibility Metrics Grid from Artistic Flair */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl mt-12 pt-8 border-t border-white/10 text-left">
          <div className="p-4 border border-white/10 bg-[#161413]">
            <span className="text-[26px] sm:text-[30px] font-black text-white italic block leading-none mb-1">
              0{PERSONAL_INFO.yearsExperience.replace('+', '')}+
            </span>
            <span className="text-[9px] uppercase tracking-widest text-white/40 block">Years Experience</span>
          </div>

          <div className="p-4 border border-white/10 bg-[#161413]">
            <span className="text-[26px] sm:text-[30px] font-black text-white italic block leading-none mb-1">
              {PERSONAL_INFO.completedProjects.replace('+', '')}+
            </span>
            <span className="text-[9px] uppercase tracking-widest text-white/40 block">Projects Delivered</span>
          </div>

          <div className="p-4 border border-white/10 bg-[#161413]">
            <span className="text-[26px] sm:text-[30px] font-black text-white italic block leading-none mb-1">
              0{PERSONAL_INFO.clientsCount.replace('+', '')}+
            </span>
            <span className="text-[9px] uppercase tracking-widest text-white/40 block">Global Clients</span>
          </div>

          <div className="p-4 border border-white/10 bg-[#161413]">
            <span className="text-[26px] sm:text-[30px] font-black text-[#C00000] italic block leading-none mb-1">
              100%
            </span>
            <span className="text-[9px] uppercase tracking-widest text-white/40 block">On-Time Delivery</span>
          </div>
        </div>

      </div>
    </section>
  );
}
