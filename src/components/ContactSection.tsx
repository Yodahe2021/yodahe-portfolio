import React, { useState } from 'react';
import { HandshakeModal } from './HandshakeModal';
import { Linkedin, Send, Terminal, Shield, Mail } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [showHandshake, setShowHandshake] = useState(false);

  return (
    <section className="py-24 relative overflow-hidden" id="contact">
      <div className="max-w-[1040px] mx-auto px-6 text-center">
        <div className="glass-card p-8 sm:p-12 rounded-3xl border border-[#223052] relative z-10 space-y-8 bg-gradient-to-b from-[#121B31]/90 to-[#0a0e16]/90">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#00ff9d]/10 border border-[#00ff9d]/30 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#00ff9d] animate-ping" />
            <span className="font-mono-tech text-[#00ff9d] text-[10px] uppercase tracking-widest">
              Available For Workflow Architecture
            </span>
          </div>

          <h2 className="font-headline text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Let's Automate Your Future.
          </h2>

          <p className="font-['IBM_Plex_Sans'] text-[#8A96AB] text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Ready to eliminate manual bottlenecks and transform complex operational tasks into seamless digital systems? Connect with Yodahe Tsegaye.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <button
              onClick={() => setShowHandshake(true)}
              className="bg-[#00ff9d] text-[#007143] px-8 py-3.5 rounded-lg font-mono-tech text-xs uppercase tracking-widest font-bold glow-accent hover:scale-105 transition-all flex items-center gap-2 cursor-pointer shimmer-btn"
            >
              <Terminal size={16} />
              Initiate_Handshake
            </button>

            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#223052] bg-[#0a0e16]/80 text-[#e0e2ed] px-8 py-3.5 rounded-lg font-mono-tech text-xs uppercase tracking-widest hover:border-[#00ff9d] hover:text-[#00ff9d] transition-colors flex items-center gap-2"
            >
              <Linkedin size={16} />
              LinkedIn_Profile
            </a>
          </div>

          <div className="pt-6 border-t border-[#223052]/50 flex flex-wrap justify-center items-center gap-4 text-[10px] font-mono-tech text-[#8A96AB]">
            <span className="flex items-center gap-1.5">
              <Shield size={12} className="text-[#00ff9d]" />
              ENCRYPTED_CONNECTION
            </span>
            <span>•</span>
            <span className="text-[#00e38b]">v.3.4.1-STABLE</span>
            <span>•</span>
            <span className="text-[#3DDC97]">AVAILABLE_FOR_WORK</span>
          </div>
        </div>
      </div>

      {showHandshake && <HandshakeModal onClose={() => setShowHandshake(false)} />}
    </section>
  );
};
