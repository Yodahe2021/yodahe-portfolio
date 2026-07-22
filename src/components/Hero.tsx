import React, { useState, useEffect } from 'react';
import { Terminal, Play, RotateCcw, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onOpenDeployModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDeployModal }) => {
  const [bootTextIndex, setBootTextIndex] = useState(0);
  const [terminalInput, setTerminalInput] = useState('');
  const [customLogs, setCustomLogs] = useState<string[]>([]);
  const [isScanning, setIsScanning] = useState(false);

  const bootLines = [
    'Initializing kernel...',
    'Loading automation modules [Power Apps, Power Automate, Dataverse, n8n]...',
    'Connecting to Dataverse telemetry endpoint...',
    'Synchronizing workflow pipelines...',
    'System status: OPTIMAL',
    'Ready for interaction. Type help for commands.'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setBootTextIndex((prev) => (prev < bootLines.length - 1 ? prev + 1 : prev));
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  const handleRunScan = () => {
    setIsScanning(true);
    setCustomLogs((prev) => [
      ...prev,
      `> SCAN RUN AT ${new Date().toLocaleTimeString()}`,
      'Scanning process nodes: 14 active flows verified',
      'No latency bottlenecks detected. Efficiency: 99.8%'
    ]);
    setTimeout(() => setIsScanning(false), 1200);
  };

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;
    const cmd = terminalInput.trim().toLowerCase();
    let resp = '';
    if (cmd === 'help') {
      resp = 'Available commands: help, status, stack, deploy, ping, clear';
    } else if (cmd === 'status') {
      resp = 'STATUS: All 18 automated pipelines active. 0 failed webhooks in last 24h.';
    } else if (cmd === 'stack') {
      resp = 'STACK: Power Platform, Dataverse, n8n, Docker, Azure AD, Webhooks';
    } else if (cmd === 'deploy') {
      onOpenDeployModal();
      resp = 'Opening deployment pipeline console...';
    } else if (cmd === 'ping') {
      resp = 'PONG 12ms [Dataverse Webhook Listener Active]';
    } else if (cmd === 'clear') {
      setCustomLogs([]);
      setTerminalInput('');
      return;
    } else {
      resp = `Command not recognized: ${cmd}. Type 'help' for available commands.`;
    }
    setCustomLogs((prev) => [...prev, `> ${terminalInput}`, resp]);
    setTerminalInput('');
  };

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-20 pb-12">
      <div className="scanning-line" />
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#10131b]/0 via-[#10131b]/50 to-[#10131b] z-10" />
        <div className="absolute inset-0 grid-overlay z-[5]" />
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCAN2JC9r_JL2PlyaeuALlq-YWDZtrLw4DEUKzepGySmVfNY_S4UlRxjxyAWIwmAowDhF8KbYGvJTJMiNsLF_XccD9SayVQQf1Yrf71Wt_bI7GwEXL8oy53pXo30cpdhTmwS3PZ6vXSTnvKaWWArE2lKQ07O5M77J8VHYikAbWAkOwB4yQsE4EgkuZx0V6LVaYLcFJlpdxaGzFniZqKri89YJqMG1wpZYXFYOV_M5DX2IdaxZ7xMQ6kD3ix6tw75aOQ8bpXc4RTGnf"
          alt="Automation background network nodes"
          className="w-full h-full object-cover opacity-60"
        />
      </div>

      <div className="relative z-20 max-w-[1040px] mx-auto px-6 grid lg:grid-cols-2 gap-8 items-center w-full">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#00ff9d]/10 border border-[#00ff9d]/30 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#3DDC97] animate-pulse" />
            <span className="font-mono-tech text-[#f4fff3] text-[10px] uppercase tracking-widest">
              System Status: Active_Optimization
            </span>
          </div>

          <h1 className="font-headline text-3xl sm:text-4xl lg:text-[44px] text-white leading-[1.15] font-semibold tracking-tight">
            I build automation systems that replace manual work with{' '}
            <span className="text-[#00e38b]">reliable digital workflows.</span>
          </h1>

          <p className="font-['IBM_Plex_Sans'] text-[#8A96AB] text-base sm:text-lg max-w-lg leading-relaxed">
            Specializing in Power Platform and modern automation stacks to bridge the gap between human expertise and machine precision.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#method"
              className="bg-[#00ff9d] text-[#007143] px-8 py-3 rounded-lg font-mono-tech text-xs uppercase tracking-widest font-bold glow-accent hover:scale-[1.02] transition-transform shimmer-btn inline-block text-center"
            >
              View_Methods
            </a>
            <a
              href="#stack"
              className="border border-[#223052] px-8 py-3 rounded-lg font-mono-tech text-xs uppercase tracking-widest text-[#e0e2ed] hover:border-[#00e38b] transition-colors shimmer-btn inline-block text-center"
            >
              Read_Stack
            </a>
          </div>
        </div>

        {/* Right side interactive monitor */}
        <div className="hidden lg:block space-y-4">
          <div className="glass-card p-6 rounded-xl border-l-4 border-l-[#00e38b] shadow-2xl">
            <div className="flex justify-between items-center mb-5">
              <span className="font-mono-tech text-xs text-[#00e38b] font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00ff9d] animate-ping" />
                /root/system_monitor
              </span>
              <div className="flex gap-2">
                <button
                  onClick={handleRunScan}
                  disabled={isScanning}
                  className="text-xs font-mono-tech text-[#8A96AB] hover:text-[#00ff9d] flex items-center gap-1 bg-[#0a0e16]/60 px-2 py-1 rounded border border-[#223052] transition-colors cursor-pointer"
                  title="Run real-time diagnostics scan"
                >
                  <Play size={12} className={isScanning ? 'animate-spin' : ''} />
                  Scan
                </button>
                <Terminal size={18} className="text-[#00e38b]" />
              </div>
            </div>

            <div className="space-y-3 font-mono-tech text-xs text-[#8A96AB]">
              <p className="flex gap-4">
                <span className="text-[#00e38b] opacity-50">01</span>
                <span>Initializing pipeline...</span>
              </p>
              <p className="flex gap-4">
                <span className="text-[#00e38b] opacity-50">02</span>
                <span>Scanning for redundant operations.</span>
              </p>
              <p className="flex gap-4">
                <span className="text-[#00e38b] opacity-50">03</span>
                <span className="text-[#e0e2ed]">Target: HR_Workflow_v3</span>
              </p>
              <p className="flex gap-4">
                <span className="text-[#00e38b] opacity-50">04</span>
                <span>Efficiency detected: +450%</span>
              </p>
              <p className="flex gap-4">
                <span className="text-[#00e38b] opacity-50">05</span>
                <span className="text-[#3DDC97] font-semibold flex items-center gap-1">
                  <CheckCircle2 size={12} /> Ready for Deployment.
                </span>
              </p>
            </div>
          </div>

          {/* Interactive Shell Input */}
          <div className="glass-card p-4 rounded-xl text-xs font-mono-tech text-[#00e38b]">
            <div className="mb-2 text-[#8A96AB] overflow-hidden whitespace-nowrap text-ellipsis border-b border-[#223052] pb-2">
              <span className="text-[#00ff9d] mr-2">SYS_BOOT:</span>
              {bootLines[bootTextIndex]}
            </div>

            {/* Custom Terminal Outputs */}
            {customLogs.length > 0 && (
              <div className="max-h-28 overflow-y-auto terminal-scroll mb-2 space-y-1 text-[#e0e2ed] bg-[#0a0e16]/80 p-2 rounded">
                {customLogs.map((log, idx) => (
                  <div key={idx} className={log.startsWith('>') ? 'text-[#00ff9d]' : 'text-[#8A96AB]'}>
                    {log}
                  </div>
                ))}
              </div>
            )}

            <form onSubmit={handleTerminalSubmit} className="flex items-center gap-2">
              <span className="text-[#00ff9d]">&gt;</span>
              <input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder="type 'help', 'status', 'deploy'..."
                className="bg-transparent border-none outline-none text-[#e0e2ed] w-full font-mono-tech text-xs placeholder-[#8A96AB]/50"
              />
              <button type="submit" className="text-[#8A96AB] hover:text-[#00ff9d]">
                <Play size={12} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
