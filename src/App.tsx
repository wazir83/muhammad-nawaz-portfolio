import { useState } from 'react';
import Navigation from './components/Navigation';
import BackgroundEffects from './components/BackgroundEffects';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Services from './components/Services';
import SelectedWork from './components/SelectedWork';
import ProjectModal from './components/ProjectModal';
import SkillsTools from './components/SkillsTools';
import Process from './components/Process';
import QuoteBanner from './components/QuoteBanner';
import ShowreelModal from './components/ShowreelModal';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Project } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleSelectService = (serviceName: string) => {
    setPreselectedService(serviceName);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    showToast(`Selected "${serviceName}" for project inquiry`);
  };

  return (
    <div className="relative min-h-screen bg-[#0D0B0A] text-white antialiased overflow-x-hidden selection:bg-[#C00000] selection:text-white">
      {/* Dynamic Atmospheric Canvas & Red Glow Background */}
      <BackgroundEffects />

      {/* Desktop Precision Crimson Cursor */}
      <CustomCursor />

      {/* Sticky Header Navigation */}
      <Navigation onOpenShowreel={() => setShowreelOpen(true)} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero onOpenShowreel={() => setShowreelOpen(true)} />
        <About />
        <Experience />
        <Services onSelectService={handleSelectService} />
        <SelectedWork onSelectProject={(p) => setSelectedProject(p)} />
        <SkillsTools />
        <Process />
        <QuoteBanner />
        <Contact initialService={preselectedService} onToast={showToast} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Project Case Detail Lightbox Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(p) => setSelectedProject(p)}
      />

      {/* Cinematic Showreel Modal Player */}
      <ShowreelModal
        isOpen={showreelOpen}
        onClose={() => setShowreelOpen(false)}
      />

      {/* Action Feedback Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 bg-[#161413] border border-white/20 border-l-4 border-l-[#C00000] text-xs font-mono-code text-white shadow-[0_0_25px_rgba(192,0,0,0.5)] animate-in fade-in slide-in-from-bottom-2 duration-200">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
