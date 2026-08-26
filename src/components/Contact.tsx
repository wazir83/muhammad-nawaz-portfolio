import { useState } from 'react';
import { Mail, MapPin, Copy, Check, ArrowUpRight, MessageSquare, Clock, Globe } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { useProfilePhoto } from '../utils/photoStorage';

interface ContactProps {
  initialService?: string;
  onToast: (msg: string) => void;
}

export default function Contact({ onToast }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const { photoUrl } = useProfilePhoto();

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    onToast('Email copied to clipboard!');
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5 overflow-hidden"
      aria-label="Contact Muhammad Nawaz"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Header Tag */}
        <div className="flex items-center gap-3 mb-12">
          <span className="text-[10px] text-[#C00000] font-bold tracking-[0.3em] uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#C00000] rounded-full" />
            // 08 GET IN TOUCH
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent" />
        </div>

        {/* Section Headline */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-hero text-4xl sm:text-6xl md:text-7xl font-black text-white uppercase tracking-tight leading-[0.95]">
            LET'S CREATE <br />
            <span
              className="text-transparent inline-block font-black"
              style={{ WebkitTextStroke: '1.5px #C00000' }}
            >
              SOMETHING GREAT.
            </span>
          </h2>
          <p className="font-sans text-white/60 text-base sm:text-lg max-w-xl mx-auto font-normal">
            Have a project, campaign or idea in mind? Reach out directly via email, phone, or any of the platforms below.
          </p>
        </div>

        {/* Direct Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* Main Direct Email Card (Spans 7 cols on desktop) */}
          <div className="md:col-span-7 p-8 sm:p-10 bg-[#161413] border border-white/10 border-l-4 border-l-[#C00000] text-left flex flex-col justify-between">
            <div>
              {/* Creator Profile Badge */}
              <div className="flex items-center gap-4 pb-6 mb-6 border-b border-white/10">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#C00000] bg-[#0D0B0A] shrink-0 shadow-[0_0_20px_rgba(192,0,0,0.4)]">
                  {photoUrl ? (
                    <img
                      src={photoUrl}
                      alt={PERSONAL_INFO.name}
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <svg viewBox="0 0 100 100" className="w-full h-full object-cover">
                      <rect width="100" height="100" fill="#120e0d" />
                      <circle cx="85" cy="50" r="40" fill="#C00000" opacity="0.3" />
                      <path d="M10,100 L30,65 L50,75 L70,65 L90,100 Z" fill="#383432" />
                      <polygon points="40,70 50,85 60,70 50,68" fill="#111111" />
                      <rect x="42" y="48" width="16" height="20" fill="#c49372" />
                      <ellipse cx="50" cy="38" rx="16" ry="20" fill="#d8a482" />
                      <path d="M32,32 Q50,14 68,32 Q62,20 50,18 Q38,20 32,32 Z" fill="#1a1514" />
                      <path d="M36,36 Q38,55 50,57 Q62,55 64,36 Q60,50 50,52 Q40,50 36,36 Z" fill="#1a1514" />
                      <path d="M42,44 Q50,47 58,44 Q50,43 42,44 Z" fill="#1a1514" />
                      <circle cx="44" cy="35" r="1.8" fill="#111" />
                      <circle cx="56" cy="35" r="1.8" fill="#111" />
                    </svg>
                  )}
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-[#0D0B0A]" />
                </div>
                <div>
                  <h4 className="font-display font-black text-white text-lg sm:text-xl uppercase leading-tight">
                    {PERSONAL_INFO.name}
                  </h4>
                  <span className="text-xs font-mono-code text-white/50 uppercase tracking-widest block mt-0.5">
                    Lead Motion Designer & Animator
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <span className="font-mono-code text-[11px] text-[#C00000] uppercase tracking-widest font-bold flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#C00000]" />
                  DIRECT INBOX
                </span>
                <span className="px-2.5 py-1 text-[10px] font-mono-code bg-emerald-950/60 text-emerald-400 border border-emerald-800/40 flex items-center gap-1.5">
                  <Clock className="w-3 h-3" />
                  Responds &lt; 24h
                </span>
              </div>

              <div className="font-display font-black text-xl sm:text-2xl text-white break-all mb-4">
                {PERSONAL_INFO.email}
              </div>

              <p className="text-sm font-sans text-white/60 leading-relaxed mb-8">
                Ready to collaborate on high-impact motion graphics, 2D explainers, commercial edits, or creative direction. Drop me a line anytime.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
              <button
                onClick={handleCopyEmail}
                className="px-6 py-3.5 bg-[#C00000] hover:bg-[#a00000] text-white font-display text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(192,0,0,0.4)]"
              >
                {copied ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4 text-white" />}
                <span>{copied ? 'COPIED TO CLIPBOARD' : 'COPY EMAIL ADDRESS'}</span>
              </button>
            </div>
          </div>

          {/* Secondary Info & Socials Column (Spans 5 cols on desktop) */}
          <div className="md:col-span-5 flex flex-col gap-6">
            
            {/* Location & Timezone Card */}
            <div className="p-6 sm:p-8 bg-[#161413] border border-white/10 text-left">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 bg-white/5 border border-white/10 flex items-center justify-center text-[#C00000] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono-code text-white/40 uppercase block font-bold tracking-wider">
                    LOCATION & TIMEZONE
                  </span>
                  <span className="font-mono-code text-sm sm:text-base text-white/90 block font-bold mt-0.5">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Social Networks & Creative Profiles */}
            <div className="p-6 sm:p-8 bg-[#161413] border border-white/10 text-left flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-code text-[10px] text-white/40 uppercase tracking-widest font-bold">
                    CREATIVE PLATFORMS & PORTFOLIOS:
                  </span>
                  <Globe className="w-4 h-4 text-white/30" />
                </div>
                
                <div className="grid grid-cols-2 gap-2.5">
                  {SOCIAL_LINKS.map((soc) => (
                    <a
                      key={soc.platform}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-[#C00000] hover:bg-[#9e0000] border border-[#ff3333]/40 text-xs font-mono-code text-white font-bold flex items-center justify-between transition-all group shadow-[0_0_15px_rgba(192,0,0,0.3)]"
                    >
                      <span className="truncate">{soc.platform}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-white/90 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 ml-1" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between font-mono-code text-[10px] text-white/40">
                <span>STATUS: AVAILABLE FOR WORK</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Q3/Q4 OPEN
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
