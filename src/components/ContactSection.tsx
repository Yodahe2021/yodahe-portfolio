import React, { useState } from 'react';
import { HandshakeModal } from './HandshakeModal';
import { Linkedin, Github, Send, Terminal, Shield, Mail, ArrowRight, CheckCircle2, MessageSquare, PhoneCall } from 'lucide-react';

interface ContactSectionProps {
  onOpenHandshakeModal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenHandshakeModal }) => {
  const contactEmail = 'yodahetsegaye2021@gmail.com';
  const mailtoLink = `mailto:${contactEmail}?subject=${encodeURIComponent('Automation Engineering Inquiry')}`;

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="contact">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white p-8 sm:p-14 rounded-3xl shadow-xl relative z-10 overflow-hidden text-center space-y-8">
          {/* Subtle glow decorative background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-400 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Available for Contract & Full-Time Roles</span>
          </div>

          {/* Headline */}
          <h2 className="font-headline text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-2xl mx-auto leading-tight">
            Ready to Automate Your Operations?
          </h2>

          {/* Subtitle */}
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Let's discuss how we can eliminate your team's manual bottlenecks, connect your software tools, and build scalable automated systems.
          </p>

          {/* Buttons & Direct Connect Channels */}
          <div className="flex flex-wrap justify-center items-center gap-4 pt-2">
            <button
              onClick={onOpenHandshakeModal}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-8 py-3.5 rounded-xl font-headline text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg hover:scale-105 flex items-center gap-2 cursor-pointer"
            >
              <MessageSquare size={16} />
              <span>Start Project Inquiry Form</span>
            </button>

            <a
              href={mailtoLink}
              className="border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2"
            >
              <Mail size={16} className="text-emerald-400" />
              <span>Email Directly</span>
            </a>

            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white px-5 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2"
              title="Connect on LinkedIn"
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </a>

            <a
              href="https://github.com/Yodahe2021"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white px-5 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2"
              title="View GitHub profile"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>
          </div>

          {/* Footer guarantees */}
          <div className="pt-8 border-t border-slate-800 flex flex-wrap justify-center items-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <Shield size={14} className="text-emerald-400" />
              <span>Confidential & Secure</span>
            </span>
            <span>•</span>
            <span className="text-slate-300 font-mono-tech">{contactEmail}</span>
            <span>•</span>
            <span className="text-emerald-400">Fast 24-Hour Response</span>
          </div>
        </div>
      </div>
    </section>
  );
};
