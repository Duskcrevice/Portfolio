import React, { useState } from 'react';
import { Mail, Github, Linkedin, Copy, Check, Send, ArrowUpRight } from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';

interface ContactSectionProps {
  personal: PortfolioData['personal'];
}

export const ContactSection: React.FC<ContactSectionProps> = ({ personal }) => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSent, setFormSent] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    const subject = encodeURIComponent(`Project Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Hi Krishn,\n\n${formData.message}\n\nFrom: ${formData.name} (${formData.email})`
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-28 md:py-36 relative scroll-mt-20 border-t border-[#141722] bg-[#07080c]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div>
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-2 text-xs font-mono tracking-[0.14em] text-amber-400/90 uppercase mb-4 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>06. Get in Touch</span>
          </div>

          {/* Strong Final CTA Headings */}
          <div className="text-center space-y-3">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold font-display text-[#f2f4f8] tracking-tight leading-[1.08]">
              Have an idea worth building?
            </h2>
            <p className="text-xl sm:text-2xl md:text-3xl font-light text-[#919aa8] font-sans">
              Let&apos;s turn it into something real.
            </p>
            <p className="text-sm text-[#717887] max-w-lg mx-auto pt-2 font-sans leading-relaxed">
              Whether you are looking to build a generative AI product, prototype an ambitious concept, or collaborate on engineering challenges, my inbox is always open.
            </p>
          </div>

          {/* Primary Action Buttons Bar */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-10 pb-12">
            <a
              href={`mailto:${personal.email}`}
              className="px-5 py-2.5 bg-[#EDEDED] hover:bg-white text-[#08090d] font-semibold text-xs rounded-lg transition-all flex items-center gap-2 cursor-pointer shadow-sm active:scale-[0.98]"
            >
              <Mail className="w-3.5 h-3.5 text-black" />
              <span>Email Me</span>
            </a>

            <button
              onClick={handleCopyEmail}
              className="px-4 py-2.5 bg-[#0e1017] hover:bg-[#151822] text-[#c0c6d2] hover:text-white border border-[#202432] font-mono text-xs rounded-lg transition-all flex items-center gap-2 cursor-pointer active:scale-[0.98]"
              title="Copy email to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied to Clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#6c7484]" />
                  <span>{personal.email}</span>
                </>
              )}
            </button>

            <a
              href={personal.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-[#0e1017] hover:bg-[#151822] text-[#c0c6d2] hover:text-white border border-[#202432] font-medium text-xs rounded-lg transition-all flex items-center gap-1.5"
            >
              <Linkedin className="w-3.5 h-3.5 text-[#0077b5]" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 text-[#586070]" />
            </a>

            <a
              href={personal.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-[#0e1017] hover:bg-[#151822] text-[#c0c6d2] hover:text-white border border-[#202432] font-medium text-xs rounded-lg transition-all flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5 text-white" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 text-[#586070]" />
            </a>
          </div>

          {/* Fast Direct Inquiry Form */}
          <div className="bg-[#0a0c12] rounded-xl border border-[#1a1e2b] p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#141722]">
              <div>
                <h3 className="text-sm font-bold font-display text-[#f2f4f8]">
                  Direct Message / Fast Inquiry
                </h3>
                <p className="text-xs text-[#717887] font-sans mt-0.5">
                  Send a note directly to Krishn&apos;s primary inbox.
                </p>
              </div>
              <span className="text-[11px] font-mono text-emerald-400/90 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Response within 24h
              </span>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-[#717887] mb-1.5">
                    Your Name / Organization
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Sharma"
                    className="w-full px-3.5 py-2.5 bg-[#0e1017] border border-[#1b1f2c] rounded-lg text-xs text-[#e4e8f0] placeholder-[#4e5564] focus:outline-none focus:border-[#4d566d] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-[#717887] mb-1.5">
                    Your Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-3.5 py-2.5 bg-[#0e1017] border border-[#1b1f2c] rounded-lg text-xs text-[#e4e8f0] placeholder-[#4e5564] focus:outline-none focus:border-[#4d566d] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono text-[#717887] mb-1.5">
                  Project Brief or Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about what you're building, the challenge at hand, or the role you're looking to fill..."
                  className="w-full px-3.5 py-2.5 bg-[#0e1017] border border-[#1b1f2c] rounded-lg text-xs text-[#e4e8f0] placeholder-[#4e5564] focus:outline-none focus:border-[#4d566d] transition-colors resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
                <span className="text-[11px] font-mono text-[#545b6a]">
                  Directly dispatched to krishnchomal08@gmail.com
                </span>

                <button
                  type="submit"
                  className="px-5 py-2 bg-[#12151e] hover:bg-[#1a1e2b] text-[#e4e8f0] hover:text-white border border-[#212635] rounded-lg text-xs font-medium tracking-tight transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-amber-400" />
                  <span>Send Message</span>
                </button>
              </div>

              {formSent && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-xs font-mono text-emerald-400 text-center">
                  Opening your default mail client with message pre-filled...
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
