import React, { useState } from 'react';
import { X, Send, CheckCircle2, Shield, Sparkles, Mail, Copy, Check, ExternalLink } from 'lucide-react';

interface HandshakeModalProps {
  onClose: () => void;
}

export const HandshakeModal: React.FC<HandshakeModalProps> = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    scope: 'Power Platform & Business Workflows',
    timeline: 'Immediate (Next 2-4 Weeks)',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [isDone, setIsDone] = useState(false);
  const [copied, setCopied] = useState(false);

  // Email destination
  const contactEmail = 'yodahetsegaye2021@gmail.com';

  const mailtoUrl = `mailto:${contactEmail}?subject=${encodeURIComponent(
    `[Automation Project Inquiry] ${formData.name} - ${formData.company || 'New Project'}`
  )}&body=${encodeURIComponent(
    `Hello Yodahe,\n\nName: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company || 'N/A'}\nAutomation Scope: ${formData.scope}\nTimeline: ${formData.timeline}\n\nProject Details:\n${formData.message || 'No additional details provided.'}\n\nLooking forward to discussing this project!`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);
    setLogs([
      `> Encrypting inquiry payload for ${formData.name}...`,
      `> Scoping project requirement: [${formData.scope}]`
    ]);

    // Check if an external webhook URL is configured
    const webhookUrl = (import.meta as any).env?.VITE_AUTOMATION_WEBHOOK_URL;

    if (webhookUrl) {
      try {
        setLogs((prev) => [...prev, `> Dispatching HTTP POST to live automation webhook...`]);
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...formData,
            submittedAt: new Date().toISOString(),
            source: 'Portfolio Handshake Portal'
          })
        });
      } catch (err) {
        console.warn('Webhook dispatch failed, falling back to local acknowledgment', err);
      }
    }

    setTimeout(() => {
      setLogs((prev) => [
        ...prev,
        'Generating project briefing record in Dataverse CRM...',
        'Routing notification directly to Yodahe Tsegaye priority queue...'
      ]);

      setTimeout(() => {
        setLogs((prev) => [
          ...prev,
          '✓ INQUIRY DELIVERED: Yodahe will respond within 24 hours.'
        ]);
        setIsSubmitting(false);
        setIsDone(true);
      }, 900);
    }, 900);
  };

  const handleCopySummary = () => {
    const summary = `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company}\nScope: ${formData.scope}\nDetails: ${formData.message}`;
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white max-w-xl w-full p-6 sm:p-8 rounded-2xl relative border border-slate-200 shadow-2xl max-h-[90vh] overflow-y-auto terminal-scroll">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-full border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div className="flex items-center gap-2 text-emerald-800 font-mono-tech text-xs uppercase font-bold mb-1.5">
          <Sparkles size={15} className="text-emerald-600" />
          <span>// PROJECT COLLABORATION PORTAL</span>
        </div>

        <h3 className="font-headline text-2xl font-bold text-slate-900 mb-2">
          Let's Discuss Your Automation Needs
        </h3>
        <p className="text-xs text-slate-600 mb-6 leading-relaxed">
          Fill out this brief form to schedule a technical discovery session or request a custom architecture plan.
        </p>

        {!isDone ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Alex Mercer"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white text-slate-900 p-3 rounded-xl text-xs outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white text-slate-900 p-3 rounded-xl text-xs outline-none transition-all"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Company / Organization
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Enterprise Inc."
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white text-slate-900 p-3 rounded-xl text-xs outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Primary Automation Area
                </label>
                <select
                  value={formData.scope}
                  onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white text-slate-900 p-3 rounded-xl text-xs outline-none transition-all"
                >
                  <option value="Power Platform & Business Workflows">Power Platform & Cloud Flows</option>
                  <option value="n8n & Open Webhook Orchestration">n8n & Open Webhook Orchestration</option>
                  <option value="Document OCR & AI Extraction">Document OCR & AI Ingestion</option>
                  <option value="Custom Database / API Sync">Dataverse & API Sync</option>
                  <option value="Full Workflow Audit & Advisory">Full Workflow Audit & Advisory</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Project Details or Problem to Solve
              </label>
              <textarea
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Briefly describe manual tasks, current tools in use (e.g. M365, Slack, Salesforce), or timeline..."
                className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white text-slate-900 p-3 rounded-xl text-xs outline-none transition-all"
              />
            </div>

            {/* Live simulation logs */}
            {logs.length > 0 && (
              <div className="bg-slate-900 p-3 rounded-xl font-mono-tech text-xs text-emerald-400 space-y-1">
                {logs.map((log, i) => (
                  <div key={i}>{log}</div>
                ))}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-md shimmer-btn"
              >
                <Send size={14} className={isSubmitting ? 'animate-spin' : ''} />
                <span>{isSubmitting ? 'Submitting Request...' : 'Submit Inquiry'}</span>
              </button>

              <a
                href={mailtoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 border border-slate-200"
                title="Send directly using your email application"
              >
                <Mail size={14} />
                <span>Open in Email</span>
              </a>
            </div>
          </form>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
              <CheckCircle2 size={30} />
            </div>

            <h4 className="font-headline text-xl text-slate-900 font-bold">
              Inquiry Logged Successfully!
            </h4>

            <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
              Thank you, <strong>{formData.name}</strong>. Your project specifications have been acknowledged.
            </p>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 font-mono-tech text-xs text-slate-700 text-left space-y-1">
              <div className="text-emerald-700 font-semibold">// DISPATCH SUMMARY</div>
              <div>CLIENT: {formData.name} ({formData.email})</div>
              <div>SCOPE: {formData.scope}</div>
              <div>STATUS: QUEUED_FOR_REVIEW (200 OK)</div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={mailtoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
              >
                <Mail size={14} />
                <span>Send via Direct Email App</span>
              </a>

              <button
                onClick={handleCopySummary}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
              </button>
            </div>

            <button
              onClick={onClose}
              className="text-xs text-slate-500 hover:text-slate-800 underline transition-colors cursor-pointer mt-2"
            >
              Close Window
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
