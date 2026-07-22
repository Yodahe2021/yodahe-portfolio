import React, { useState } from 'react';
import { TECH_STACK_DATA } from '../data/techStack';
import { TechItem } from '../types';
import { Code, CheckCircle, X } from 'lucide-react';

export const TechStack: React.FC = () => {
  const [selectedTech, setSelectedTech] = useState<TechItem | null>(null);

  const getMaterialSymbol = (iconName: string) => {
    switch (iconName) {
      case 'power':
        return 'power';
      case 'autorenew':
        return 'autorenew';
      case 'database':
        return 'database';
      case 'conversion_path':
        return 'conversion_path';
      case 'deployed_code':
        return 'deployed_code';
      default:
        return 'code';
    }
  };

  return (
    <section className="py-16 bg-[#0a0e16]/50 border-y border-[#223052]/50" id="stack">
      <div className="max-w-[1040px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div>
            <h2 className="font-headline text-2xl sm:text-3xl font-semibold text-white uppercase tracking-tighter mb-2">
              Technical_Stack
            </h2>
            <p className="text-[#8A96AB] text-sm sm:text-base max-w-xl">
              Curated tools for high-availability enterprise automation and data orchestration.
            </p>
          </div>
          <div className="font-mono-tech text-xs text-[#00e38b] opacity-70 bg-[#121B31] px-3 py-1 rounded border border-[#223052]">
            STK_VER: 2024.01
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {TECH_STACK_DATA.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedTech(item)}
              className="glass-card p-6 rounded-lg group text-center cursor-pointer hover:-translate-y-1 transition-all"
            >
              <div className="text-[#f4fff3] group-hover:scale-110 group-hover:text-[#00ff9d] transition-all mb-4 flex justify-center">
                <span className="material-symbols-outlined text-4xl">
                  {getMaterialSymbol(item.icon)}
                </span>
              </div>
              <h3 className="font-mono-tech text-white uppercase text-sm mb-1 font-semibold">
                {item.name}
              </h3>
              <p className="text-[10px] font-mono-tech text-[#8A96AB] uppercase tracking-wider">
                {item.role}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Item Detail Modal */}
      {selectedTech && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-card max-w-2xl w-full p-6 sm:p-8 rounded-2xl relative border-2 border-[#00ff9d]/30 max-h-[90vh] overflow-y-auto terminal-scroll">
            <button
              onClick={() => setSelectedTech(null)}
              className="absolute top-4 right-4 text-[#8A96AB] hover:text-[#00ff9d] p-1 rounded-full border border-[#223052] transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className="material-symbols-outlined text-3xl text-[#00ff9d]">
                {getMaterialSymbol(selectedTech.icon)}
              </span>
              <div>
                <h3 className="font-headline text-2xl font-bold text-white uppercase">
                  {selectedTech.name}
                </h3>
                <span className="font-mono-tech text-xs text-[#00e38b] uppercase">
                  //{selectedTech.role}
                </span>
              </div>
            </div>

            <p className="text-[#8A96AB] text-sm mb-6 leading-relaxed">
              {selectedTech.description}
            </p>

            <div className="space-y-4 mb-6">
              <h4 className="font-mono-tech text-xs text-[#e0e2ed] uppercase tracking-wider font-bold">
                Key Architectural Capabilities
              </h4>
              <div className="grid sm:grid-cols-2 gap-3">
                {selectedTech.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-[#8A96AB] bg-[#0a0e16]/80 p-2.5 rounded border border-[#223052]">
                    <CheckCircle size={14} className="text-[#00ff9d] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Code Sample snippet */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono-tech text-xs text-[#00e38b] flex items-center gap-1">
                  <Code size={14} /> // Sample Code Spec
                </span>
              </div>
              <pre className="bg-[#0a0e16] p-4 rounded-xl text-xs font-mono-tech text-[#3DDC97] overflow-x-auto border border-[#223052] leading-relaxed">
                {selectedTech.codeSample}
              </pre>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
