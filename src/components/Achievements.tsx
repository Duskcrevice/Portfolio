import React from 'react';
import { AchievementItem } from '../data/portfolioData';
import { Trophy, CheckCircle } from 'lucide-react';

interface AchievementsProps {
  achievements: AchievementItem[];
}

export const Achievements: React.FC<AchievementsProps> = ({ achievements }) => {
  return (
    <section id="achievements" className="py-28 md:py-36 relative scroll-mt-20 border-t border-[#141722]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-[#161924] pb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.14em] text-amber-400/90 uppercase mb-3 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span>05. Recognitions & Honors</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-[#f2f4f8] tracking-tight">
              Selected Achievements
            </h2>
            <p className="text-[15px] text-[#8e96a6] mt-3 max-w-xl font-sans leading-relaxed">
              National hackathon recognitions, competitive achievements, and collegiate engineering distinctions.
            </p>
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((item) => (
            <div
              key={item.id}
              className="bg-[#0a0c12] rounded-lg border border-[#181c28] p-6 hover:border-[#272d3e] transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                {/* Meta Header */}
                <div className="flex items-center justify-between text-xs font-mono text-[#6c7484]">
                  <span>{item.category}</span>
                  <span className="text-amber-400/90 font-medium">{item.year}</span>
                </div>

                {/* Metric callout */}
                {item.metric && (
                  <div className="text-xs font-mono text-emerald-400/90 flex items-center gap-1.5 pt-0.5">
                    <Trophy className="w-3.5 h-3.5 text-amber-400" />
                    <span>{item.metric}</span>
                  </div>
                )}

                {/* Title */}
                <h3 className="text-base font-bold font-display text-[#f2f4f8] group-hover:text-amber-300 transition-colors leading-snug">
                  {item.title}
                </h3>

                {/* Organization */}
                <p className="text-xs font-mono text-[#677080]">
                  {item.organization}
                </p>

                {/* Description */}
                <p className="text-xs text-[#8c94a4] leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>

              {/* Verified distinction marker */}
              <div className="pt-3 border-t border-[#131622] flex items-center justify-between text-[11px] font-mono text-[#4e5564]">
                <span>Verified Distinction</span>
                <CheckCircle className="w-3.5 h-3.5 text-amber-400/70" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
