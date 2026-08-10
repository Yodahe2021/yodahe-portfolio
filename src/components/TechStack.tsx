import React, { useState } from 'react';
import { TECH_STACK_DATA } from '../data/techStack';
import { TechItem } from '../types';
import { Code, CheckCircle, X, Layers, Copy, Check, ExternalLink, Sparkles, Cpu } from 'lucide-react';

export const TechStack: React.FC = () => {
  const [selectedTech, setSelectedTech] = useState<TechItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [copied, setCopied] = useState<boolean>(false);

  const categories = ['ALL', 'Enterprise Low-Code', 'Open Orchestration', 'Data & Cloud', 'Pro-Code & DevOps'];

  const filteredItems = TECH_STACK_DATA.filter((item) => {
    if (activeCategory === 'ALL') return true;
    return item.category === activeCategory;
  });

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200" id="stack">
      <div className="max-w-[1140px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-full mb-3">
              <Cpu size={14} className="text-emerald-600" />
              <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
                Technical Stack & Tooling
              </span>
            </div>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-2">
              Engineered for Enterprise Scale & Speed
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-xl">
              I bridge visual low-code tools (Power Platform) with pro-code scripting (Python, Docker, REST APIs, n8n) to deliver robust, cost-effective automation systems.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200 shadow-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Tech Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedTech(item)}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                {/* Header row */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono-tech uppercase font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                    {item.badge}
                  </span>
                  <span className="text-[11px] font-mono-tech text-slate-400">
                    {item.category}
                  </span>
                </div>

                <h3 className="font-headline text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-1">
                  {item.name}
                </h3>

                <p className="text-xs font-mono-tech text-emerald-700 font-medium mb-3">
                  //{item.role}
                </p>

                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* Feature Bullet Points */}
                <div className="space-y-1.5 mb-4">
                  {item.features.slice(0, 2).map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-500">
                      <CheckCircle size={13} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inspect Action Footer */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-600 group-hover:text-emerald-700">
                <span className="flex items-center gap-1.5">
                  <Code size={13} />
                  <span>View Code & Architecture</span>
                </span>
                <span className="text-slate-400 group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Item Detail Modal */}
      {selectedTech && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white max-w-2xl w-full p-6 sm:p-8 rounded-2xl relative border border-slate-200 shadow-2xl max-h-[90vh] overflow-y-auto terminal-scroll">
            <button
              onClick={() => setSelectedTech(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-full border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-3 mb-2">
              <span className="text-[11px] font-mono-tech uppercase font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                {selectedTech.badge}
              </span>
              <span className="text-xs font-mono-tech text-slate-400">
                {selectedTech.category}
              </span>
            </div>

            <h3 className="font-headline text-2xl font-bold text-slate-900">
              {selectedTech.name}
            </h3>
            <p className="text-xs font-mono-tech text-emerald-700 font-semibold mb-4">
              Role: {selectedTech.role}
            </p>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-6 space-y-2">
              <div className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles size={14} className="text-emerald-600" />
                <span>Why I Implement It:</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {selectedTech.whyUseIt}
              </p>
            </div>

            <div className="space-y-3 mb-6">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Key Technical Capabilities
              </h4>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {selectedTech.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200/80"
                  >
                    <CheckCircle size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Code Sample snippet */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono-tech text-xs text-slate-600 font-semibold flex items-center gap-1.5">
                  <Code size={14} className="text-emerald-600" />
                  <span>Production Code / Config Example</span>
                </span>
                <button
                  onClick={() => handleCopyCode(selectedTech.codeSample)}
                  className="text-xs text-slate-600 hover:text-emerald-600 flex items-center gap-1 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check size={12} className="text-emerald-600" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy Snippet</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="bg-slate-900 text-emerald-400 p-4 rounded-xl text-xs font-mono-tech overflow-x-auto leading-relaxed border border-slate-800">
                {selectedTech.codeSample}
              </pre>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setSelectedTech(null)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
