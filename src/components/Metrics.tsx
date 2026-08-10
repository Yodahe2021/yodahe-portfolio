import React, { useState } from 'react';
import { Activity, ShieldCheck, Zap, Globe, Layers, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const Metrics: React.FC = () => {
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null);

  const metrics = [
    {
      id: 'solutions',
      value: '6+',
      label: 'Production Systems Deployed',
      subtext: 'Across HR, Logistics & Operations',
      icon: <Zap size={22} className="text-emerald-600" />,
      detail: 'Complete enterprise Power Apps and n8n production instances orchestrating cross-department workflows without human intervention.'
    },
    {
      id: 'time-saved',
      value: '85%',
      label: 'Average Time Reduction',
      subtext: 'From Weeks to Hours',
      icon: <Activity size={22} className="text-emerald-600" />,
      detail: 'Replaced multi-day paperwork routing and manual approvals with automated event-driven triggers and real-time Teams/Slack alerts.'
    },
    {
      id: 'accuracy',
      value: '100%',
      label: 'Data Integrity & Schema Check',
      subtext: 'Zero Manual Typos',
      icon: <ShieldCheck size={22} className="text-emerald-600" />,
      detail: 'Every payload is validated against strict Dataverse entity rules and relational foreign keys before triggering downstream API writes.'
    },
    {
      id: 'reliability',
      value: '99.9%',
      label: 'Pipeline Uptime & Reliability',
      subtext: '24/7 Automated Retries',
      icon: <Globe size={22} className="text-emerald-600" />,
      detail: 'Built-in exponential backoff, dead-letter queue error capturing, and instant webhook notifications to ensure zero lost transactions.'
    }
  ];

  return (
    <section className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((m) => {
            const isSelected = selectedMetric === m.id;
            return (
              <div
                key={m.id}
                onClick={() => setSelectedMetric(isSelected ? null : m.id)}
                className={`bg-slate-50 hover:bg-slate-100/80 p-6 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50/40 shadow-sm ring-2 ring-emerald-500/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100/80 flex items-center justify-center">
                    {m.icon}
                  </div>
                  <span className="text-[11px] font-mono-tech font-semibold text-slate-400">
                    CLICK TO EXPAND
                  </span>
                </div>

                <div className="font-headline text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-1">
                  {m.value}
                </div>

                <div className="font-semibold text-sm text-slate-800 mb-1">
                  {m.label}
                </div>

                <div className="text-xs text-slate-500 font-mono-tech">
                  {m.subtext}
                </div>

                {isSelected && (
                  <div className="mt-4 pt-3 border-t border-emerald-200/80 text-xs text-slate-700 leading-relaxed animate-fadeIn">
                    <p className="flex items-start gap-1.5">
                      <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>{m.detail}</span>
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
