import React, { useState } from 'react';
import { Project } from '../types';
import { X, Play, CheckCircle2, Cpu, FileText } from 'lucide-react';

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
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="glass-card max-w-3xl w-full p-6 sm:p-8 rounded-2xl relative border-2 border-[#00ff9d]/30 max-h-[90vh] overflow-y-auto terminal-scroll">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#8A96AB] hover:text-[#00ff9d] p-1.5 rounded-full border border-[#223052] transition-colors cursor-pointer"
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div className="flex flex-wrap items-center gap-3 mb-4 pr-8">
          <div className="flex gap-2">
            {project.tags.map((tag, i) => (
              <span
                key={i}
                className="bg-[#00ff9d]/10 border border-[#00ff9d]/30 text-[#00ff9d] px-2.5 py-0.5 rounded font-mono-tech text-[10px]"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="bg-[#0a0e16] border border-[#223052] text-[#3DDC97] px-2.5 py-0.5 rounded font-mono-tech text-[10px]">
            {project.status}
          </span>
        </div>

        <h3 className="font-headline text-2xl sm:text-3xl font-bold text-white mb-2">
          {project.title}
        </h3>

        {/* Navigation Tabs */}
        <div className="flex gap-4 border-b border-[#223052] pb-3 my-6 font-mono-tech text-xs">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-2 transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'overview'
                ? 'text-[#00ff9d] border-b-2 border-[#00ff9d] font-bold'
                : 'text-[#8A96AB] hover:text-white'
            }`}
          >
            <FileText size={14} /> Overview & Metrics
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`pb-2 transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'architecture'
                ? 'text-[#00ff9d] border-b-2 border-[#00ff9d] font-bold'
                : 'text-[#8A96AB] hover:text-white'
            }`}
          >
            <Cpu size={14} /> Architecture Stack
          </button>
          <button
            onClick={() => setActiveTab('simulation')}
            className={`pb-2 transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'simulation'
                ? 'text-[#00ff9d] border-b-2 border-[#00ff9d] font-bold'
                : 'text-[#8A96AB] hover:text-white'
            }`}
          >
            <Play size={14} /> Live Simulation
          </button>
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <p className="text-[#e0e2ed] text-sm leading-relaxed">
              {project.fullDescription}
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-[#0a0e16]/80 p-4 rounded-xl border border-[#223052]">
                <p className="text-xs font-mono-tech text-[#00e38b] mb-1">//PROBLEM STATEMENT</p>
                <p className="text-sm text-[#8A96AB]">{project.problem}</p>
              </div>
              <div className="bg-[#0a0e16]/80 p-4 rounded-xl border border-[#223052]">
                <p className="text-xs font-mono-tech text-[#3DDC97] mb-1">//MEASURED OUTCOME</p>
                <p className="text-sm text-[#8A96AB]">{project.outcome}</p>
              </div>
            </div>

            <div>
              <h4 className="font-mono-tech text-xs text-[#e0e2ed] uppercase tracking-wider mb-3 font-semibold">
                Deployment Key Performance Indicators
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {project.metrics.map((m, idx) => (
                  <div key={idx} className="bg-[#121B31] p-3 rounded-lg text-center border border-[#223052]">
                    <div className="font-headline text-xl font-bold text-[#00ff9d]">{m.value}</div>
                    <div className="font-mono-tech text-[10px] text-[#8A96AB] uppercase mt-1">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Architecture */}
        {activeTab === 'architecture' && (
          <div className="space-y-4">
            <h4 className="font-mono-tech text-xs text-[#00e38b] uppercase tracking-wider font-semibold">
              // Core Architectural Layers & Webhooks
            </h4>
            <div className="space-y-2">
              {project.architecture.map((layer, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-[#0a0e16] p-3 rounded-lg border border-[#223052] font-mono-tech text-xs text-[#e0e2ed]">
                  <span className="w-6 h-6 rounded bg-[#00ff9d]/10 text-[#00ff9d] flex items-center justify-center text-[10px] font-bold">
                    0{idx + 1}
                  </span>
                  <span>{layer}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Simulation */}
        {activeTab === 'simulation' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-mono-tech text-xs text-[#00e38b]">
                // Interactive Pipeline Stepper
              </span>
              <button
                onClick={handleRunSimulation}
                disabled={simRunning}
                className="bg-[#00ff9d] text-[#007143] px-4 py-1.5 rounded font-mono-tech text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <Play size={12} className={simRunning ? 'animate-spin' : ''} />
                {simRunning ? 'Executing...' : 'Run_Simulation'}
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
                        ? 'border-[#00ff9d] bg-[#00ff9d]/10 shadow-[0_0_15px_rgba(0,255,157,0.2)]'
                        : isPassed
                        ? 'border-[#3DDC97]/50 bg-[#0a0e16]'
                        : 'border-[#223052] bg-[#0a0e16]/50'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-mono-tech text-xs font-semibold text-white flex items-center gap-2">
                        {isPassed ? (
                          <CheckCircle2 size={14} className="text-[#3DDC97]" />
                        ) : (
                          <span className="w-3 h-3 rounded-full border border-[#8A96AB]" />
                        )}
                        {step.step}
                      </span>
                      <span className="font-mono-tech text-[10px] text-[#00e38b]">
                        STEP 0{idx + 1}
                      </span>
                    </div>
                    <p className="font-mono-tech text-xs text-[#8A96AB] pl-5">{step.log}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
