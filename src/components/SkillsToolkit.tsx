import React, { useState } from 'react';
import { SkillCategory } from '../data/portfolioData';
import { Terminal, Cpu, Layout, Wrench } from 'lucide-react';

interface SkillsToolkitProps {
  categories: SkillCategory[];
}

export const SkillsToolkit: React.FC<SkillsToolkitProps> = ({ categories }) => {
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState<number | 'all'>('all');

  const icons = [Terminal, Cpu, Layout, Wrench];

  const displayedCategories = selectedCategoryIndex === 'all'
    ? categories
    : [categories[selectedCategoryIndex]];

  return (
    <section id="skills" className="py-28 md:py-36 relative scroll-mt-20 border-t border-[#141722]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-[#161924] pb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.14em] text-amber-400/90 uppercase mb-3 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span>03. Technical Toolkit</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-[#f2f4f8] tracking-tight">
              Tools, Languages & AI Stack
            </h2>
            <p className="text-[15px] text-[#8e96a6] mt-3 max-w-xl font-sans leading-relaxed">
              A comprehensive toolkit chosen for building resilient AI pipelines, responsive web applications, and autonomous automation workflows.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center flex-wrap gap-1 p-1 bg-[#0d0f16] rounded-lg border border-[#1b1f2c] self-start md:self-end">
            <button
              onClick={() => setSelectedCategoryIndex('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer whitespace-nowrap ${
                selectedCategoryIndex === 'all'
                  ? 'bg-[#1b202e] text-[#f2f4f8]'
                  : 'text-[#767e8e] hover:text-[#c4cad6]'
              }`}
            >
              All Domains
            </button>
            {categories.map((cat, idx) => (
              <button
                key={cat.title}
                onClick={() => setSelectedCategoryIndex(idx)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategoryIndex === idx
                    ? 'bg-[#1b202e] text-[#f2f4f8]'
                    : 'text-[#767e8e] hover:text-[#c4cad6]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Architectural Grid (Eliminating nested card fatigue) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {displayedCategories.map((category, catIdx) => {
            const IconComponent = icons[catIdx % icons.length];
            return (
              <div 
                key={category.title}
                className="space-y-4"
              >
                {/* Domain Header */}
                <div className="pb-3 border-b border-[#181c28] flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <IconComponent className="w-4 h-4 text-amber-400/90" />
                    <h3 className="text-base font-bold font-display text-[#f2f4f8]">
                      {category.title}
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-[#616876]">
                    {category.skills.length} core tools
                  </span>
                </div>

                {/* Tabular Rows with Hairline Dividers */}
                <div className="divide-y divide-[#131620]">
                  {category.skills.map((skill) => (
                    <div 
                      key={skill.name}
                      className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 group"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="text-xs font-mono font-medium text-[#e4e8f0] group-hover:text-amber-300 transition-colors shrink-0">
                          {skill.name}
                        </span>
                        <span className="text-xs text-[#7e8594] font-sans">
                          {skill.focus}
                        </span>
                      </div>

                      <span className="text-[11px] font-mono text-[#5b6372] shrink-0 self-start sm:self-auto">
                        {skill.proficiency}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
