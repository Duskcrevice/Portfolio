import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { Project } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onSelect }) => {
  const indexFormatted = String(index + 1).padStart(2, '0');

  return (
    <article 
      className="group relative bg-[#0a0c12] rounded-xl border border-[#1a1e2b] hover:border-[#2d3448] transition-all duration-300 flex flex-col overflow-hidden shadow-sm"
    >
      {/* Large Visual Preview Area */}
      <div 
        className="w-full cursor-pointer overflow-hidden p-3 bg-[#07080c]"
        onClick={() => onSelect(project)}
      >
        <div className="transform transition-transform duration-300 group-hover:scale-[1.006]">
          <ProjectVisual projectId={project.id} onOpenDetails={() => onSelect(project)} />
        </div>
      </div>

      {/* Editorial Content Specifications Area */}
      <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6 border-t border-[#161924]">
        <div className="space-y-4">
          {/* Header Metadata (Zero-Pill Compliance) */}
          <div className="flex items-center justify-between text-xs font-mono text-[#767e8e]">
            <div className="flex items-center gap-2">
              <span className="text-amber-400 font-semibold">{indexFormatted}.</span>
              <span className="text-[#a2aab8]">{project.category}</span>
              <span aria-hidden="true" className="text-[#2e3442]">·</span>
              <span>{project.year}</span>
            </div>
            <span className="text-[11px] text-[#5d6474] hidden sm:inline-block">
              {project.categoryLabel}
            </span>
          </div>

          {/* Project Title */}
          <h3 
            onClick={() => onSelect(project)}
            className="text-2xl sm:text-3xl font-bold font-display text-[#f2f4f8] group-hover:text-amber-300 transition-colors cursor-pointer flex items-center justify-between gap-2"
          >
            <span>{project.title}</span>
            <ArrowUpRight className="w-5 h-5 text-[#5e6676] group-hover:text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
          </h3>

          {/* Editorial Description */}
          <p className="text-[15px] leading-[1.65] text-[#939baa] font-sans">
            {project.description}
          </p>
        </div>

        {/* Bottom Section: Stack Specifications & Case Study Action */}
        <div className="pt-4 border-t border-[#161924] space-y-4">
          {/* Technologies unboxed list */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#8b93a2]">
            <span className="text-[#596170] text-[11px] uppercase mr-1">Stack:</span>
            {project.technologies.map((tech, i) => (
              <React.Fragment key={tech}>
                <span className="hover:text-[#e4e8f0] transition-colors">{tech}</span>
                {i < project.technologies.length - 1 && (
                  <span className="text-[#2b3140]" aria-hidden="true">·</span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-1">
            <button
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#12151e] hover:bg-[#1a1e2b] text-[#e4e8f0] hover:text-white border border-[#222736] hover:border-amber-400/40 rounded-lg text-xs font-semibold tracking-tight transition-all duration-150 cursor-pointer"
            >
              <span>View Case Study</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-[#767e8e] hover:text-[#f2f4f8] hover:bg-[#12151e] rounded-lg transition-colors"
                title="View GitHub Repository"
              >
                <Github className="w-4 h-4" />
                <span className="hidden sm:inline">Source</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
