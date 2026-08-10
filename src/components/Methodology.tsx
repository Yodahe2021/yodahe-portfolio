import React, { useState } from 'react';
import { Play, CheckCircle2, Terminal, ArrowRight, Sparkles, RefreshCw, Layers, ShieldCheck, Check } from 'lucide-react';

export const Methodology: React.FC = () => {
  const [isRunningSim, setIsRunningSim] = useState(false);
  const [currentSimStep, setCurrentSimStep] = useState<number | null>(null);
  const [simLogs, setSimLogs] = useState<string[]>([]);

  const phases = [
    {
      num: '01',
      title: 'Workflow Discovery & Audit',
      subtitle: 'Identify Bottlenecks & ROI',
      desc: 'We map the manual process step-by-step, calculate exact time and financial costs, and define acceptance criteria for automation.',
      deliverables: ['Process Architecture Flowchart', 'ROI & Time Savings Model', 'Data Source Inventory']
    },
    {
      num: '02',
      title: 'Data Schema & Security Architecture',
      subtitle: 'Build the Robust Core',
      desc: 'We structure Microsoft Dataverse or SQL relational tables, enforce strict column validation, and configure role-based access control.',
      deliverables: ['Relational Entity Modeling', 'RBAC Security Matrix', 'Dataverse Business Validation Rules']
    },
    {
      num: '03',
      title: 'Logic Flows & API Orchestration',
      subtitle: 'Connect Systems & Handlers',
      desc: 'We build Power Automate cloud flows and n8n webhook nodes with built-in retry logic, exception handling, and instant alerts.',
      deliverables: ['Multi-Branching Cloud Flows', 'API & Webhook Connectors', 'Error Trapping & Dead-Letter Logs']
    },
    {
      num: '04',
      title: 'User Interface & Automated Outputs',
      subtitle: 'Deploy & Hypercare',
      desc: 'We deliver intuitive Power Apps frontends, dynamic PDF/Word document generators, staff training, and 30 days of hypercare.',
      deliverables: ['Responsive Power Apps Portals', 'Automated PDF/Report Engine', '30-Day Post-Launch Hypercare']
    }
  ];

  const handleTestSimulation = () => {
    if (isRunningSim) return;
    setIsRunningSim(true);
    setCurrentSimStep(0);
    setSimLogs(['[PHASE 01: DISCOVERY] Initializing workflow audit & mapping data entities...']);

    setTimeout(() => {
      setCurrentSimStep(1);
      setSimLogs((prev) => [
        ...prev,
        '[PHASE 02: DATA SCHEMA] Validating Dataverse table constraints & role-based permissions...'
      ]);

      setTimeout(() => {
        setCurrentSimStep(2);
        setSimLogs((prev) => [
          ...prev,
          '[PHASE 03: LOGIC FLOW] Power Automate webhook dispatched; API connectors responding (12ms)...'
        ]);

        setTimeout(() => {
          setCurrentSimStep(3);
          setSimLogs((prev) => [
            ...prev,
            '[PHASE 04: DEPLOYMENT] Power Apps client compiled & PDF report generator live.',
            '✨ METHODOLOGY VERIFIED: End-to-end pipeline executed in 480ms with 100% data integrity.'
          ]);
          setIsRunningSim(false);
        }, 1000);
      }, 1000);
    }, 1000);
  };

  return (
    <section className="py-20 bg-white border-b border-slate-200" id="method">
      <div className="max-w-[1140px] mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-full mb-3">
            <Layers size={14} className="text-emerald-600" />
            <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
              Engineering Framework
            </span>
          </div>
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            How I Build Reliable Automation Systems
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            A structured 4-phase methodology ensuring your workflows are resilient, secure, and deliver immediate measurable business value from day one.
          </p>
        </div>

        {/* 4 Phases Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {phases.map((phase, idx) => {
            const isActive = currentSimStep === idx;
            const isCompleted = currentSimStep !== null && currentSimStep > idx;

            return (
              <div
                key={idx}
                className={`bg-slate-50 p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                  isActive
                    ? 'border-emerald-500 bg-emerald-50/40 shadow-md ring-2 ring-emerald-500/20 -translate-y-1'
                    : isCompleted
                    ? 'border-emerald-300 bg-white shadow-xs'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-100/60'
                }`}
              >
                <div>
                  {/* Top Step Number and Status */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono-tech text-sm font-bold transition-all ${
                        isActive
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : isCompleted
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-white border border-slate-200 text-slate-700'
                      }`}
                    >
                      {isCompleted ? <Check size={18} /> : phase.num}
                    </div>
                    <span className="text-[10px] font-mono-tech uppercase font-semibold text-slate-400">
                      PHASE {phase.num}
                    </span>
                  </div>

                  {/* Title and Subtitle */}
                  <h3 className="font-headline text-base font-bold text-slate-900 mb-1 leading-snug">
                    {phase.title}
                  </h3>
                  <div className="text-xs font-mono-tech text-emerald-700 font-semibold mb-3">
                    {phase.subtitle}
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {phase.desc}
                  </p>
                </div>

                {/* Deliverables List */}
                <div className="pt-3 border-t border-slate-200/80 space-y-1.5">
                  <div className="text-[10px] font-mono-tech uppercase font-bold text-slate-400 mb-1">
                    Deliverables:
                  </div>
                  {phase.deliverables.map((item, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-[11px] text-slate-700">
                      <CheckCircle2 size={12} className="text-emerald-600 shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Simulation Trigger Box */}
        <div className="mt-12 bg-slate-50 p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
                <Terminal size={15} className="text-emerald-600" />
                <span>Live Methodology Pipeline Tester</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Trigger a mock automation payload to observe state machine transitions across all 4 framework stages in real time.
              </p>
            </div>

            <button
              onClick={handleTestSimulation}
              disabled={isRunningSim}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 cursor-pointer disabled:opacity-50 shadow-xs hover:shadow shimmer-btn"
            >
              <Play size={13} className={isRunningSim ? 'animate-spin' : ''} />
              {isRunningSim ? 'Simulating Pipeline...' : 'Test Full Pipeline'}
            </button>
          </div>

          {simLogs.length > 0 && (
            <div className="bg-slate-900 p-4 rounded-xl font-mono-tech text-xs text-slate-200 space-y-1.5 border border-slate-800 max-h-44 overflow-y-auto terminal-scroll">
              {simLogs.map((log, i) => (
                <div key={i} className={log.includes('VERIFIED') ? 'text-emerald-400 font-semibold' : 'text-slate-300 leading-relaxed'}>
                  {log}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
