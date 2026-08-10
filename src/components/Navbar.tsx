import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Zap, 
  ArrowRight, 
  Mail, 
  Linkedin, 
  Github, 
  Sparkles, 
  Layers, 
  Play, 
  HelpCircle, 
  Calculator, 
  FolderKanban, 
  Cpu 
} from 'lucide-react';

interface NavbarProps {
  onOpenDeployModal: () => void;
  onOpenContactModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDeployModal, onOpenContactModal }) => {
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
      const sections = ['demo', 'projects', 'stack', 'method', 'calculator', 'faq', 'contact'];
      let current = '';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            current = section;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Live Simulator', href: '#demo', id: 'demo' },
    { label: 'Case Studies', href: '#projects', id: 'projects' },
    { label: 'Tech Stack', href: '#stack', id: 'stack' },
    { label: 'Methodology', href: '#method', id: 'method' },
    { label: 'ROI Calculator', href: '#calculator', id: 'calculator' },
    { label: 'FAQ', href: '#faq', id: 'faq' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Accent Gradient Line */}
      <div className="h-[2.5px] w-full bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-600 shadow-xs" />

      {/* Main Navbar Bar */}
      <div
        className={`w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] py-2.5'
            : 'bg-white/80 backdrop-blur-sm border-b border-slate-200/60 py-3.5'
        }`}
      >
        <nav className="max-w-[1180px] mx-auto px-4 sm:px-6 flex justify-between items-center">
          {/* Brand Identity / Logo */}
          <a href="#" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-500 text-white flex items-center justify-center font-headline font-bold text-base shadow-sm group-hover:scale-105 transition-all ring-2 ring-emerald-500/20">
              YT
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-headline text-base font-extrabold text-slate-900 leading-tight group-hover:text-emerald-600 transition-colors">
                  Yodahe Tsegaye
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200/80 text-[10px] font-mono-tech font-bold px-2 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  AVAILABLE
                </span>
              </div>
              <div className="text-[11px] font-mono-tech text-slate-500 font-medium">
                Automation & Workflow Engineer
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 bg-slate-100/70 p-1.5 rounded-xl border border-slate-200/70">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-white text-emerald-700 font-bold shadow-xs border border-slate-200/60'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Action Buttons & Social Channels */}
          <div className="flex items-center gap-2.5">
            {/* Social Shortcuts */}
            <div className="hidden sm:flex items-center gap-1 border-r border-slate-200 pr-2.5">
              <a
                href="https://github.com/Yodahe2021"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                title="GitHub Repository"
                aria-label="GitHub Profile"
              >
                <Github size={16} />
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-slate-500 hover:text-emerald-600 hover:bg-slate-100 transition-colors"
                title="LinkedIn Profile"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={16} />
              </a>
            </div>

            {/* Deploy Console Modal Trigger */}
            <button
              onClick={onOpenDeployModal}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100/80 hover:bg-slate-200/80 border border-slate-200 transition-all cursor-pointer shadow-2xs hover:shadow-xs"
              title="Test Automated Deployment Pipeline"
            >
              <Zap size={14} className="text-emerald-600" />
              <span>Deploy Console</span>
            </button>

            {/* Primary Action Button */}
            <button
              onClick={onOpenContactModal}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-sm hover:shadow hover:scale-[1.02] flex items-center gap-1.5 cursor-pointer shimmer-btn"
            >
              <Mail size={14} />
              <span>Let's Connect</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-slate-700 hover:text-emerald-600 p-2 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-xl px-6 py-5 space-y-4 animate-fadeIn">
          {/* Status pill in mobile drawer */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <span className="text-xs font-mono-tech text-slate-500 font-medium">NAVIGATION MENU</span>
            <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Available for Projects
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-xs font-semibold text-slate-700 hover:text-emerald-600 bg-slate-50 hover:bg-emerald-50/50 p-2.5 rounded-lg transition-colors border border-slate-100"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 flex gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDeployModal();
              }}
              className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 text-center border border-slate-200 flex items-center justify-center gap-1.5"
            >
              <Zap size={13} className="text-emerald-600" />
              <span>Deploy Console</span>
            </button>

            <a
              href="mailto:yodahetsegaye@gmail.com"
              className="py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 text-center border border-slate-200 flex items-center justify-center gap-1.5"
            >
              <Mail size={13} />
              <span>Email</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
