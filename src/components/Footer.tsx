import React, { useState } from 'react';
import { DocModal } from './DocModal';
import { Sparkles, Linkedin, Github, Mail, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const [docType, setDocType] = useState<'docs' | 'privacy' | 'terms' | null>(null);
  const contactEmail = 'yodahetsegaye@gmail.com';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 bg-white py-12">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-8 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-headline font-bold text-xs flex items-center justify-center">
                YT
              </div>
              <span className="font-headline font-bold text-slate-900 text-base">
                Yodahe Tsegaye
              </span>
              <span className="text-xs text-slate-400 font-mono-tech">• Automation Engineer</span>
            </div>
            <p className="text-xs text-slate-500 max-w-sm">
              Empowering organizations with robust Power Platform, n8n, Dataverse, and API automation systems.
            </p>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${contactEmail}`}
              className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 hover:text-emerald-600 transition-colors"
              title={`Email: ${contactEmail}`}
            >
              <Mail size={16} />
            </a>
            <a
              href="https://github.com/Yodahe2021"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-colors"
              title="GitHub Profile"
            >
              <Github size={16} />
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 hover:text-emerald-600 transition-colors"
              title="LinkedIn Profile"
            >
              <Linkedin size={16} />
            </a>

            <button
              onClick={scrollToTop}
              className="ml-2 p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
              title="Scroll to top"
            >
              <ArrowUp size={14} />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Yodahe Tsegaye. All rights reserved. • <a href={`mailto:${contactEmail}`} className="text-emerald-700 hover:underline">{contactEmail}</a>
          </div>

          <div className="flex flex-wrap gap-5 font-mono-tech text-xs">
            <button
              onClick={() => setDocType('docs')}
              className="hover:text-emerald-600 transition-colors cursor-pointer"
            >
              System Documentation
            </button>
            <button
              onClick={() => setDocType('privacy')}
              className="hover:text-emerald-600 transition-colors cursor-pointer"
            >
              Privacy Protocol
            </button>
            <button
              onClick={() => setDocType('terms')}
              className="hover:text-emerald-600 transition-colors cursor-pointer"
            >
              SLA & Terms
            </button>
          </div>
        </div>
      </div>

      {docType && <DocModal type={docType} onClose={() => setDocType(null)} />}
    </footer>
  );
};
