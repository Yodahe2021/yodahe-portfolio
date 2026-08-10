import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Sparkles, CheckCircle2 } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

const FAQS: FaqItem[] = [
  {
    category: 'Platforms & Approach',
    question: 'When do you use Microsoft Power Platform vs. n8n or custom Python?',
    answer: 'I select the right tool based on your existing infrastructure, budget, and data governance requirements. If your organization already uses Microsoft 365, Teams, and Azure, Power Platform (Power Apps, Power Automate, Dataverse) offers seamless enterprise SSO, role-based security, and deep Office 365 native integrations. For high-volume webhook ingestion, cost-sensitive high-frequency automations, or cross-cloud integrations (e.g. Postgres, Slack, custom APIs), I deploy self-hosted n8n in Docker or write custom Python microservices.'
  },
  {
    category: 'Implementation & Timelines',
    question: 'How fast can a new automated workflow or internal app be deployed?',
    answer: 'Standard automation pipelines (e.g., invoice OCR parsing, automated contract drafting, or multi-step approval flows) are typically scoped, developed, and tested in 1 to 2 weeks. Comprehensive multi-app suites (like full HR onboarding portals or cafeteria meal management systems) usually take 3 to 4 weeks, including user testing, schema validation, and hypercare.'
  },
  {
    category: 'System Integrations',
    question: 'Can you integrate legacy software or internal databases without public APIs?',
    answer: 'Yes! For legacy desktop software or internal on-premise systems without modern REST APIs, I implement Power Automate Desktop (RPA) UI flows and On-Premises Data Gateways to securely bridge internal SQL Server databases or file shares with cloud automations.'
  },
  {
    category: 'Reliability & Maintenance',
    question: 'What happens if a third-party API goes down or an error occurs in a flow?',
    answer: 'All workflows are engineered with industrial reliability patterns: exponential backoff retry policies, dead-letter error logging in Dataverse/PostgreSQL, and instant failure alerts sent directly to administrator Teams/Slack channels. Furthermore, all projects include 30 days of complimentary post-deployment hypercare support.'
  },
  {
    category: 'Hiring & Collaboration',
    question: 'How do you collaborate with remote teams and stakeholders?',
    answer: 'I work 100% remotely across flexible global time zones (UTC-8 to UTC+3). I prioritize clear asynchronous communication: visual flowchart diagrams (Miro/Lucidchart), well-commented code and solution exports, weekly sprint demos, and comprehensive handoff documentation so your internal team can manage the solution with confidence.'
  }
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200" id="faq">
      <div className="max-w-[840px] mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-full mb-3">
            <HelpCircle size={14} className="text-emerald-600" />
            <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
              Frequently Asked Questions
            </span>
          </div>
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Clear Answers for Your Automation Needs
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Everything you need to know about working with an Automation Engineer.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-5 sm:p-6 text-left flex justify-between items-center gap-4 hover:bg-slate-50/60 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <h3 className="font-headline text-base sm:text-lg font-bold text-slate-900">
                      {faq.question}
                    </h3>
                  </div>
                  <div className="text-slate-400 shrink-0">
                    {isOpen ? <ChevronUp size={20} className="text-emerald-600" /> : <ChevronDown size={20} />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-slate-600 text-sm leading-relaxed border-t border-slate-100 bg-slate-50/40">
                    <div className="text-xs font-mono-tech uppercase font-semibold text-emerald-700 mb-2">
                      // {faq.category}
                    </div>
                    <p>{faq.answer}</p>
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
