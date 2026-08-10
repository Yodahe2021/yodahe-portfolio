import React, { useState, useEffect } from 'react';
import { Menu, X, Zap, ArrowRight, Layers, Cpu, FolderKanban, Calculator, Mail } from 'lucide-react';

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
      setScrolled(window.scrollY > 20);
      const sections = ['demo', 'stack', 'method', 'projects', 'calculator', 'contact'];
      let current = '';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 220 && rect.bottom >= 220) {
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
    { label: 'Flow Demo', href: '#demo', id: 'demo' },
    { label: 'Tech Stack', href: '#stack', id: 'stack' },
    { label: 'Methodology', href: '#method', id: 'method' },
    { label: 'Case Studies', href: '#projects', id: 'projects' },
    { label: 'ROI Calculator', href: '#calculator', id: 'calculator' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm py-3'
          : 'bg-white/80 backdrop-blur-sm border-b border-slate-200/60 py-4'
      }`}
    >
      <nav className="flex justify-between items-center max-w-[1140px] mx-auto px-6">
        {/* Logo and Brand */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center font-headline font-bold text-lg shadow-sm group-hover:scale-105 transition-transform">
            YT
          </div>
          <div>
            <div className="font-headline text-base font-bold text-slate-900 leading-tight group-hover:text-emerald-600 transition-colors">
              Yodahe Tsegaye
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-mono-tech text-slate-500">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Automation Engineer</span>
            </div>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex gap-7 items-center">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`text-xs font-semibold uppercase tracking-wider transition-colors relative py-1 ${
                  isActive
                    ? 'text-emerald-600 font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-emerald-500 rounded-full" />
                )}
              </a>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenDeployModal}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-all cursor-pointer"
            title="Open Solution Deployment Simulator"
          >
            <Zap size={14} className="text-emerald-600" />
            <span>Deploy Console</span>
          </button>

          <button
            onClick={onOpenContactModal}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all shadow-sm hover:shadow hover:scale-[1.02] flex items-center gap-1.5 cursor-pointer shimmer-btn"
          >
            <span>Let's Connect</span>
            <ArrowRight size={14} />
          </button>

          {/* Mobile menu toggle button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-slate-700 hover:text-emerald-600 p-2 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-6 py-4 space-y-3 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-semibold text-slate-700 hover:text-emerald-600 py-1.5"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-100 flex gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDeployModal();
              }}
              className="w-full py-2.5 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 text-center border border-slate-200"
            >
              Deploy Console
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
