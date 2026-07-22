import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenDeployModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDeployModal }) => {
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['stack', 'method', 'projects', 'contact'];
      let current = '';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180 && rect.bottom >= 180) {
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
    { label: 'Stack', href: '#stack', id: 'stack' },
    { label: 'Method', href: '#method', id: 'method' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-[#10131b]/80 backdrop-blur-lg border-b border-[#223052] shadow-[0_0_40px_rgba(0,255,157,0.05)]">
      <nav className="flex justify-between items-center max-w-[1040px] mx-auto px-6 h-20">
        <a href="#" className="flex items-center gap-4 group">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFPUdL1yCp59z2reST70fLaMiGehzyi52TWfPXS4gZe9L8le12I78nC6g7vIUp-mGHJWO8dDCdTMBNtExGeAXLKfMgdP1NjmzO_rY840LCAzkxSfhyDCmOQJbbeesIAHKCzfcgkUGUidqOlJzIvDIbk7WitqTtx8ZY9PtDVay8K_l9dfNtDVUi8oDX2mup_o1SMpg7dyEAUM7ly6wPJXVGDTI0yeZMlz_I_vdgj6bhkcTNmXqpwZ24mwzLQsO9KlawQI2IcXYYJWwR"
            alt="YODAHE AUTOMATION LOGO"
            className="h-10 w-auto group-hover:scale-105 transition-transform"
          />
          <span className="font-headline text-xl font-bold text-[#e0e2ed] tracking-tighter hidden sm:block uppercase">
            //AUTOMATA_SYS
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-6 items-center">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`font-mono-tech text-xs uppercase tracking-widest transition-colors ${
                  isActive
                    ? 'text-[#00e38b] border-b-2 border-[#00e38b] pb-1'
                    : 'text-[#8A96AB] hover:text-[#f4fff3]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenDeployModal}
            className="bg-[#00ff9d] text-[#007143] px-6 py-2 rounded-lg font-mono-tech text-xs uppercase tracking-widest font-bold hover:brightness-110 active:scale-95 transition-all glow-accent shimmer-btn cursor-pointer"
          >
            Deploy_Now
          </button>

          {/* Mobile menu toggle button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#e0e2ed] hover:text-[#00ff9d] p-2 rounded-lg border border-[#223052]"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#10131b] border-b border-[#223052] px-6 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block font-mono-tech text-xs uppercase tracking-widest text-[#8A96AB] hover:text-[#00ff9d] py-2"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
