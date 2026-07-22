import React, { useState } from 'react';
import { Activity, ShieldCheck, Zap, Globe } from 'lucide-react';

export const Metrics: React.FC = () => {
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null);

  const metrics = [
    {
      id: 'solutions',
      value: '6+',
      label: 'SOLUTIONS_DEPLOYED',
      icon: <Zap size={20} className="text-[#00ff9d]" />,
      detail: 'Enterprise Power Apps and n8n production instances orchestrating cross-department workflows.'
    },
    {
      id: 'hr-modules',
      value: '3+',
      label: 'HR_MODULES',
      icon: <Activity size={20} className="text-[#00ff9d]" />,
      detail: 'Onboarding automation, document verification engines, and employee cafeteria management systems.'
    },
    {
      id: 'remote',
      value: '100%',
      label: 'REMOTE_READY',
      icon: <Globe size={20} className="text-[#00ff9d]" />,
      detail: 'Asynchronous operational architecture with transparent git commits, documented APIs, and clear specs.'
    },
    {
      id: 'reliability',
      value: '24/7',
      label: 'SYSTEM_RELIABILITY',
      icon: <ShieldCheck size={20} className="text-[#00ff9d]" />,
      detail: 'High-availability automated triggers with retry policies, failure alerting, and audit logs.'
    }
  ];

  return (
    <section className="max-w-[1040px] mx-auto px-6 py-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {metrics.map((m) => {
          const isSelected = selectedMetric === m.id;
          return (
            <div
              key={m.id}
              onClick={() => setSelectedMetric(isSelected ? null : m.id)}
              className={`glass-card p-6 rounded-xl text-center cursor-pointer transition-all ${
                isSelected ? 'border-[#00ff9d] bg-[#121B31]' : ''
              }`}
            >
              <div className="flex justify-center mb-2">{m.icon}</div>
              <div className="font-headline text-3xl sm:text-4xl font-bold text-[#00e38b] tracking-tight">
                {m.value}
              </div>
              <div className="font-mono-tech text-xs text-[#8A96AB] uppercase mt-2 tracking-wider">
                {m.label}
              </div>
              {isSelected && (
                <div className="mt-3 text-[11px] text-[#e0e2ed] font-['IBM_Plex_Sans'] border-t border-[#223052] pt-3 animate-fadeIn">
                  {m.detail}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
