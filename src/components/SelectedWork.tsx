import React, { useState } from 'react';
import { Project } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

interface SelectedWorkProps {
  projects: Project[];
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({ projects }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category.toLowerCase().includes(activeFilter.toLowerCase()));

  return (
    <section id="work" className="py-28 md:py-36 relative scroll-mt-20 border-t border-[#141722]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-[#161924] pb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.14em] text-amber-400/90 uppercase mb-3 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span>01. Selected Work</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-[#f2f4f8] tracking-tight">
              Featured Systems & Products
            </h2>
            <p className="text-[15px] text-[#8e96a6] mt-3 max-w-xl font-sans leading-relaxed">
              AI-powered applications, vernacular education systems, and automated pipelines engineered to turn conceptual capabilities into working utility.
            </p>
          </div>

          {/* Interactive Filter Control */}
          <div className="flex items-center gap-1 p-1 bg-[#0d0f16] rounded-lg border border-[#1b1f2c] self-start md:self-end">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer whitespace-nowrap ${
                activeFilter === 'all'
                  ? 'bg-[#1b202e] text-[#f2f4f8]'
                  : 'text-[#767e8e] hover:text-[#c4cad6]'
              }`}
            >
              All Work ({projects.length})
            </button>
            <button
              onClick={() => setActiveFilter('education')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer whitespace-nowrap ${
                activeFilter === 'education'
                  ? 'bg-[#1b202e] text-[#f2f4f8]'
                  : 'text-[#767e8e] hover:text-[#c4cad6]'
              }`}
            >
              Vernacular AI
            </button>
            <button
              onClick={() => setActiveFilter('automation')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer whitespace-nowrap ${
                activeFilter === 'automation'
                  ? 'bg-[#1b202e] text-[#f2f4f8]'
                  : 'text-[#767e8e] hover:text-[#c4cad6]'
              }`}
            >
              Automation
            </button>
          </div>
        </div>

        {/* Project Cards Stack */}
        <div className="space-y-14 md:space-y-16">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={(p) => setSelectedProject(p)}
            />
          ))}
        </div>
      </div>

      {/* Deep-Dive Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
