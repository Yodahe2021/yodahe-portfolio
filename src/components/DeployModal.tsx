import React, { useState } from 'react';
import { X, Play, CheckCircle2, Rocket, Server, RefreshCw } from 'lucide-react';

interface DeployModalProps {
  onClose: () => void;
}

export const DeployModal: React.FC<DeployModalProps> = ({ onClose }) => {
  const [selectedEnv, setSelectedEnv] = useState<'STAGING' | 'PRODUCTION'>('PRODUCTION');
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployStep, setDeployStep] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);

  const steps = [
    'Validating Power Fx expressions & schema integrity...',
    'Testing Dataverse row-level security permissions...',
    'Bundling n8n open orchestration webhook nodes...',
    'Deploying Docker container instance on target host...',
    'Registering active health check monitors...'
  ];

  const handleStartDeploy = () => {
    setIsDeploying(true);
    setDeployStep(0);
    setIsSuccess(false);
    setLogs([`> INITIATING DEPLOYMENT TO [${selectedEnv}] ENVIROMENT`]);

    let step = 0;
    const timer = setInterval(() => {
      if (step < steps.length) {
        setLogs((prev) => [...prev, `[BUILD ${step + 1}] ${steps[step]}`]);
        setDeployStep(step);
        step++;
      } else {
        clearInterval(timer);
        setLogs((prev) => [
          ...prev,
          `✓ DEPLOYMENT SUCCESSFUL: System live in ${selectedEnv} environment.`,
          'All metrics nominal. 0 errors detected.'
        ]);
        setIsDeploying(false);
        setIsSuccess(true);
      }
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="glass-card max-w-xl w-full p-6 sm:p-8 rounded-2xl relative border-2 border-[#00ff9d]/40 max-h-[90vh] overflow-y-auto terminal-scroll">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#8A96AB] hover:text-[#00ff9d] p-1.5 rounded-full border border-[#223052] transition-colors cursor-pointer"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-2 text-[#00ff9d] font-mono-tech text-xs uppercase mb-2">
          <Rocket size={16} />
          <span>// AUTOMATED_DEPLOYMENT_CONSOLE</span>
        </div>

        <h3 className="font-headline text-2xl font-bold text-white mb-2">
          Deploy Solution Pipeline
        </h3>

        <p className="font-['IBM_Plex_Sans'] text-xs text-[#8A96AB] mb-6">
          Trigger an automated build and deployment verification run across your Power Platform and n8n orchestration stack.
        </p>

        {/* Target Environment Selector */}
        <div className="bg-[#0a0e16] p-4 rounded-xl border border-[#223052] mb-6 space-y-3">
          <span className="font-mono-tech text-xs text-[#e0e2ed] font-semibold flex items-center gap-1.5">
            <Server size={14} className="text-[#00e38b]" /> Select Target Environment:
          </span>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setSelectedEnv('STAGING')}
              className={`p-3 rounded-lg font-mono-tech text-xs uppercase transition-all border text-center cursor-pointer ${
                selectedEnv === 'STAGING'
                  ? 'bg-[#00ff9d]/20 border-[#00ff9d] text-[#00ff9d] font-bold'
                  : 'bg-[#121B31] border-[#223052] text-[#8A96AB] hover:text-white'
              }`}
            >
              Staging Sandbox
            </button>
            <button
              type="button"
              onClick={() => setSelectedEnv('PRODUCTION')}
              className={`p-3 rounded-lg font-mono-tech text-xs uppercase transition-all border text-center cursor-pointer ${
                selectedEnv === 'PRODUCTION'
                  ? 'bg-[#00ff9d]/20 border-[#00ff9d] text-[#00ff9d] font-bold'
                  : 'bg-[#121B31] border-[#223052] text-[#8A96AB] hover:text-white'
              }`}
            >
              Production Cluster
            </button>
          </div>
        </div>

        {/* Live Build Terminal Logs */}
        {logs.length > 0 && (
          <div className="bg-[#0a0e16] p-4 rounded-xl border border-[#223052] font-mono-tech text-xs text-[#3DDC97] space-y-2 mb-6 max-h-48 overflow-y-auto terminal-scroll">
            {logs.map((log, i) => (
              <div key={i} className="leading-relaxed">
                {log}
              </div>
            ))}
          </div>
        )}

        {!isSuccess ? (
          <button
            onClick={handleStartDeploy}
            disabled={isDeploying}
            className="w-full bg-[#00ff9d] text-[#007143] py-3.5 rounded-lg font-mono-tech text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 glow-accent"
          >
            <RefreshCw size={14} className={isDeploying ? 'animate-spin' : ''} />
            {isDeploying ? `Deploying to ${selectedEnv}...` : `Execute_Deployment [${selectedEnv}]`}
          </button>
        ) : (
          <div className="space-y-4 text-center">
            <div className="inline-flex items-center gap-2 text-[#3DDC97] bg-[#3DDC97]/10 border border-[#3DDC97]/30 px-4 py-2 rounded-full font-mono-tech text-xs font-bold">
              <CheckCircle2 size={16} /> DEPLOYMENT VERIFIED & ONLINE
            </div>
            <button
              onClick={onClose}
              className="w-full bg-[#121B31] border border-[#00ff9d]/40 text-[#00ff9d] py-3 rounded-lg font-mono-tech text-xs font-bold uppercase hover:bg-[#00ff9d] hover:text-[#007143] transition-all cursor-pointer"
            >
              Return_To_Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
