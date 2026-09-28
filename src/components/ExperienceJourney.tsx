import React from 'react';
import { TimelineItem } from '../data/portfolioData';
import { MapPin } from 'lucide-react';

interface ExperienceJourneyProps {
  timeline: TimelineItem[];
}

export const ExperienceJourney: React.FC<ExperienceJourneyProps> = ({ timeline }) => {
  return (
    <section id="journey" className="py-28 md:py-36 relative scroll-mt-20 border-t border-[#141722]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-[#161924] pb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.14em] text-amber-400/90 uppercase mb-3 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span>04. Journey & Milestones</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-[#f2f4f8] tracking-tight">
              Academic & Engineering Timeline
            </h2>
            <p className="text-[15px] text-[#8e96a6] mt-3 max-w-xl font-sans leading-relaxed">
              The trajectory from foundational computer science theory at JECRC University to national hackathons and shipping autonomous AI products.
            </p>
          </div>
        </div>

        {/* Editorial Timeline Stream */}
        <div className="space-y-12">
          {timeline.map((item, index) => (
            <div 
              key={item.id} 
              className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-12 border-b border-[#141722] last:border-b-0"
            >
              {/* Left Column: Period & Type */}
              <div className="md:col-span-3 space-y-1">
                <span className="text-xs font-mono font-medium text-amber-400/90 block">
                  {item.period}
                </span>
                <span className="text-[11px] font-mono text-[#636b7b] uppercase tracking-wider block">
                  {item.type}
                </span>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#525968] pt-1">
                  <MapPin className="w-3 h-3" />
                  <span>{item.location}</span>
                </div>
              </div>

              {/* Right Column: Role, Organization, Narrative & Highlights */}
              <div className="md:col-span-9 space-y-3">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold font-display text-[#f2f4f8]">
                    {item.role}
                  </h3>
                  <p className="text-xs font-mono text-[#919aa8] mt-0.5">
                    {item.organization}
                  </p>
                </div>

                <p className="text-sm text-[#8c94a4] leading-relaxed font-sans">
                  {item.description}
                </p>

                {/* Highlights */}
                <div className="pt-2 space-y-1.5">
                  {item.highlights.map((hl, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-[#b0b7c4]">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400/70 mt-1.5 shrink-0" />
                      <span className="leading-relaxed">{hl}</span>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="pt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#5b6372]">
                  {item.tags.map((tag, idx) => (
                    <React.Fragment key={tag}>
                      <span>{tag}</span>
                      {idx < item.tags.length - 1 && <span className="text-[#272c38]" aria-hidden="true">/</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
