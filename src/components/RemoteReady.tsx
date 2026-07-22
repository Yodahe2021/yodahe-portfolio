import React from 'react';
import { Globe2, ShieldCheck, Clock, MessageSquareCode } from 'lucide-react';

export const RemoteReady: React.FC = () => {
  return (
    <section className="py-20 bg-[#0a0e16]/60 border-y border-[#223052]">
      <div className="max-w-[1040px] mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#00ff9d]/10 border border-[#00ff9d]/30 rounded-full">
            <Globe2 size={14} className="text-[#00ff9d]" />
            <span className="font-mono-tech text-[#f4fff3] text-[10px] uppercase tracking-widest">
              Global Operations Protocol
            </span>
          </div>

          <h2 className="font-headline text-3xl font-bold text-white tracking-tight leading-tight">
            Designed for Global Collaboration.
          </h2>

          <div className="space-y-4">
            <div className="glass-card p-5 rounded-xl border-l-4 border-l-[#00ff9d] space-y-2">
              <h3 className="font-headline text-white font-semibold flex items-center gap-2 text-base">
                <ShieldCheck size={18} className="text-[#00ff9d]" />
                Independent Ownership
              </h3>
              <p className="font-['IBM_Plex_Sans'] text-xs text-[#8A96AB] leading-relaxed">
                Proactive problem-solving with full task accountability. From initial requirements gathering to deployment and post-launch monitoring.
              </p>
            </div>

            <div className="glass-card p-5 rounded-xl border-l-4 border-l-[#3DDC97] space-y-2">
              <h3 className="font-headline text-white font-semibold flex items-center gap-2 text-base">
                <MessageSquareCode size={18} className="text-[#3DDC97]" />
                Clear Asynchronous Communication
              </h3>
              <p className="font-['IBM_Plex_Sans'] text-xs text-[#8A96AB] leading-relaxed">
                Detailed architecture diagrams, structured documentation, concise daily updates, and well-commented code repositories.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Animated Global Radar Node */}
        <div className="glass-card p-8 rounded-2xl border border-[#223052] flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-[#00ff9d]/5 via-transparent to-transparent pointer-events-none" />

          {/* Radar Scanner Ring */}
          <div className="relative w-48 h-48 rounded-full border border-[#00e38b]/30 flex items-center justify-center my-4">
            <div className="absolute inset-2 rounded-full border border-[#00e38b]/20" />
            <div className="absolute inset-8 rounded-full border border-[#00e38b]/10" />
            <div className="w-12 h-12 rounded-full bg-[#00ff9d]/20 border border-[#00ff9d] flex items-center justify-center animate-pulse">
              <Globe2 size={24} className="text-[#00ff9d]" />
            </div>

            {/* Orbiting Satellite Node */}
            <div className="absolute inset-0 animate-spin [animation-duration:12s]">
              <div className="w-3 h-3 bg-[#00ff9d] rounded-full shadow-[0_0_10px_#00ff9d] absolute -top-1.5 left-1/2 -translate-x-1/2" />
            </div>
          </div>

          <div className="font-mono-tech text-xs text-[#00e38b] uppercase tracking-wider font-semibold mt-2">
            // ASYNCHRONOUS_ORCHESTRATION_ACTIVE
          </div>
          <p className="font-['IBM_Plex_Sans'] text-xs text-[#8A96AB] mt-2 max-w-xs">
            100% remote operational readiness across UTC-8 to UTC+3 time zones.
          </p>

          <div className="flex gap-3 mt-4 text-[10px] font-mono-tech text-[#3DDC97]">
            <span className="bg-[#0a0e16] px-2.5 py-1 rounded border border-[#223052] flex items-center gap-1">
              <Clock size={10} /> LATENCY: 0.12ms
            </span>
            <span className="bg-[#0a0e16] px-2.5 py-1 rounded border border-[#223052]">
              Uptime: 99.9%
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
