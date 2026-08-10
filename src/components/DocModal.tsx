import React from 'react';
import { X, FileCode, Shield, CheckCircle2 } from 'lucide-react';

interface DocModalProps {
  type: 'docs' | 'privacy' | 'terms';
  onClose: () => void;
}

export const DocModal: React.FC<DocModalProps> = ({ type, onClose }) => {
  const titles = {
    docs: 'System Documentation & Architectural Standards',
    privacy: 'Enterprise Data Privacy & Security Protocol',
    terms: 'Service Level Agreement & Client Deliverables'
  };

  const contents = {
    docs: [
      '1. ARCHITECTURE OVERVIEW: Workflows are engineered on Microsoft Power Platform (Power Apps, Power Automate, Dataverse) and containerized n8n orchestration engines for high availability and zero vendor lock-in.',
      '2. SECURITY & ACCESS CONTROL: All data access is governed via Microsoft Dataverse Role-Based Access Control (RBAC), environment variable isolation, and encrypted webhook authentication headers.',
      '3. AUDIT LOGGING & TRACING: All transactional triggers, state changes, and error exceptions are recorded in persistent Dataverse / SQL tables for complete 365-day compliance auditing.'
    ],
    privacy: [
      '1. ZERO UNSANCTIONED DATA RETENTION: Client candidate, financial, and proprietary data is processed strictly within the workflow lifecycle and is never retained outside client-governed databases.',
      '2. ENCRYPTED DATA TRANSMISSION: All API payloads pass through TLS 1.3 encrypted channels using OAuth 2.0 / API Key headers.',
      '3. COMPLIANCE STANDARDS: Workflows are architected in compliance with standard GDPR, HIPAA, and SOC2 data privacy guidelines.'
    ],
    terms: [
      '1. SERVICE AVAILABILITY: Automated workflows are engineered for 99.9% operational availability with automated retry mechanisms.',
      '2. INTELLECTUAL PROPERTY: All custom Power Apps, cloud flows, and scripts remain 100% the intellectual property of the client upon project delivery.',
      '3. 30-DAY HYPERCARE: Standard engagements include 30 days of post-deployment support and logic optimization at no additional charge.'
    ]
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white max-w-xl w-full p-6 sm:p-8 rounded-2xl relative border border-slate-200 shadow-2xl max-h-[85vh] overflow-y-auto terminal-scroll">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-full border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div className="flex items-center gap-2 text-emerald-800 font-mono-tech text-xs uppercase font-bold mb-1.5">
          <FileCode size={15} className="text-emerald-600" />
          <span>// PROTOCOL_DOCUMENTATION</span>
        </div>

        <h3 className="font-headline text-2xl font-bold text-slate-900 mb-6">
          {titles[type]}
        </h3>

        <div className="space-y-3 text-xs text-slate-600">
          {contents[type].map((paragraph, i) => (
            <div key={i} className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-slate-700 leading-relaxed">
              {paragraph}
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-6 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Acknowledge & Close
          </button>
        </div>
      </div>
    </div>
  );
};
