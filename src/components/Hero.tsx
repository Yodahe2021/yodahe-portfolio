import React, { useState, useEffect } from 'react';
import { Terminal, Play, CheckCircle2, ArrowRight, Sparkles, Cpu, Activity, RefreshCw, Zap, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onOpenDeployModal: () => void;
  onOpenContactModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDeployModal, onOpenContactModal }) => {
  const [terminalInput, setTerminalInput] = useState('');
  const [customLogs, setCustomLogs] = useState<string[]>([
    'System ready. Type "help" or click a command below.'
  ]);
  const [isScanning, setIsScanning] = useState(false);
  const [activeServices, setActiveServices] = useState([
    { name: 'Power Automate', status: 'Optimal', latency: '12ms' },
    { name: 'Microsoft Dataverse', status: 'Synced', latency: '18ms' },
    { name: 'n8n Webhook Worker', status: 'Listening', latency: '8ms' },
    { name: 'Azure AD / Entra ID', status: 'Connected', latency: '24ms' },
  ]);

  const handleRunScan = () => {
    setIsScanning(true);
    setCustomLogs((prev) => [
      ...prev,
      `> [DIAGNOSTIC RUN] ${new Date().toLocaleTimeString()}`,
      'Testing API endpoints & webhook listener latency...',
      '✓ Power Automate: 18 active cloud flows verified (0 errors)',
      '✓ Dataverse: Row-level security & table schemas healthy',
      '✓ n8n Docker Worker: 99.98% uptime, memory 142MB/2048MB',
      '✨ OVERALL PIPELINE EFFICIENCY: 99.8% OPTIMAL'
    ]);
    setTimeout(() => setIsScanning(false), 900);
  };

  const handleCommand = (cmdText: string) => {
    const cmd = cmdText.trim().toLowerCase();
    let resp = '';

    if (cmd === 'help') {
      resp = 'Available commands: status, stack, roi, projects, deploy, clear';
    } else if (cmd === 'status') {
      resp = 'STATUS: All 18 automated production flows operational. 0 failed webhooks in 30 days.';
    } else if (cmd === 'stack') {
      resp = 'CORE STACK: Power Apps, Power Automate, Dataverse, n8n, Python, Docker, Azure Graph API.';
    } else if (cmd === 'roi') {
      resp = 'ROI ESTIMATE: Average client saves 85% manual hours (equivalent to ~$75k+/year for a 10-person team).';
    } else if (cmd === 'projects') {
      resp = 'PROJECTS: HR Onboarding Suite, Cafeteria Platform, Market Intel Pipeline, Invoice OCR.';
    } else if (cmd === 'deploy') {
      onOpenDeployModal();
      resp = 'Opening automated deployment verification console...';
    } else if (cmd === 'clear') {
      setCustomLogs(['Console cleared. Type "help" for commands.']);
      setTerminalInput('');
      return;
    } else {
      resp = `Command not recognized: "${cmd}". Type "help" for a list of commands.`;
    }

    setCustomLogs((prev) => [...prev, `> ${cmdText}`, resp]);
    setTerminalInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;
    handleCommand(terminalInput);
  };

  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100/60 border-b border-slate-200">
      {/* Decorative subtle background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-emerald-100/40 via-teal-50/20 to-transparent pointer-events-none -z-10 blur-3xl" />

      <div className="max-w-[1140px] mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Headline & Value Proposition */}
        <div className="lg:col-span-7 space-y-6">
          {/* Availability Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full text-emerald-800 text-xs font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available for Automation Engineering Projects & Contracts</span>
          </div>

          {/* Main Title */}
          <h1 className="font-headline text-3xl sm:text-5xl lg:text-[48px] text-slate-900 font-extrabold tracking-tight leading-[1.15]">
            Building reliable <span className="text-emerald-600">automated workflows</span> that replace manual busywork.
          </h1>

          {/* Subtitle */}
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
            Hi, I'm <strong className="text-slate-900 font-semibold">Yodahe Tsegaye</strong> — an Automation Engineer specializing in <strong>Microsoft Power Platform</strong>, <strong>n8n</strong>, <strong>Dataverse</strong>, and <strong>API integrations</strong>. I design and deploy digital systems that eliminate repetitive tasks, prevent human error, and save teams hundreds of hours.
          </p>

          {/* Quick Value Metrics Pill Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
              <div className="font-headline text-lg font-bold text-emerald-600">85%</div>
              <div className="text-[11px] text-slate-500 font-medium">Time Saved / Process</div>
            </div>
            <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
              <div className="font-headline text-lg font-bold text-slate-900">99.9%</div>
              <div className="text-[11px] text-slate-500 font-medium">Pipeline Reliability</div>
            </div>
            <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
              <div className="font-headline text-lg font-bold text-slate-900">50+</div>
              <div className="text-[11px] text-slate-500 font-medium">APIs & Connectors</div>
            </div>
            <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
              <div className="font-headline text-lg font-bold text-slate-900">48h</div>
              <div className="text-[11px] text-slate-500 font-medium">Rapid Prototyping</div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#projects"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-sm hover:shadow hover:scale-[1.02] flex items-center gap-2 shimmer-btn"
            >
              <span>Explore Case Studies</span>
              <ArrowRight size={15} />
            </a>

            <a
              href="#demo"
              className="bg-white hover:bg-slate-50 text-slate-700 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider border border-slate-300 hover:border-slate-400 transition-all flex items-center gap-2"
            >
              <Play size={14} className="text-emerald-600" />
              <span>Try Live Simulator</span>
            </a>

            <button
              onClick={onOpenContactModal}
              className="text-xs font-semibold text-slate-600 hover:text-emerald-600 px-3 py-2 transition-colors cursor-pointer"
            >
              Let's Talk &rarr;
            </button>
          </div>
        </div>

        {/* Right Column: Live Automation Engine Status & Interactive Diagnostics Console */}
        <div className="lg:col-span-5 space-y-4">
          {/* Engine Status Card */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="font-mono-tech text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Automation Engine Status
                </span>
              </div>
              <button
                onClick={handleRunScan}
                disabled={isScanning}
                className="text-xs font-mono-tech text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-2.5 py-1 rounded-md flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                title="Run diagnostic health scan"
              >
                <RefreshCw size={12} className={isScanning ? 'animate-spin' : ''} />
                <span>{isScanning ? 'Scanning...' : 'Test Health'}</span>
              </button>
            </div>

            {/* Service Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              {activeServices.map((svc, idx) => (
                <div key={idx} className="bg-slate-50 p-2.5 rounded-lg border border-slate-200/70 text-xs">
                  <div className="font-semibold text-slate-800 truncate">{svc.name}</div>
                  <div className="flex items-center justify-between text-[10px] font-mono-tech text-slate-500 mt-1">
                    <span className="text-emerald-600 font-semibold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {svc.status}
                    </span>
                    <span>{svc.latency}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive CLI Console */}
          <div className="bg-slate-900 text-slate-100 p-4 sm:p-5 rounded-2xl shadow-md border border-slate-800 space-y-3 font-mono-tech text-xs">
            <div className="flex items-center justify-between text-slate-400 text-[11px] pb-2 border-b border-slate-800">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <Terminal size={14} />
                <span>interactive_automation_shell</span>
              </span>
              <span className="text-slate-500">v2.4-active</span>
            </div>

            {/* Output log stream */}
            <div className="space-y-1.5 max-h-36 overflow-y-auto terminal-scroll text-[11px] text-slate-300">
              {customLogs.map((log, i) => (
                <div key={i} className={log.startsWith('>') ? 'text-emerald-400' : 'text-slate-300 leading-relaxed'}>
                  {log}
                </div>
              ))}
            </div>

            {/* Quick Command Pills */}
            <div className="flex flex-wrap gap-1.5 pt-1 border-t border-slate-800">
              <span className="text-[10px] text-slate-500 self-center mr-1">Quick:</span>
              {['status', 'stack', 'roi', 'projects', 'deploy'].map((cmd) => (
                <button
                  key={cmd}
                  onClick={() => handleCommand(cmd)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-emerald-300 px-2 py-0.5 rounded text-[10px] transition-colors cursor-pointer border border-slate-700"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
              <span className="text-emerald-400 font-bold">&gt;</span>
              <input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder="type 'status', 'stack', 'roi'..."
                className="w-full bg-transparent border-none outline-none text-slate-100 placeholder-slate-600 text-xs"
              />
              <button
                type="submit"
                className="text-emerald-400 hover:text-emerald-300 px-1"
                aria-label="Run command"
              >
                <Play size={13} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
