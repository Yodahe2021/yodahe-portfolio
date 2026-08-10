import React, { useState } from 'react';
import { Project } from '../types';
import { X, Play, CheckCircle2, Cpu, FileText, Check, Layers, ArrowRight, Clock, Sparkles } from 'lucide-react';

interface CaseStudyModalProps {
  project: Project;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'simulation'>('overview');
  const [simRunning, setSimRunning] = useState(false);
  const [simStepIndex, setSimStepIndex] = useState(0);

  const handleRunSimulation = () => {
    setSimRunning(true);
    setSimStepIndex(0);
    const interval = setInterval(() => {
      setSimStepIndex((prev) => {
        if (prev < project.workflowSteps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setSimRunning(false);
          return prev;
        }
      });
    }, 1100);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white max-w-3xl w-full p-6 sm:p-8 rounded-2xl relative border border-slate-200 shadow-2xl max-h-[90vh] overflow-y-auto terminal-scroll">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-full border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div className="flex flex-wrap items-center gap-2 mb-2 pr-8">
          <span className="text-[11px] font-mono-tech uppercase font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
            {project.category}
          </span>
          <span className="text-[11px] font-mono-tech text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded">
            Status: {project.status}
          </span>
        </div>

        <h3 className="font-headline text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
          {project.title}
        </h3>

        {/* Navigation Tabs */}
        <div className="flex gap-2 border-b border-slate-200 pb-2 mb-6 font-mono-tech text-xs overflow-x-auto">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'overview'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <FileText size={14} /> Overview & ROI
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'architecture'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Cpu size={14} /> System Architecture
          </button>
          <button
            onClick={() => setActiveTab('simulation')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'simulation'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Play size={14} /> Live Step Simulation
          </button>
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <p className="text-slate-700 text-sm leading-relaxed">
              {project.fullDescription}
            </p>

            {/* Problem & Solution Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-red-50/50 p-4 rounded-xl border border-red-100">
                <div className="text-xs font-mono-tech font-bold text-red-700 uppercase mb-1.5 flex items-center gap-1.5">
                  <span>// PROBLEM STATEMENT</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{project.problem}</p>
              </div>

              <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100">
                <div className="text-xs font-mono-tech font-bold text-emerald-800 uppercase mb-1.5 flex items-center gap-1.5">
                  <span>// AUTOMATED SOLUTION</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{project.solution}</p>
              </div>
            </div>

            {/* Before vs After Impact Box */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
              <div className="font-bold text-slate-900 uppercase tracking-wider mb-2">
                Operational Transition
              </div>
              <div className="flex items-start gap-2">
                <span className="font-mono-tech text-[10px] font-bold text-red-600 bg-red-50 border border-red-200 px-1.5 py-0.5 rounded shrink-0 uppercase">
                  Before
                </span>
                <span className="text-slate-500">{project.before}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-mono-tech text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded shrink-0 uppercase">
                  After
                </span>
                <span className="text-slate-800 font-semibold">{project.after}</span>
              </div>
            </div>

            {/* Key Metrics */}
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
                Key Performance Indicators (KPIs)
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {project.metrics.map((m, idx) => (
                  <div key={idx} className="bg-slate-50 p-3.5 rounded-xl text-center border border-slate-200">
                    <div className="font-headline text-2xl font-bold text-emerald-700">{m.value}</div>
                    <div className="font-mono-tech text-[10px] text-slate-800 font-semibold uppercase mt-1">{m.label}</div>
                    {m.hint && <div className="text-[10px] text-slate-500 mt-0.5">{m.hint}</div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Architecture */}
        {activeTab === 'architecture' && (
          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-mono-tech text-emerald-800 font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Layers size={14} />
                <span>Multi-Layer System Architecture</span>
              </h4>
              <div className="space-y-2.5">
                {project.architecture.map((layer, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs text-slate-800"
                  >
                    <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-mono-tech text-[10px] font-bold shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="leading-relaxed">{layer}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies used pill list */}
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                Tech Stack Components
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-mono-tech bg-slate-100 text-slate-700 px-3 py-1 rounded-lg border border-slate-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Simulation */}
        {activeTab === 'simulation' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div className="text-xs text-slate-600">
                Run the interactive step-by-step trace of this workflow:
              </div>
              <button
                onClick={handleRunSimulation}
                disabled={simRunning}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer disabled:opacity-50 shimmer-btn"
              >
                <Play size={12} className={simRunning ? 'animate-spin' : ''} />
                <span>{simRunning ? 'Running...' : 'Run Simulation'}</span>
              </button>
            </div>

            <div className="space-y-3">
              {project.workflowSteps.map((step, idx) => {
                const isCurrent = simRunning && simStepIndex === idx;
                const isPassed = simStepIndex > idx || (!simRunning && simStepIndex === project.workflowSteps.length - 1);

                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border transition-all ${
                      isCurrent
                        ? 'border-emerald-500 bg-emerald-50/60 shadow-sm ring-2 ring-emerald-500/20'
                        : isPassed
                        ? 'border-emerald-200 bg-white shadow-xs'
                        : 'border-slate-200 bg-slate-50 opacity-70'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-bold text-slate-900 flex items-center gap-2">
                        {isPassed ? (
                          <CheckCircle2 size={15} className="text-emerald-600" />
                        ) : (
                          <span className="w-3.5 h-3.5 rounded-full border border-slate-400" />
                        )}
                        {step.step}
                      </span>
                      <span className="font-mono-tech text-[10px] text-emerald-700 font-semibold">
                        STEP 0{idx + 1}
                      </span>
                    </div>
                    <p className="font-mono-tech text-xs text-slate-600 pl-6 mb-1">{step.log}</p>
                    {step.detail && (
                      <p className="text-[11px] text-slate-500 pl-6">{step.detail}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-8 pt-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Close Case Study
          </button>
        </div>
      </div>
    </div>
  );
};
