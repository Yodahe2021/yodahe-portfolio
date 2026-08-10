import React, { useState } from 'react';
import { X, Play, CheckCircle2, Rocket, Server, RefreshCw, Layers, ShieldCheck } from 'lucide-react';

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
    'Validating Power Fx expressions & Dataverse schema integrity...',
    'Verifying role-based access control (RBAC) column permissions...',
    'Testing n8n open orchestration webhook trigger endpoints...',
    'Deploying Docker containerized automation worker...',
    'Registering active health check probes and dead-letter alarms...'
  ];

  const handleStartDeploy = () => {
    setIsDeploying(true);
    setDeployStep(0);
    setIsSuccess(false);
    setLogs([`> INITIATING PIPELINE VERIFICATION FOR [${selectedEnv}] CLUSTER`]);

    let step = 0;
    const timer = setInterval(() => {
      if (step < steps.length) {
        setLogs((prev) => [...prev, `[STEP ${step + 1}] ${steps[step]}`]);
        setDeployStep(step);
        step++;
      } else {
        clearInterval(timer);
        setLogs((prev) => [
          ...prev,
          `✓ BUILD VERIFIED: Workflow suite is operational in ${selectedEnv}.`,
          'All health checks nominal (0 errors, latency: 12ms).'
        ]);
        setIsDeploying(false);
        setIsSuccess(true);
      }
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white max-w-xl w-full p-6 sm:p-8 rounded-2xl relative border border-slate-200 shadow-2xl max-h-[90vh] overflow-y-auto terminal-scroll">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-full border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X size={18} />
        </button>

        <div className="flex items-center gap-2 text-emerald-800 font-mono-tech text-xs uppercase font-bold mb-1.5">
          <Rocket size={15} className="text-emerald-600" />
          <span>// AUTOMATED_DEPLOYMENT_CONSOLE</span>
        </div>

        <h3 className="font-headline text-2xl font-bold text-slate-900 mb-2">
          Deploy Solution Pipeline
        </h3>

        <p className="text-xs text-slate-600 mb-6 leading-relaxed">
          Trigger an automated build and CI/CD verification run across your Microsoft Power Platform and n8n orchestration stack.
        </p>

        {/* Target Environment Selector */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-6 space-y-3">
          <span className="font-mono-tech text-xs text-slate-700 font-semibold flex items-center gap-1.5">
            <Server size={14} className="text-emerald-600" /> Target Environment:
          </span>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setSelectedEnv('STAGING')}
              className={`p-3 rounded-xl font-mono-tech text-xs uppercase transition-all border text-center cursor-pointer ${
                selectedEnv === 'STAGING'
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold shadow-xs'
                  : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              Staging Sandbox
            </button>
            <button
              type="button"
              onClick={() => setSelectedEnv('PRODUCTION')}
              className={`p-3 rounded-xl font-mono-tech text-xs uppercase transition-all border text-center cursor-pointer ${
                selectedEnv === 'PRODUCTION'
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold shadow-xs'
                  : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              Production Cluster
            </button>
          </div>
        </div>

        {/* Live Build Terminal Logs */}
        {logs.length > 0 && (
          <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 font-mono-tech text-xs text-emerald-400 space-y-1.5 mb-6 max-h-44 overflow-y-auto terminal-scroll">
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
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-md shimmer-btn"
          >
            <RefreshCw size={14} className={isDeploying ? 'animate-spin' : ''} />
            <span>{isDeploying ? `Verifying ${selectedEnv}...` : `Run Deployment Test [${selectedEnv}]`}</span>
          </button>
        ) : (
          <div className="space-y-4 text-center">
            <div className="inline-flex items-center gap-2 text-emerald-800 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-full text-xs font-bold">
              <CheckCircle2 size={16} className="text-emerald-600" />
              <span>DEPLOYMENT VERIFIED & LIVE</span>
            </div>
            <button
              onClick={onClose}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
            >
              Return to Portfolio
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
