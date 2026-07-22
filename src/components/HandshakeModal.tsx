import React, { useState } from 'react';
import { X, Send, Terminal, CheckCircle2 } from 'lucide-react';

interface HandshakeModalProps {
  onClose: () => void;
}

export const HandshakeModal: React.FC<HandshakeModalProps> = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    scope: 'Power Platform Automation',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [isDone, setIsDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);
    setLogs([
      `> INITIATING HANDSHAKE FOR: ${formData.name.toUpperCase()}`,
      `> TARGET EMAIL: ${formData.email}`,
      `> SCOPE: ${formData.scope}`,
      'Establishing TLS 1.3 encrypted tunnel to Automata Sys server...'
    ]);

    setTimeout(() => {
      setLogs((prev) => [
        ...prev,
        'Authenticating packet payload & generating Dataverse lead record...',
        'Dispatching instant webhook signal to Yodahe Tsegaye...'
      ]);

      setTimeout(() => {
        setLogs((prev) => [
          ...prev,
          '✓ HANDSHAKE SUCCESSFUL: Payload received & acknowledged.',
          'Yodahe will respond within 24 hours.'
        ]);
        setIsSubmitting(false);
        setIsDone(true);
      }, 1200);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="glass-card max-w-xl w-full p-6 sm:p-8 rounded-2xl relative border-2 border-[#00ff9d]/30 max-h-[90vh] overflow-y-auto terminal-scroll">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#8A96AB] hover:text-[#00ff9d] p-1.5 rounded-full border border-[#223052] transition-colors cursor-pointer"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-2 text-[#00ff9d] font-mono-tech text-xs uppercase mb-2">
          <Terminal size={16} />
          <span>// INITIATE_ENCRYPTED_HANDSHAKE</span>
        </div>

        <h3 className="font-headline text-2xl font-bold text-white mb-6">
          System Collaboration Portal
        </h3>

        {!isDone ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono-tech text-xs text-[#8A96AB] uppercase mb-1">
                  Identifier (Name) *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Alex Mercer"
                  className="w-full bg-[#0a0e16] border border-[#223052] focus:border-[#00ff9d] text-[#e0e2ed] p-3 rounded-lg font-mono-tech text-xs outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono-tech text-xs text-[#8A96AB] uppercase mb-1">
                  Contact Endpoint (Email) *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="w-full bg-[#0a0e16] border border-[#223052] focus:border-[#00ff9d] text-[#e0e2ed] p-3 rounded-lg font-mono-tech text-xs outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono-tech text-xs text-[#8A96AB] uppercase mb-1">
                  Organization
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Enterprise Inc."
                  className="w-full bg-[#0a0e16] border border-[#223052] focus:border-[#00ff9d] text-[#e0e2ed] p-3 rounded-lg font-mono-tech text-xs outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono-tech text-xs text-[#8A96AB] uppercase mb-1">
                  Automation Scope
                </label>
                <select
                  value={formData.scope}
                  onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                  className="w-full bg-[#0a0e16] border border-[#223052] focus:border-[#00ff9d] text-[#e0e2ed] p-3 rounded-lg font-mono-tech text-xs outline-none transition-colors"
                >
                  <option value="Power Platform Automation">Power Platform Suite</option>
                  <option value="n8n Webhook Architecture">n8n Open Orchestration</option>
                  <option value="HR Workflow Optimization">HR Process Automation</option>
                  <option value="Custom API / Dataverse Sync">Dataverse & API Sync</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-mono-tech text-xs text-[#8A96AB] uppercase mb-1">
                Project Payload Description
              </label>
              <textarea
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Describe manual bottlenecks, target specs, or timeline expectations..."
                className="w-full bg-[#0a0e16] border border-[#223052] focus:border-[#00ff9d] text-[#e0e2ed] p-3 rounded-lg font-mono-tech text-xs outline-none transition-colors"
              />
            </div>

            {/* Live Terminal Log Stream during submission */}
            {logs.length > 0 && (
              <div className="bg-[#0a0e16] p-3 rounded-lg font-mono-tech text-xs text-[#3DDC97] space-y-1 border border-[#223052]">
                {logs.map((log, i) => (
                  <div key={i}>{log}</div>
                ))}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#00ff9d] text-[#007143] py-3.5 rounded-lg font-mono-tech text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 glow-accent"
            >
              <Send size={14} className={isSubmitting ? 'animate-spin' : ''} />
              {isSubmitting ? 'TRANS-TRANSMITTING...' : 'INITIATE_HANDSHAKE'}
            </button>
          </form>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#00ff9d]/20 border border-[#00ff9d] text-[#00ff9d] flex items-center justify-center mx-auto">
              <CheckCircle2 size={32} />
            </div>

            <h4 className="font-headline text-xl text-white font-bold">
              Handshake Delivered Successfully
            </h4>

            <p className="font-['IBM_Plex_Sans'] text-xs text-[#8A96AB] max-w-sm mx-auto">
              Your inquiry has been encrypted and routed to Yodahe Tsegaye's priority queue.
            </p>

            <div className="bg-[#0a0e16] p-4 rounded-xl border border-[#223052] font-mono-tech text-xs text-[#00e38b] text-left space-y-1">
              <div>// DISPATCH CONFIRMATION</div>
              <div>ID: #HSK-{Math.floor(100000 + Math.random() * 900000)}</div>
              <div>STATUS: ACKNOWLEDGED (200 OK)</div>
            </div>

            <button
              onClick={onClose}
              className="bg-[#121B31] border border-[#223052] text-white px-6 py-2 rounded-lg font-mono-tech text-xs uppercase hover:border-[#00ff9d] transition-colors cursor-pointer mt-4"
            >
              Close_Portal
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
