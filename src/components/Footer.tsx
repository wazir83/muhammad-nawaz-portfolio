import { useState } from 'react';
import { ArrowUp, Sparkles, Heart, Lock, LockOpen, FolderGit2 } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { useAdminMode } from '../utils/useAdminMode';
import MediaExporterModal from './MediaExporterModal';

export default function Footer() {
  const { isAdmin, toggleAdmin } = useAdminMode();
  const [showExporter, setShowExporter] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'HOME', href: '#hero' },
    { name: 'ABOUT', href: '#about' },
    { name: 'WORK', href: '#work' },
    { name: 'SERVICES', href: '#services' },
    { name: 'SKILLS', href: '#skills' },
    { name: 'EXPERIENCE', href: '#experience' },
    { name: 'PROCESS', href: '#process' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <footer className="relative bg-[#0D0B0A] border-t border-white/10 pt-16 pb-12 px-4 sm:px-6 lg:px-8 text-left">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Top Branding Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-12 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-8 bg-[#C00000] flex items-center justify-center font-display font-black text-sm text-white tracking-wider">
                MN
              </div>
              <h2 className="font-display font-black text-2xl text-white tracking-wider uppercase">
                {PERSONAL_INFO.name}
              </h2>
            </div>
            <p className="font-mono-code text-xs text-white/50">
              Animator &bull; Motion Designer &bull; Video Editor &bull; 2D Artist
            </p>
          </div>

          {/* Direct Email link */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 font-mono-code text-xs">
            <span className="text-white/40 uppercase">DIRECT INQUIRIES:</span>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="text-[#C00000] hover:text-red-400 font-bold underline underline-offset-4"
            >
              {PERSONAL_INFO.email}
            </a>
          </div>
        </div>

        {/* Middle Navigation & Socials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-xs font-mono-code">
          
          {/* Quick Links */}
          <div className="md:col-span-6 space-y-3">
            <span className="text-white/40 uppercase tracking-widest text-[10px] block font-bold">
              QUICK NAVIGATION
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(link.href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-white/60 hover:text-[#C00000] py-1 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-white/40 uppercase tracking-widest text-[10px] block font-bold">
              CONNECT ONLINE
            </span>
            <div className="flex flex-wrap items-center gap-4">
              {SOCIAL_LINKS.map((soc) => (
                <a
                  key={soc.platform}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>{soc.platform}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Back to top button */}
          <div className="md:col-span-2 flex md:justify-end items-start">
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 text-white/80 hover:text-white hover:bg-[#C00000] transition-all text-xs font-mono-code"
              aria-label="Back to top of page"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#C00000] group-hover:text-white group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

        </div>

        {/* Bottom Legal & Craft mark */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-code text-white/40">
          <div>
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-3 text-[10px] tracking-wider uppercase">
            <span>ENGINEERED FOR CINEMATIC 2D & MOTION EXCELLENCE</span>
            
            {isAdmin && (
              <button
                onClick={() => setShowExporter(true)}
                className="px-2 py-0.5 bg-[#C00000]/20 hover:bg-[#C00000] border border-[#C00000] text-white flex items-center gap-1 transition-all"
                title="Save & Export your uploaded videos/photos for GitHub"
              >
                <FolderGit2 className="w-3 h-3" />
                <span>SAVE MEDIA FOR GITHUB</span>
              </button>
            )}

            <button
              onClick={toggleAdmin}
              className={`p-1 transition-opacity ${isAdmin ? 'text-[#C00000] opacity-100' : 'text-white/20 hover:text-white/60 opacity-40 hover:opacity-100'}`}
              title={isAdmin ? "Owner Mode ACTIVE (Uploads Enabled) - Click to exit" : "Owner Lock (Click or press Shift+Alt+A)"}
            >
              {isAdmin ? <LockOpen className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
            </button>
          </div>
        </div>

      </div>

      {/* Media Exporter for GitHub Modal */}
      <MediaExporterModal
        isOpen={showExporter}
        onClose={() => setShowExporter(false)}
      />
    </footer>
  );
}
