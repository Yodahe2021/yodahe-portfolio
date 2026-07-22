import React from 'react';
import { X, FileCode } from 'lucide-react';

interface DocModalProps {
  type: 'docs' | 'privacy' | 'terms';
  onClose: () => void;
}

export const DocModal: React.FC<DocModalProps> = ({ type, onClose }) => {
  const titles = {
    docs: 'System Documentation Protocol',
    privacy: 'Data Privacy & Security Protocol',
    terms: 'Service Level Agreement & Terms'
  };

  const contents = {
    docs: [
      '1. ARCHITECTURE OVERVIEW: Automata Sys provides enterprise workflow automation built primarily on Microsoft Power Platform (Power Apps, Power Automate, Dataverse) and self-hosted n8n open orchestration.',
      '2. SECURITY SCHEMA: Data access is strictly restricted through Dataverse Role-Based Access Control (RBAC), environment variable isolation, and encrypted webhooks.',
      '3. AUDIT LOGGING: All transaction triggers, workflow state transitions, and error flags are recorded in persistent Dataverse tables for 365-day compliance auditing.'
    ],
    privacy: [
      '1. ZERO UNSANCTIONED DATA RETENTION: No personal candidate, employee, or corporate data is stored beyond required workflow lifecycle windows.',
      '2. DATA TRANSMISSION SECURITY: All API payloads pass through TLS 1.3 encrypted channels with OAuth 2.0 / API Key authentication headers.',
      '3. COMPLIANCE STANDARDS: Workflows adhere to standard GDPR & enterprise data protection regulations.'
    ],
    terms: [
      '1. SERVICE AVAILABILITY: Automated workflows are engineered for 99.9% operational availability with automated retry mechanisms.',
      '2. CODE INTELLECTUAL PROPERTY: Custom Power Apps solutions, flows, and scripts remain full property of the client upon project delivery.',
      '3. SUPPORT PROTOCOL: Standard maintenance includes 30 days post-deployment hypercare for logic fine-tuning.'
    ]
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="glass-card max-w-xl w-full p-6 sm:p-8 rounded-2xl relative border border-[#223052] max-h-[85vh] overflow-y-auto terminal-scroll">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#8A96AB] hover:text-[#00ff9d] p-1.5 rounded-full border border-[#223052] transition-colors cursor-pointer"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-2 text-[#00e38b] font-mono-tech text-xs uppercase mb-2">
          <FileCode size={16} />
          <span>// PROTOCOL_DOCUMENTATION</span>
        </div>

        <h3 className="font-headline text-2xl font-bold text-white mb-6">
          {titles[type]}
        </h3>

        <div className="space-y-4 font-['IBM_Plex_Sans'] text-xs text-[#8A96AB]">
          {contents[type].map((paragraph, i) => (
            <div key={i} className="bg-[#0a0e16] p-4 rounded-xl border border-[#223052] text-[#e0e2ed] leading-relaxed">
              {paragraph}
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-[#223052] flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#121B31] border border-[#223052] text-[#00ff9d] px-6 py-2 rounded-lg font-mono-tech text-xs uppercase hover:border-[#00ff9d] transition-colors cursor-pointer"
          >
            Acknowledge_Close
          </button>
        </div>
      </div>
    </div>
  );
};
