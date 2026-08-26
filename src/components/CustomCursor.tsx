import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if device supports hover and reduced motion is off
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!mediaQuery.matches || prefersReducedMotion.matches) {
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const handlePointerOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest('a, button, input, textarea, [role="button"], .interactive-element, select');
      setIsHovered(!!interactive);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseover', handlePointerOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseover', handlePointerOver);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="custom-cursor pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {/* Outer follow ring */}
      <div
        className={`fixed top-0 left-0 rounded-full border border-[#C00000]/70 pointer-events-none transition-transform duration-150 ease-out ${
          isHovered ? 'scale-175 bg-[#C00000]/20 border-[#C00000]' : 'scale-100'
        }`}
        style={{
          width: '32px',
          height: '32px',
          transform: `translate3d(${position.x - 16}px, ${position.y - 16}px, 0) ${isHovered ? 'scale(1.6)' : 'scale(1)'}`,
          boxShadow: isHovered ? '0 0 20px rgba(192,0,0,0.6)' : 'none',
        }}
      />
      {/* Center point dot */}
      <div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#C00000] pointer-events-none transition-transform duration-75"
        style={{
          transform: `translate3d(${position.x - 3}px, ${position.y - 3}px, 0)`,
          boxShadow: '0 0 10px rgba(192, 0, 0, 0.9)',
        }}
      />
    </div>
  );
}
