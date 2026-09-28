import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';

interface FooterProps {
  personal: PortfolioData['personal'];
}

export const Footer: React.FC<FooterProps> = ({ personal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 md:py-16 border-t border-[#141722] bg-[#06070a] text-xs text-[#717887]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-[#12141d]">
          {/* Brand Info */}
          <div className="space-y-1">
            <span className="text-[15px] font-bold font-display text-[#f2f4f8] tracking-tight block">
              {personal.name}
            </span>
            <p className="text-xs text-[#6e7584] font-sans">
              {personal.role}
            </p>
            <p className="text-[11px] font-mono text-[#525968]">
              Specializing in AI & Data Science · JECRC University
            </p>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center gap-6 font-mono text-xs">
            <a
              href={personal.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#767e8e] hover:text-[#f2f4f8] transition-colors flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href={personal.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#767e8e] hover:text-[#f2f4f8] transition-colors flex items-center gap-1.5"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${personal.email}`}
              className="text-[#767e8e] hover:text-[#f2f4f8] transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>

            {personal.social.twitter && (
              <a
                href={personal.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#767e8e] hover:text-[#f2f4f8] transition-colors flex items-center gap-1.5"
              >
                <Twitter className="w-3.5 h-3.5" />
                <span>X / Twitter</span>
              </a>
            )}
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0a0c12] hover:bg-[#12151e] text-[#767e8e] hover:text-[#f2f4f8] border border-[#181c28] transition-colors self-end md:self-auto cursor-pointer"
            aria-label="Back to top"
          >
            <span className="text-[11px] font-mono">Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-amber-400" />
          </button>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#525968]">
          <div>
            © {currentYear} Krishn Chomal. All rights reserved.
          </div>

          <div className="flex items-center gap-3">
            <span>Jaipur, India (IST / UTC+5:30)</span>
            <span>·</span>
            <span className="text-emerald-400/90 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Open to Opportunities
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
