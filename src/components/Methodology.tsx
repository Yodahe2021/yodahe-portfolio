import React, { useState } from 'react';
import { Play, CheckCircle2, Terminal } from 'lucide-react';

export const Methodology: React.FC = () => {
  const [isRunningSim, setIsRunningSim] = useState(false);
  const [currentSimStep, setCurrentSimStep] = useState<number | null>(null);
  const [simLogs, setSimLogs] = useState<string[]>([]);

  const steps = [
    {
      num: '01',
      title: 'State Machine Backend',
      desc: 'Building the logic core before the UI, ensuring complex states are handled with industrial rigor.'
    },
    {
      num: '02',
      title: 'Canvas Interface',
      desc: 'Crafting intuitive front-ends that make complex data interactions feel seamless for the end user.'
    },
    {
      num: '03',
      title: 'Automate Routing',
      desc: 'Connecting every piece through Power Automate flows for real-time document and data movement.'
    },
    {
      num: '04',
      title: 'Templated Outputs',
      desc: 'Generating consistent, pixel-perfect documentation and reports as the final output of the pipeline.'
    }
  ];

  const handleTestSimulation = () => {
    if (isRunningSim) return;
    setIsRunningSim(true);
    setCurrentSimStep(0);
    setSimLogs(['[STEP 01] Initializing State Machine Backend & schema tables...']);

    setTimeout(() => {
      setCurrentSimStep(1);
      setSimLogs((prev) => [
        ...prev,
        '[STEP 02] Rendering Canvas Interface & binding delegable Dataverse queries...'
      ]);

      setTimeout(() => {
        setCurrentSimStep(2);
        setSimLogs((prev) => [
          ...prev,
          '[STEP 03] Dispatching Power Automate webhook routing & Teams notification triggers...'
        ]);

        setTimeout(() => {
          setCurrentSimStep(3);
          setSimLogs((prev) => [
            ...prev,
            '[STEP 04] Compiling pixel-perfect PDF contract & saving audit logs to Dataverse.',
            '✓ SIMULATION COMPLETE: Workflow executed in 480ms with 0 errors.'
          ]);
          setIsRunningSim(false);
        }, 1000);
      }, 1000);
    }, 1000);
  };

  return (
    <section className="py-20 overflow-hidden" id="method">
      <div className="max-w-[1040px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-headline text-2xl sm:text-3xl font-semibold text-white mb-4 uppercase tracking-tighter">
            Development_Methodology
          </h2>
          <div className="w-20 h-1 bg-[#00e38b] mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-4 gap-6 relative">
          {/* Timeline Connector Line */}
          <div className="hidden md:block absolute top-[28px] left-8 right-8 h-[1px] bg-[#223052] z-0" />

          {steps.map((step, idx) => {
            const isActive = currentSimStep === idx;
            const isCompleted = currentSimStep !== null && currentSimStep > idx;

            return (
              <div key={idx} className="relative z-10 space-y-4">
                <div
                  className={`w-12 h-12 rounded-full glass-card flex items-center justify-center font-mono-tech text-lg font-bold transition-all mx-auto md:mx-0 ${
                    isActive
                      ? 'border-[#00ff9d] text-[#00ff9d] bg-[#00ff9d]/20 scale-110 shadow-[0_0_20px_#00ff9d]'
                      : isCompleted
                      ? 'border-[#3DDC97] text-[#3DDC97] bg-[#3DDC97]/10'
                      : 'border-[#00e38b] text-[#00e38b]'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 size={20} /> : step.num}
                </div>

                <div
                  className={`glass-card p-6 rounded-xl border-t-2 transition-all ${
                    isActive
                      ? 'border-t-[#00ff9d] shadow-[0_0_25px_rgba(0,255,157,0.15)] bg-[#121B31]'
                      : 'border-t-[#00e38b]'
                  }`}
                >
                  <h4 className="font-headline text-white font-semibold text-base mb-2">
                    {step.title}
                  </h4>
                  <p className="font-['IBM_Plex_Sans'] text-[#8A96AB] text-xs leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Simulation Trigger Button & Telemetry */}
        <div className="mt-12 glass-card p-6 rounded-xl border border-[#223052]">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
            <div>
              <span className="font-mono-tech text-xs text-[#00e38b] uppercase tracking-wider font-semibold flex items-center gap-2">
                <Terminal size={14} /> // Live Methodology Execution Tester
              </span>
              <p className="text-[#8A96AB] text-xs mt-1">
                Run a mock automation payload to observe state machine transitions across all 4 stages.
              </p>
            </div>
            <button
              onClick={handleTestSimulation}
              disabled={isRunningSim}
              className="bg-[#00ff9d] text-[#007143] px-6 py-2 rounded-lg font-mono-tech text-xs uppercase font-bold tracking-widest hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 shrink-0 cursor-pointer disabled:opacity-50"
            >
              <Play size={14} className={isRunningSim ? 'animate-spin' : ''} />
              {isRunningSim ? 'Simulating...' : 'Test_Pipeline'}
            </button>
          </div>

          {simLogs.length > 0 && (
            <div className="bg-[#0a0e16] p-4 rounded-lg font-mono-tech text-xs text-[#3DDC97] space-y-1.5 border border-[#223052] max-h-40 overflow-y-auto terminal-scroll">
              {simLogs.map((log, i) => (
                <div key={i} className="leading-relaxed">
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
