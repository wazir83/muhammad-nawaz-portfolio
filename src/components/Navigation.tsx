import { useState, useEffect, type MouseEvent } from 'react';
import { Menu, X, ArrowUpRight, Play, Sparkles } from 'lucide-react';
import { useProfilePhoto } from '../utils/photoStorage';

interface NavigationProps {
  onOpenShowreel: () => void;
}

const NAV_LINKS = [
  { name: 'HOME', href: '#hero' },
  { name: 'ABOUT', href: '#about' },
  { name: 'WORK', href: '#work' },
  { name: 'SERVICES', href: '#services' },
  { name: 'SKILLS', href: '#skills' },
  { name: 'EXPERIENCE', href: '#experience' },
  { name: 'PROCESS', href: '#process' },
  { name: 'CONTACT', href: '#contact' },
];

export default function Navigation({ onOpenShowreel }: NavigationProps) {
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { photoUrl } = useProfilePhoto();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Section tracking
      const sections = NAV_LINKS.map(link => link.href.replace('#', ''));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i]);
        if (sectionEl && sectionEl.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      setMobileMenuOpen(false);
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0D0B0A]/90 backdrop-blur-md border-b border-white/5 shadow-2xl py-3'
          : 'bg-transparent border-b border-white/5 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo - NWZ. with vertical divider & Profile Avatar */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="Muhammad Nawaz Portfolio Home"
          >
            {/* Miniature Avatar Indicator */}
            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-[#C00000]/60 bg-[#161413] shrink-0">
              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt="Muhammad Nawaz"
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
            </div>

            <div className="flex items-center">
              <span className="text-[#C00000] font-black text-2xl tracking-tighter group-hover:scale-105 transition-transform font-display">
                MN.
              </span>
              <div className="h-4 w-[1px] bg-white/20 mx-2.5"></div>
              <span className="text-[10px] tracking-[0.2em] font-bold uppercase text-white/40 leading-tight">
                Muhammad Nawaz<br />
                <span className="text-white/60">Motion Artist</span>
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-[11px] uppercase tracking-widest font-bold text-white/60" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => {
              const sectionKey = link.href.replace('#', '');
              const isActive = activeSection === sectionKey;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`transition-colors duration-150 ${
                    isActive
                      ? 'text-[#C00000] font-black'
                      : 'hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Desktop Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Showreel quick trigger */}
            <button
              onClick={onOpenShowreel}
              className="group flex items-center gap-2 px-3.5 py-2 bg-white/5 border border-white/10 text-[10px] uppercase font-bold tracking-widest text-white/70 hover:text-white hover:border-[#C00000]/60 transition-all"
              title="Watch Showreel"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#C00000] shadow-[0_0_6px_#C00000] animate-pulse" />
              <Play className="w-3 h-3 text-[#C00000] fill-[#C00000] group-hover:scale-110 transition-transform" />
              <span>REEL</span>
            </button>

            {/* Primary CTA button with artistic flair outline */}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="px-5 py-2 border border-[#C00000] text-[#C00000] text-[10px] uppercase font-bold tracking-widest hover:bg-[#C00000] hover:text-white transition-all flex items-center gap-1.5 group"
            >
              <span>LET'S WORK TOGETHER</span>
              <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 bg-white/5 border border-white/10 text-white hover:border-[#C00000] focus:outline-none"
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#C00000]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0D0B0A]/98 border-b border-white/10 backdrop-blur-xl px-5 pt-4 pb-8 space-y-3 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <span className="font-mono-code text-[10px] text-white/50 tracking-[0.2em] uppercase font-bold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C00000]" />
              NAVIGATION
            </span>
            <button
              onClick={onOpenShowreel}
              className="flex items-center gap-1.5 text-[11px] font-mono-code text-[#C00000] hover:text-white uppercase font-bold"
            >
              <Play className="w-3 h-3 fill-[#C00000]" />
              WATCH REEL
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2">
            {NAV_LINKS.map((link) => {
              const sectionKey = link.href.replace('#', '');
              const isActive = activeSection === sectionKey;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-2 text-[11px] uppercase font-bold tracking-widest transition-all ${
                    isActive
                      ? 'bg-[#C00000] text-white'
                      : 'bg-white/5 border border-white/10 text-white/70 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          <div className="pt-3">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="w-full py-2.5 border border-[#C00000] text-[#C00000] hover:bg-[#C00000] hover:text-white text-center text-[11px] font-bold tracking-widest uppercase flex items-center justify-center gap-2 transition-all"
            >
              <span>LET'S WORK TOGETHER</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
