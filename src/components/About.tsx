import React from 'react';
import { Lightbulb, Compass, Hammer, Repeat } from 'lucide-react';

export const About: React.FC = () => {
  const principles = [
    {
      step: '01',
      title: 'Understand the Problem',
      description: 'Deconstruct the underlying friction before writing code. Identify whether an AI model genuinely adds leverage or if simpler deterministic logic is superior.',
      icon: Lightbulb,
    },
    {
      step: '02',
      title: 'Design the Experience',
      description: 'Architect intuitive workflows, low-latency feedback loops, and clean interfaces that turn complex multi-modal outputs into natural user interactions.',
      icon: Compass,
    },
    {
      step: '03',
      title: 'Build the Product',
      description: 'Engineer full-stack implementations with Python, React, modern LLM APIs, and headless pipelines with strict type safety and modular components.',
      icon: Hammer,
    },
    {
      step: '04',
      title: 'Test → Improve',
      description: 'Measure execution latency, validate prompt robustness under edge cases, gather qualitative user feedback, and iterate toward production resilience.',
      icon: Repeat,
    },
  ];

  return (
    <section id="about" className="py-28 md:py-36 relative scroll-mt-20 border-t border-[#141722]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-2 text-xs font-mono tracking-[0.14em] text-amber-400/90 uppercase mb-4 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <span>02. Philosophy & Background</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Big Editorial Statement */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-[#f2f4f8] tracking-tight leading-[1.12]">
              Turning theoretical models into useful, working software.
            </h2>

            <div className="space-y-4 text-base md:text-[17px] text-[#919aa8] font-sans font-light leading-[1.7]">
              <p>
                I&apos;m a B.Tech CSE student specializing in <span className="text-[#f2f4f8] font-normal">AI & Data Science</span>, focused on turning ideas into functional products.
              </p>
              <p>
                I enjoy building AI-powered applications, experimenting with new technologies and creating products that solve practical problems.
              </p>
              <p className="text-xs text-[#6e7686] font-mono leading-relaxed pt-2">
                Based at JECRC University (Jaipur). Passionate about vernacular education accessibility, autonomous content automation, and engineering responsive developer-centric web platforms.
              </p>
            </div>
          </div>

          {/* Right Column: The 4-Phase Operating Philosophy */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-4 bg-[#0d0f16] border border-[#1b1f2c] rounded-lg mb-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400/90 block mb-1">
                The Product Builder Framework
              </span>
              <p className="text-[13px] font-medium text-[#d4d8e2]">
                understand the problem → design the experience → build the product → test → improve.
              </p>
            </div>

            <div className="divide-y divide-[#161924] border-y border-[#161924]">
              {principles.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="py-5 flex items-start gap-4 group"
                  >
                    <div className="w-7 h-7 rounded-md bg-[#0e1017] border border-[#1d222f] flex items-center justify-center text-amber-400 font-mono text-xs font-semibold shrink-0 group-hover:border-amber-400/50 transition-colors">
                      {item.step}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-[#f2f4f8]">
                          {item.title}
                        </h3>
                        <Icon className="w-3.5 h-3.5 text-[#515967] group-hover:text-amber-400 transition-colors" />
                      </div>
                      <p className="text-xs text-[#858d9c] leading-relaxed font-sans">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
