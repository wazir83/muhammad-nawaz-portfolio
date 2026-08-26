import { Quote } from 'lucide-react';

export default function QuoteBanner() {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 border-y border-white/10 bg-[#161413] overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(192,0,0,0.18),transparent_70%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
        <div className="inline-flex p-3 bg-white/5 border border-white/10 text-[#C00000]">
          <Quote className="w-5 h-5" />
        </div>

        <h2 className="font-hero text-2xl sm:text-3xl md:text-4xl font-extrabold text-white uppercase tracking-tight leading-snug">
          “Every single frame is an opportunity to evoke emotion, clarify meaning, and command absolute attention.”
        </h2>

        <div className="flex items-center justify-center gap-3">
          <div className="h-[1px] w-8 bg-[#C00000]" />
          <span className="font-mono-code text-[10px] tracking-[0.3em] text-[#C00000] uppercase font-bold">
            MUHAMMAD NAWAZ // ANIMATION PHILOSOPHY
          </span>
          <div className="h-[1px] w-8 bg-[#C00000]" />
        </div>
      </div>
    </section>
  );
}
