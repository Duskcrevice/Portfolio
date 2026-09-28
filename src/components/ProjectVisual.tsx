import React, { useState } from 'react';
import { 
  Play, 
  Volume2, 
  CheckCircle2, 
  Sparkles, 
  Globe, 
  TrendingUp, 
  Film, 
  Zap,
  Activity,
  Layers,
  Terminal
} from 'lucide-react';

interface ProjectVisualProps {
  projectId: string;
  onOpenDetails?: () => void;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ projectId, onOpenDetails }) => {
  const [vaaniActiveTopic, setVaaniActiveTopic] = useState<'gravity' | 'fractions'>('gravity');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [auditTab, setAuditTab] = useState<'overview' | 'findings'>('overview');

  if (projectId === 'vaani-ai') {
    return (
      <div className="relative w-full min-h-[380px] bg-[#090b10] rounded-lg overflow-hidden border border-[#1b1f2b] flex flex-col group/visual select-none">
        {/* Subtle engineering grid */}
        <div 
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: '28px 28px'
          }}
        />

        {/* Minimal Studio Breadcrumb Chrome (No fake macOS traffic dots) */}
        <div className="relative z-10 flex items-center justify-between px-4 py-2.5 border-b border-[#171a25] bg-[#0c0e15]">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span className="text-[11px] font-mono text-[#8b919e] flex items-center gap-1.5">
              <span className="text-[#d8dce6]">vaani-engine</span>
              <span className="text-[#414756]">/</span>
              <span>santhali-phonetics-v2.0</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-[#7e8594] border border-[#1e2230] px-2 py-0.5 rounded">
              Acoustic Synthesis
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
              <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
              Online
            </span>
          </div>
        </div>

        {/* Studio Content Canvas */}
        <div className="relative z-10 p-5 flex-1 flex flex-col justify-between gap-4">
          {/* Top interactive topic switcher */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-1 p-0.5 bg-[#10131c] rounded-md border border-[#1e2330]">
              <button 
                onClick={(e) => { e.stopPropagation(); setVaaniActiveTopic('gravity'); }}
                className={`px-2.5 py-1 text-[11px] font-medium rounded transition-all cursor-pointer ${
                  vaaniActiveTopic === 'gravity' 
                    ? 'bg-[#1b202c] text-[#f2f4f8]' 
                    : 'text-[#7d8493] hover:text-[#c4cad6]'
                }`}
              >
                Physics: Gravitational Force
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); setVaaniActiveTopic('fractions'); }}
                className={`px-2.5 py-1 text-[11px] font-medium rounded transition-all cursor-pointer ${
                  vaaniActiveTopic === 'fractions' 
                    ? 'bg-[#1b202c] text-[#f2f4f8]' 
                    : 'text-[#7d8493] hover:text-[#c4cad6]'
                }`}
              >
                Math: Visual Fractions
              </button>
            </div>

            <div className="flex items-center gap-2 text-[11px] font-mono text-[#717887]">
              <span>Latency: 740ms</span>
              <span>·</span>
              <span>TTS: Neural Santhali</span>
            </div>
          </div>

          {/* Bilingual Dual-Script Vernacular Card */}
          <div className="bg-[#0f121a] rounded-lg border border-[#1c212e] p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-amber-400/90 block mb-1">
                  Ol Chiki Script & Phonetic Rendering
                </span>
                <p className="text-[14px] font-semibold text-[#f2f4f8]">
                  {vaaniActiveTopic === 'gravity' 
                    ? 'ᱚᱛ ᱟᱨ ᱵᱮᱨ ᱛᱟᱞᱟ ᱨᱮ ᱚᱨ ᱥᱟᱺᱦᱤᱡ ᱫᱟᱲᱮ (Gravity in Santhali)'
                    : 'ᱦᱟᱹᱴᱤᱧ ᱞᱮᱠᱷᱟ ᱟᱨ ᱵᱟᱨ ᱦᱟᱹᱴᱤᱧ (Visual Fraction Divisions)'}
                </p>
                <p className="text-xs text-[#8e96a4] mt-1 font-mono">
                  {vaaniActiveTopic === 'gravity'
                    ? 'Ot aar ber tala re or sãhĩj daare — "The invisible pulling force holding earth in orbit"'
                    : 'Hatiñ lekha aar baar hatiñ — "Dividing whole units into equal proportional shares"'}
                </p>
              </div>

              {/* Audio Play Trigger */}
              <button 
                onClick={(e) => { e.stopPropagation(); setIsPlayingAudio(!isPlayingAudio); }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#171b26] hover:bg-[#202534] text-[#e0e4ee] border border-[#272c3d] rounded-md text-xs font-mono transition-all shrink-0 cursor-pointer"
              >
                {isPlayingAudio ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5 animate-pulse text-amber-400" />
                    <span className="text-amber-300">Speaking...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current text-[#9ca3b0]" />
                    <span>Play Audio</span>
                  </>
                )}
              </button>
            </div>

            {/* Simulated Live Audio Waveform */}
            <div className="pt-2 border-t border-[#181c26] flex items-center justify-between gap-3">
              <div className="flex items-center gap-1 flex-1 h-7 px-2 bg-[#090b10] rounded border border-[#161a24]">
                {[4, 12, 20, 16, 8, 22, 28, 14, 19, 26, 12, 18, 24, 15, 9, 21, 27, 18, 14, 25, 20, 10, 16, 22].map((height, idx) => (
                  <span 
                    key={idx}
                    className={`w-1 rounded-full transition-all duration-300 ${
                      isPlayingAudio 
                        ? 'bg-amber-400 animate-pulse' 
                        : idx < 14 ? 'bg-amber-400/80' : 'bg-[#222736]'
                    }`}
                    style={{ 
                      height: isPlayingAudio ? `${Math.max(6, (height * (idx % 2 === 0 ? 1.2 : 0.8))) % 24}px` : `${height * 0.7}px` 
                    }}
                  />
                ))}
              </div>
              <span className="text-[10px] font-mono text-[#717887] shrink-0">
                {isPlayingAudio ? '00:03 / 00:14' : '44.1 kHz Wave'}
              </span>
            </div>
          </div>

          {/* Bottom AI Simplification Snippet */}
          <div className="bg-[#0c0e14] rounded-md border border-[#181c26] p-3 text-xs text-[#8e96a4] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>
                Adaptive Vernacular Tutor: Conceptual explanation grounded in NCERT Grade 8 syllabus.
              </span>
            </div>
            <span className="text-[10px] font-mono text-[#5f6674] shrink-0">Gemini 2.5 Multi-Modal</span>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'ai-website-audit') {
    return (
      <div className="relative w-full min-h-[380px] bg-[#090b10] rounded-lg overflow-hidden border border-[#1b1f2b] flex flex-col group/visual select-none">
        {/* Engineering grid */}
        <div 
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: '28px 28px'
          }}
        />

        {/* Minimal Studio Breadcrumb Chrome */}
        <div className="relative z-10 flex items-center justify-between px-4 py-2.5 border-b border-[#171a25] bg-[#0c0e15]">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span className="text-[11px] font-mono text-[#8b919e] flex items-center gap-1.5">
              <Globe className="w-3 h-3 text-[#727a8a]" />
              <span className="text-[#d8dce6]">https://heritage-crafts-jaipur.org</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-[#7e8594] border border-[#1e2230] px-2 py-0.5 rounded">
              Playwright Cluster
            </span>
            <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
              Score: 89/100
            </span>
          </div>
        </div>

        {/* Inspector Body Canvas */}
        <div className="relative z-10 p-5 flex-1 flex flex-col justify-between gap-4">
          {/* Quick metric scorecards */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-[#0f121a] p-3 rounded-md border border-[#1c212e]">
              <div className="text-[10px] font-mono text-[#7e8594]">UX & Hierarchy</div>
              <div className="text-base font-bold text-[#f2f4f8] font-mono mt-0.5">88<span className="text-xs text-[#7e8594] font-normal">/100</span></div>
              <div className="text-[10px] text-emerald-400 flex items-center gap-1 mt-1">
                <CheckCircle2 className="w-3 h-3" /> Visual Flow Clear
              </div>
            </div>

            <div className="bg-[#0f121a] p-3 rounded-md border border-[#1c212e]">
              <div className="text-[10px] font-mono text-[#7e8594]">Mobile Tap Targets</div>
              <div className="text-base font-bold text-amber-400 font-mono mt-0.5">74<span className="text-xs text-[#7e8594] font-normal">/100</span></div>
              <div className="text-[10px] text-amber-400 flex items-center gap-1 mt-1">
                <Zap className="w-3 h-3" /> 2 Overlaps Detected
              </div>
            </div>

            <div className="bg-[#0f121a] p-3 rounded-md border border-[#1c212e]">
              <div className="text-[10px] font-mono text-[#7e8594]">Conversion CTA</div>
              <div className="text-base font-bold text-cyan-400 font-mono mt-0.5">92<span className="text-xs text-[#7e8594] font-normal">/100</span></div>
              <div className="text-[10px] text-cyan-400 flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3" /> High Contrast
              </div>
            </div>
          </div>

          {/* Actionable finding cards */}
          <div className="bg-[#0f121a] p-4 rounded-md border border-[#1c212e] space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400/90 font-medium">
                Actionable AI Diagnosis & Fix
              </span>
              <div className="flex items-center gap-1.5">
                <button 
                  onClick={(e) => { e.stopPropagation(); setAuditTab('overview'); }}
                  className={`text-[10px] font-mono px-2 py-0.5 rounded cursor-pointer ${auditTab === 'overview' ? 'bg-[#1e2330] text-white' : 'text-[#7e8594]'}`}
                >
                  Finding #1
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); setAuditTab('findings'); }}
                  className={`text-[10px] font-mono px-2 py-0.5 rounded cursor-pointer ${auditTab === 'findings' ? 'bg-[#1e2330] text-white' : 'text-[#7e8594]'}`}
                >
                  Finding #2
                </button>
              </div>
            </div>

            {auditTab === 'overview' ? (
              <div className="space-y-1.5 text-xs">
                <div className="p-2.5 bg-[#090b10] rounded border border-[#171b26]">
                  <span className="text-amber-400 font-medium">Issue:</span> Primary CTA "Book Consultation" falls below mobile fold with 2.8:1 contrast ratio.
                </div>
                <div className="p-2.5 bg-[#090b10] rounded border border-[#171b26] text-[#8e96a4] font-mono text-[11px]">
                  <span className="text-emerald-400 font-sans font-medium">Recommended Fix:</span> Apply <code className="text-cyan-300">bg-[#0f172a] text-[#ffffff] px-6 py-3</code> to raise contrast to 12.4:1 and boost conversions by ~18%.
                </div>
              </div>
            ) : (
              <div className="space-y-1.5 text-xs">
                <div className="p-2.5 bg-[#090b10] rounded border border-[#171b26]">
                  <span className="text-amber-400 font-medium">Issue:</span> Navigation hamburger menu has 32px touch target, failing WCAG minimum 44px on mobile viewport.
                </div>
                <div className="p-2.5 bg-[#090b10] rounded border border-[#171b26] text-[#8e96a4] font-mono text-[11px]">
                  <span className="text-emerald-400 font-sans font-medium">Recommended Fix:</span> Expand touch target padding to <code className="text-cyan-300">p-3.5</code> with active focus-visible indicator ring.
                </div>
              </div>
            )}
          </div>

          {/* Live DOM capture indicator */}
          <div className="flex items-center justify-between text-[11px] font-mono text-[#717887]">
            <span>Automated DOM Traversal</span>
            <span>·</span>
            <span>Gemini Reasoning Synthesis</span>
            <span>·</span>
            <span className="text-emerald-400">Ready in 28s</span>
          </div>
        </div>
      </div>
    );
  }

  // ai-video-automation
  return (
    <div className="relative w-full min-h-[380px] bg-[#090b10] rounded-lg overflow-hidden border border-[#1b1f2b] flex flex-col group/visual select-none">
      {/* Engineering grid */}
      <div 
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '28px 28px'
        }}
      />

      {/* Minimal Studio Breadcrumb Chrome */}
      <div className="relative z-10 flex items-center justify-between px-4 py-2.5 border-b border-[#171a25] bg-[#0c0e15]">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
          <span className="text-[11px] font-mono text-[#8b919e] flex items-center gap-1.5">
            <Film className="w-3 h-3 text-rose-400/80" />
            <span className="text-[#d8dce6]">pipeline_headless_9x16.sh</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-[#7e8594] border border-[#1e2230] px-2 py-0.5 rounded">
            FFmpeg Engine
          </span>
          <span className="text-[10px] font-mono text-rose-300 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
            Render: 94%
          </span>
        </div>
      </div>

      {/* Video Studio Canvas */}
      <div className="relative z-10 p-5 flex-1 flex flex-col justify-between gap-4">
        {/* Split top: video mockup viewport + active script prompt */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Vertical 9:16 Mockup Frame */}
          <div className="md:col-span-5 bg-[#06070a] rounded-md border border-[#181c26] p-3 flex flex-col justify-between relative overflow-hidden h-36">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
            
            <div className="relative z-20 flex items-center justify-between text-[10px] font-mono text-white/70">
              <span>00:18 / 00:58</span>
              <span className="px-1.5 py-0.5 bg-rose-500/20 text-rose-200 border border-rose-500/30 rounded text-[9px]">1080x1920</span>
            </div>

            {/* Simulated Animated Subtitle Overlay */}
            <div className="relative z-20 text-center px-1">
              <span className="inline-block text-[11px] font-bold tracking-tight text-white bg-black/80 px-2 py-0.5 rounded shadow">
                HOW <span className="text-amber-400">QUANTUM</span> COMPUTERS THINK
              </span>
              <p className="text-[9px] font-mono text-[#a6adb8] mt-1">
                Whisper Audio Sync (±12ms)
              </p>
            </div>
          </div>

          {/* Right side: Orchestration Steps */}
          <div className="md:col-span-7 bg-[#0f121a] rounded-md border border-[#1c212e] p-3 flex flex-col justify-between text-xs">
            <span className="text-[10px] font-mono uppercase text-rose-400/90 tracking-wider">
              Automated Assembly Track
            </span>

            <div className="space-y-1.5 my-1">
              <div className="flex items-center justify-between text-[11px] p-1.5 bg-[#090b10] rounded border border-[#161a24]">
                <span className="text-[#c4cad6] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" /> 1. Concept to Script Draft
                </span>
                <span className="text-[10px] font-mono text-emerald-400">Gemini 2.5</span>
              </div>
              <div className="flex items-center justify-between text-[11px] p-1.5 bg-[#090b10] rounded border border-[#161a24]">
                <span className="text-[#c4cad6] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" /> 2. Neural Audio & Timestamps
                </span>
                <span className="text-[10px] font-mono text-emerald-400">TTS + Whisper</span>
              </div>
              <div className="flex items-center justify-between text-[11px] p-1.5 bg-[#090b10] rounded border border-[#161a24]">
                <span className="text-[#c4cad6] flex items-center gap-1.5">
                  <Activity className="w-3 h-3 text-rose-400 animate-spin" /> 3. FFmpeg Composition
                </span>
                <span className="text-[10px] font-mono text-rose-400">Processing...</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-[#717887]">
              <span>Format: 9:16 Vertical</span>
              <span>·</span>
              <span>Bitrate: 8.5 Mbps</span>
            </div>
          </div>
        </div>

        {/* Bottom Multi-Track Timeline Visualizer */}
        <div className="bg-[#0f121a] p-3 rounded-md border border-[#1c212e] space-y-1.5">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#717887]">
            <span>Timeline Tracks (Headless Compositor)</span>
            <span>Duration: 58.4s</span>
          </div>

          {/* Track 1: Video Frames */}
          <div className="h-3.5 bg-[#08090d] rounded flex items-center overflow-hidden gap-1 px-1 border border-[#161922]">
            <span className="text-[8px] font-mono text-[#555d6c] w-10 shrink-0">VIDEO</span>
            <div className="h-2 flex-1 bg-gradient-to-r from-rose-500/40 via-purple-500/40 to-blue-500/40 rounded-sm" />
          </div>

          {/* Track 2: Audio Voice */}
          <div className="h-3.5 bg-[#08090d] rounded flex items-center overflow-hidden gap-1 px-1 border border-[#161922]">
            <span className="text-[8px] font-mono text-[#555d6c] w-10 shrink-0">AUDIO</span>
            <div className="h-2 flex-1 bg-amber-400/40 rounded-sm flex items-center justify-around px-1">
              {[...Array(20)].map((_, i) => (
                <span key={i} className="w-0.5 h-1.5 bg-amber-300 rounded-full" />
              ))}
            </div>
          </div>

          {/* Track 3: Captions */}
          <div className="h-3.5 bg-[#08090d] rounded flex items-center overflow-hidden gap-1 px-1 border border-[#161922]">
            <span className="text-[8px] font-mono text-[#555d6c] w-10 shrink-0">SUBS</span>
            <div className="h-2 flex-1 bg-cyan-400/30 rounded-sm" />
          </div>
        </div>
      </div>
    </div>
  );
};
