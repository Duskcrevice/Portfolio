import React, { useState, useEffect } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';

interface HeroProps {
  personal: PortfolioData['personal'];
}

export const Hero: React.FC<HeroProps> = ({ personal }) => {
  const [mousePos, setMousePos] = useState({ x: 50, y: 35 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate percentage across window for ambient light tracking
      const x = Math.round((e.clientX / window.innerWidth) * 100);
      const y = Math.round((e.clientY / window.innerHeight) * 100);
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-20 overflow-hidden">
      {/* Precision Architectural Grid Background (No generic canvas particles) */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.45]"
        style={{
          backgroundImage: `linear-gradient(to right, #141724 1px, transparent 1px), linear-gradient(to bottom, #141724 1px, transparent 1px)`,
          backgroundSize: '56px 56px',
          maskImage: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, black 20%, rgba(0,0,0,0.1) 75%, transparent 100%)`,
          WebkitMaskImage: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, black 20%, rgba(0,0,0,0.1) 75%, transparent 100%)`
        }}
      />

      {/* Subtle ambient focal illumination */}
      <div 
        className="absolute w-[620px] h-[380px] rounded-full blur-[140px] pointer-events-none transition-transform duration-700 ease-out"
        style={{
          background: 'radial-gradient(ellipse, rgba(245, 158, 11, 0.07) 0%, rgba(59, 130, 246, 0.03) 60%, transparent 80%)',
          left: `calc(${mousePos.x}% - 310px)`,
          top: `calc(${mousePos.y}% - 190px)`,
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 w-full">
        {/* Availability Status Indicator */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0e1017] border border-[#1e2230] text-[12px] font-mono text-[#8c94a4] mb-8 select-none">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-[#c8ced9]">Available for AI Product & Engineering Roles</span>
        </div>

        {/* Hero Title & Sub-kicker */}
        <div className="space-y-4">
          <p className="text-[12px] font-mono tracking-[0.16em] uppercase text-amber-400/90 font-medium">
            {personal.role}
          </p>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold font-display text-[#f4f5f8] tracking-[-0.035em] leading-[1.05]">
            {personal.name}
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-[#9ea5b3] max-w-3xl font-sans font-light leading-[1.55] pt-2">
            &ldquo;{personal.shortBio}&rdquo;
          </p>
        </div>

        {/* Academic & Focus Metadata Line */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-6 text-[13px] font-mono text-[#717887]">
          <span>{personal.education}</span>
          <span aria-hidden="true" className="text-[#323746]">·</span>
          <span>{personal.university}</span>
          <span aria-hidden="true" className="text-[#323746]">·</span>
          <span>Jaipur, India</span>
        </div>

        {/* CTA Buttons - High craft, crisp radii, zero bloated pills */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-10">
          <button
            onClick={() => scrollToSection('work')}
            className="px-6 py-3 bg-[#EDEDED] hover:bg-white text-[#08090d] font-semibold text-[13px] tracking-tight rounded-lg transition-all duration-150 flex items-center justify-center gap-2 group cursor-pointer shadow-sm active:scale-[0.98]"
          >
            <span>View My Work</span>
            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform text-[#444]" />
          </button>

          <button
            onClick={() => scrollToSection('contact')}
            className="px-6 py-3 bg-[#0d0f15] hover:bg-[#141720] text-[#c9cfda] hover:text-white border border-[#212534] hover:border-[#32394c] font-medium text-[13px] tracking-tight rounded-lg transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
          >
            <span>Let&apos;s Work Together</span>
            <ArrowUpRight className="w-4 h-4 text-amber-400" />
          </button>
        </div>

        {/* Micro proof summary strip */}
        <div className="mt-20 pt-8 border-t border-[#171a25] grid grid-cols-2 sm:grid-cols-4 gap-6 text-left">
          <div>
            <div className="text-[11px] font-mono text-[#616876] uppercase tracking-wider">Discipline</div>
            <div className="text-[14px] font-medium text-[#d4d8e2] mt-1">AI & Data Science</div>
          </div>
          <div>
            <div className="text-[11px] font-mono text-[#616876] uppercase tracking-wider">Recognition</div>
            <div className="text-[14px] font-medium text-[#d4d8e2] mt-1">SIH Top 20 Finalist</div>
          </div>
          <div>
            <div className="text-[11px] font-mono text-[#616876] uppercase tracking-wider">Specialty</div>
            <div className="text-[14px] font-medium text-[#d4d8e2] mt-1">Multimodal & Audio AI</div>
          </div>
          <div>
            <div className="text-[11px] font-mono text-[#616876] uppercase tracking-wider">Status</div>
            <div className="text-[14px] font-medium text-emerald-400/90 mt-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Active Shipping
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
