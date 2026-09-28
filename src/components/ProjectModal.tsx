import React, { useEffect } from 'react';
import { X, Github, CheckCircle2, Cpu, AlertCircle } from 'lucide-react';
import { Project } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-black/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div 
        className="absolute inset-0 cursor-pointer" 
        onClick={onClose}
        aria-label="Close dialog background"
      />

      <div 
        className="relative z-10 w-full max-w-4xl max-h-[90vh] bg-[#0a0c12] border border-[#1e2332] rounded-xl overflow-y-auto shadow-2xl flex flex-col focus:outline-none"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header with Close Button */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-[#0a0c12]/95 backdrop-blur-md border-b border-[#181c28]">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-amber-400">0{project.id === 'vaani-ai' ? '1' : project.id === 'ai-website-audit' ? '2' : '3'}.</span>
            <span className="text-xs font-mono text-[#767e8e]">{project.category}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#767e8e] hover:text-[#f2f4f8] hover:bg-[#141824] transition-colors focus-visible:ring-1 focus-visible:ring-amber-400 cursor-pointer"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 space-y-8">
          <div>
            <h2 id="modal-project-title" className="text-2xl md:text-3xl font-bold font-display text-[#f2f4f8] tracking-tight">
              {project.title}
            </h2>
            <p className="text-base text-[#919aa8] mt-2 max-w-2xl font-sans">
              {project.tagline}
            </p>
          </div>

          {/* Interactive Visual Canvas Container */}
          <div className="w-full">
            <ProjectVisual projectId={project.id} />
          </div>

          {/* Metrics bar */}
          {project.metrics && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-[#0d0f16] rounded-lg border border-[#1b202e]">
              {project.metrics.map((metric, i) => (
                <div key={i} className="text-center sm:text-left">
                  <div className="text-[11px] font-mono text-[#6c7484] uppercase tracking-wider">{metric.label}</div>
                  <div className="text-base font-bold font-mono text-[#e4e8f0] mt-0.5">{metric.value}</div>
                </div>
              ))}
            </div>
          )}

          {/* Overview text */}
          <div className="space-y-3 text-sm text-[#c0c6d2] leading-relaxed">
            <h3 className="text-xs uppercase font-mono tracking-wider text-amber-400/90 font-medium">Executive Overview</h3>
            <p>{project.fullOverview}</p>
          </div>

          {/* Problem vs Solution Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-lg bg-[#0d0f16] border border-[#1b202e] space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
                <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                The Problem
              </div>
              <p className="text-xs text-[#959dae] leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="p-5 rounded-lg bg-[#0d0f16] border border-[#1b202e] space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                The Engineered Solution
              </div>
              <p className="text-xs text-[#959dae] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Key Features */}
          <div className="space-y-3">
            <h3 className="text-xs uppercase font-mono tracking-wider text-amber-400/90 font-medium">Engineered Capabilities</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.keyFeatures.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-[#b8bfcc] p-2.5 rounded-md bg-[#0d0f16] border border-[#1a1e2b]">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                  <span className="leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Architectural Notes */}
          {project.architectureNotes && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs uppercase font-mono tracking-wider text-amber-400/90 font-medium">
                <Cpu className="w-3.5 h-3.5" />
                <span>Architecture & Pipeline Notes</span>
              </div>
              <div className="space-y-2">
                {project.architectureNotes.map((note, idx) => (
                  <div key={idx} className="p-3 bg-[#0d0f16] rounded-md border border-[#1a1e2b] text-xs font-mono text-[#959dae]">
                    {note}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack */}
          <div className="pt-2 border-t border-[#181c28] space-y-2">
            <span className="text-[11px] font-mono text-[#6c7484] uppercase tracking-wider block">
              Core Technologies & Frameworks
            </span>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#b8bfcc]">
              {project.technologies.map((tech, i) => (
                <React.Fragment key={tech}>
                  <span>{tech}</span>
                  {i < project.technologies.length - 1 && <span className="text-[#323746]" aria-hidden="true">·</span>}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Modal Action Footer */}
          <div className="pt-4 border-t border-[#181c28] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#12151e] hover:bg-[#1a1f2c] text-[#e4e8f0] border border-[#212636] text-xs font-medium transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>View Repository</span>
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="px-5 py-2 rounded-lg bg-[#EDEDED] hover:bg-white text-[#08090d] text-xs font-semibold tracking-tight transition-colors cursor-pointer"
            >
              Close Case Study
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
