import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, CheckCircle2, ArrowRight, Layers, FileCode, Clock, Sparkles, Check, Zap, Server, ShieldCheck } from 'lucide-react';

interface WorkflowScenario {
  id: string;
  title: string;
  category: string;
  description: string;
  estimatedTimeSaved: string;
  nodes: {
    id: string;
    label: string;
    type: 'trigger' | 'action' | 'condition' | 'output';
    tool: string;
    description: string;
    payloadSnippet: Record<string, any>;
  }[];
}

const SCENARIOS: WorkflowScenario[] = [
  {
    id: 'onboarding',
    title: 'Employee Onboarding & Provisioning',
    category: 'Power Platform & Azure AD',
    description: 'Eliminates 15 hours of manual HR data entry by automating identity verification, IT account creation, PDF contract drafting, and welcome alerts.',
    estimatedTimeSaved: '14 Days ➔ 48 Hours (85% Faster)',
    nodes: [
      {
        id: 'node-1',
        label: 'Candidate Form Submission',
        type: 'trigger',
        tool: 'Power Apps Portal',
        description: 'Candidate submits personal credentials and tax ID via responsive web form.',
        payloadSnippet: {
          event: 'FORM_SUBMISSION',
          candidateName: 'Jordan Vance',
          role: 'Senior Software Engineer',
          department: 'Engineering',
          submittedAt: '2025-05-12T09:30:00Z'
        }
      },
      {
        id: 'node-2',
        label: 'Data Validation & Encrypted Store',
        type: 'action',
        tool: 'Microsoft Dataverse',
        description: 'Schema verification runs; record is encrypted and saved to Dataverse table.',
        payloadSnippet: {
          recordId: 'DV-98241',
          validationStatus: 'PASSED',
          roleBasedAccess: 'HR_Admins_Only',
          piiEncrypted: true
        }
      },
      {
        id: 'node-3',
        label: 'Auto-Provision IT Account',
        type: 'action',
        tool: 'Azure AD / Graph API',
        description: 'Power Automate flow calls Microsoft Graph API to create email and assign software licenses.',
        payloadSnippet: {
          userPrincipalName: 'jordan.vance@company.com',
          accountStatus: 'ACTIVE',
          assignedLicenses: ['M365_E5', 'GitHub_Enterprise'],
          temporaryPasswordGenerated: true
        }
      },
      {
        id: 'node-4',
        label: 'Dynamic PDF Contract Generator',
        type: 'action',
        tool: 'Word Template Engine',
        description: 'Fills dynamic legal template with candidate details and generates locked PDF for digital signature.',
        payloadSnippet: {
          documentType: 'EMPLOYMENT_AGREEMENT_PDF',
          signatureStatus: 'PENDING_SIGNATURE',
          secureHash: 'sha256_8f9e0a1b2c3d4e5f'
        }
      },
      {
        id: 'node-5',
        label: 'Teams & Email Welcome Dispatch',
        type: 'output',
        tool: 'Teams & Outlook Webhook',
        description: 'Broadcasts hiring announcement to team channel and sends onboarding guide to new hire.',
        payloadSnippet: {
          teamsChannelNotified: '#engineering-team',
          calendarInviteSent: true,
          executionStatus: 'COMPLETED_SUCCESSFULLY'
        }
      }
    ]
  },
  {
    id: 'invoice-ocr',
    title: 'Intelligent Invoice OCR & ERP Sync',
    category: 'Power Automate & AI Builder',
    description: 'Automatically reads incoming supplier invoices, verifies totals against purchase orders, and requests 1-click approvals in Microsoft Teams.',
    estimatedTimeSaved: '25 min ➔ 2 min per Invoice (90% Faster)',
    nodes: [
      {
        id: 'node-1',
        label: 'Invoice Email Attachment Received',
        type: 'trigger',
        tool: 'Outlook Inbox Trigger',
        description: 'Monitors finance inbox and extracts PDF/image attachments in real time.',
        payloadSnippet: {
          sender: 'billing@cloudvendor.com',
          attachmentName: 'Invoice_INV-8842.pdf',
          sizeBytes: 245000
        }
      },
      {
        id: 'node-2',
        label: 'AI Document Parsing (OCR)',
        type: 'action',
        tool: 'AI Builder Document Model',
        description: 'Pre-trained AI extracts Vendor, Line Items, Tax Rate, and Total with 99% confidence.',
        payloadSnippet: {
          vendorName: 'Cloud Services Inc',
          invoiceNumber: 'INV-8842',
          totalAmountUSD: 4250.00,
          confidenceScore: 0.992
        }
      },
      {
        id: 'node-3',
        label: 'Purchase Order Matching Rule',
        type: 'condition',
        tool: 'Dataverse PO Registry',
        description: 'Checks invoice total against approved PO #PO-4412. Tolerances validated.',
        payloadSnippet: {
          poNumber: 'PO-4412',
          budgetRemaining: 15000.00,
          withinTolerance: true,
          matchStatus: 'EXACT_MATCH'
        }
      },
      {
        id: 'node-4',
        label: '1-Click Adaptive Card in Teams',
        type: 'action',
        tool: 'Microsoft Teams Adaptive Card',
        description: 'Sends interactive card to Department Head with Approve / Reject buttons.',
        payloadSnippet: {
          approver: 'sarah.director@company.com',
          action: 'APPROVED_BY_DIRECTOR',
          timestamp: '2025-05-12T10:14:22Z'
        }
      },
      {
        id: 'node-5',
        label: 'ERP Ledger Booking & Receipt',
        type: 'output',
        tool: 'Accounting REST API',
        description: 'Creates journal entry in accounting ledger and schedules payment transfer.',
        payloadSnippet: {
          voucherId: 'VCH-99201',
          paymentStatus: 'SCHEDULED_FOR_PAYMENT',
          auditLogged: true
        }
      }
    ]
  },
  {
    id: 'n8n-news',
    title: 'Market Intelligence & Content Distribution',
    category: 'n8n Orchestration & AI',
    description: 'Aggregates 40+ industry news feeds, deduplicates stories with cryptographic hashing, generates AI summaries, and dispatches to Slack/Teams.',
    estimatedTimeSaved: '10+ Hours / Week Saved for Leadership',
    nodes: [
      {
        id: 'node-1',
        label: 'Poll 42 Industry News Feeds',
        type: 'trigger',
        tool: 'n8n Schedule & Webhook',
        description: 'Asynchronously fetches articles from RSS feeds, competitor blogs, and API webhooks.',
        payloadSnippet: {
          sourcesPolled: 42,
          articlesFound: 18,
          timestamp: '2025-05-12T08:00:00Z'
        }
      },
      {
        id: 'node-2',
        label: 'SHA256 Content Deduplication',
        type: 'action',
        tool: 'n8n Code Node & PostgreSQL',
        description: 'Computes hash of title and URL to discard duplicate or syndicated stories.',
        payloadSnippet: {
          rawArticles: 18,
          uniqueArticles: 6,
          duplicatesDiscarded: 12
        }
      },
      {
        id: 'node-3',
        label: 'AI Summarization & Key Takeaways',
        type: 'action',
        tool: 'OpenAI / Claude LLM Node',
        description: 'Extracts 3 key executive takeaways, sentiment score, and urgency rating.',
        payloadSnippet: {
          executiveSummary: 'Major competitor launches cloud workflow automation feature.',
          impactScore: 'HIGH_PRIORITY',
          sentiment: 'NEUTRAL'
        }
      },
      {
        id: 'node-4',
        label: 'Multi-Channel Dispatcher',
        type: 'output',
        tool: 'Slack & Teams Webhook',
        description: 'Formats rich card message and broadcasts to executive and product channels.',
        payloadSnippet: {
          channels: ['#exec-briefings', '#product-strategy'],
          deliveryLatencyMs: 480,
          delivered: true
        }
      }
    ]
  }
];

export const InteractiveWorkflowDemo: React.FC = () => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>('onboarding');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [activeNodeIndex, setActiveNodeIndex] = useState<number>(-1);
  const [completedNodes, setCompletedNodes] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<'visual' | 'payload'>('visual');
  const [executionLogs, setExecutionLogs] = useState<{ time: string; text: string }[]>([]);

  const scenario = SCENARIOS.find((s) => s.id === selectedScenarioId) || SCENARIOS[0];

  // Reset state when scenario changes
  useEffect(() => {
    setIsRunning(false);
    setActiveNodeIndex(-1);
    setCompletedNodes([]);
    setExecutionLogs([]);
  }, [selectedScenarioId]);

  const handleRunPipeline = () => {
    if (isRunning) return;
    setIsRunning(true);
    setActiveNodeIndex(0);
    setCompletedNodes([]);
    setExecutionLogs([
      { time: '00:00.000', text: `▶ [INITIATING] Running "${scenario.title}" workflow...` }
    ]);

    let step = 0;
    const interval = setInterval(() => {
      if (step < scenario.nodes.length) {
        const currentNode = scenario.nodes[step];
        const logTime = `00:0${step + 1}.${Math.floor(Math.random() * 800 + 100)}`;
        
        setActiveNodeIndex(step);
        setCompletedNodes((prev) => [...prev, step]);
        setExecutionLogs((prev) => [
          ...prev,
          {
            time: logTime,
            text: `✓ [${currentNode.tool}] ${currentNode.label} — Executed successfully.`
          }
        ]);
        step++;
      } else {
        clearInterval(interval);
        setIsRunning(false);
        setActiveNodeIndex(scenario.nodes.length);
        setExecutionLogs((prev) => [
          ...prev,
          {
            time: '00:06.240',
            text: '✨ [PIPELINE SUCCESS] 100% completed. 0 errors detected. Estimated execution time: 480ms.'
          }
        ]);
      }
    }, 1100);
  };

  const handleReset = () => {
    setIsRunning(false);
    setActiveNodeIndex(-1);
    setCompletedNodes([]);
    setExecutionLogs([]);
  };

  const getNodeColor = (type: string) => {
    switch (type) {
      case 'trigger':
        return {
          badge: 'bg-amber-50 text-amber-700 border-amber-200',
          dot: 'bg-amber-500',
          title: 'Trigger'
        };
      case 'action':
        return {
          badge: 'bg-blue-50 text-blue-700 border-blue-200',
          dot: 'bg-blue-500',
          title: 'Action'
        };
      case 'condition':
        return {
          badge: 'bg-purple-50 text-purple-700 border-purple-200',
          dot: 'bg-purple-500',
          title: 'Condition'
        };
      case 'output':
        return {
          badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          dot: 'bg-emerald-500',
          title: 'Output'
        };
      default:
        return {
          badge: 'bg-slate-50 text-slate-700 border-slate-200',
          dot: 'bg-slate-500',
          title: 'Step'
        };
    }
  };

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200" id="demo">
      <div className="max-w-[1140px] mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-full mb-3">
            <Sparkles size={14} className="text-emerald-600" />
            <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
              Interactive Workflow Simulator
            </span>
          </div>
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            See How Automation Replaces Manual Work
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Select a real-world business scenario below and run the live simulation to see how data flows seamlessly between forms, databases, APIs, and communication tools.
          </p>
        </div>

        {/* Scenario Selection Tabs */}
        <div className="grid sm:grid-cols-3 gap-3 mb-8">
          {SCENARIOS.map((s) => {
            const isSelected = s.id === selectedScenarioId;
            return (
              <button
                key={s.id}
                onClick={() => setSelectedScenarioId(s.id)}
                className={`p-4 rounded-xl text-left transition-all border cursor-pointer ${
                  isSelected
                    ? 'bg-white border-emerald-500 shadow-md ring-2 ring-emerald-500/20'
                    : 'bg-white/60 hover:bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-mono-tech uppercase font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    {s.category}
                  </span>
                  {isSelected && <Check size={16} className="text-emerald-600" />}
                </div>
                <div className="font-headline text-sm font-bold text-slate-900 mb-1">
                  {s.title}
                </div>
                <div className="text-xs text-slate-500 line-clamp-2">
                  {s.description}
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Simulation Sandbox Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Top Control Bar */}
          <div className="p-4 sm:p-6 bg-slate-50/80 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono-tech text-slate-500 mb-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>SCENARIO: {scenario.title.toUpperCase()}</span>
              </div>
              <div className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                <Clock size={13} />
                <span>Impact: {scenario.estimatedTimeSaved}</span>
              </div>
            </div>

            {/* Run and Reset Buttons */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={handleRunPipeline}
                disabled={isRunning}
                className="flex-1 sm:flex-none bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50 shimmer-btn"
              >
                <Play size={14} className={isRunning ? 'animate-spin' : ''} />
                {isRunning ? 'Processing Flow...' : 'Run Live Flow'}
              </button>

              <button
                onClick={handleReset}
                disabled={isRunning || completedNodes.length === 0}
                className="px-3.5 py-2.5 rounded-lg text-xs font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-40"
                title="Reset simulation"
              >
                <RotateCcw size={14} />
              </button>

              {/* View Switcher Tabs */}
              <div className="hidden md:flex bg-slate-200/70 p-1 rounded-lg">
                <button
                  onClick={() => setActiveTab('visual')}
                  className={`px-3 py-1 rounded text-xs font-semibold transition-all ${
                    activeTab === 'visual'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Visual Flow
                </button>
                <button
                  onClick={() => setActiveTab('payload')}
                  className={`px-3 py-1 rounded text-xs font-semibold transition-all ${
                    activeTab === 'payload'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  JSON Payload
                </button>
              </div>
            </div>
          </div>

          {/* Visual Node Diagram */}
          {activeTab === 'visual' ? (
            <div className="p-6 sm:p-8 overflow-x-auto">
              <div className="min-w-[700px] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 relative">
                {scenario.nodes.map((node, index) => {
                  const isCurrent = activeNodeIndex === index;
                  const isDone = completedNodes.includes(index);
                  const colorConfig = getNodeColor(node.type);

                  return (
                    <React.Fragment key={node.id}>
                      {/* Node Card */}
                      <div
                        className={`flex-1 p-4 rounded-xl border transition-all duration-300 relative ${
                          isCurrent
                            ? 'bg-emerald-50/50 border-emerald-500 shadow-md ring-2 ring-emerald-500/20 -translate-y-1'
                            : isDone
                            ? 'bg-white border-emerald-300 shadow-xs'
                            : 'bg-slate-50/60 border-slate-200 opacity-80'
                        }`}
                      >
                        {/* Node Header Pill */}
                        <div className="flex items-center justify-between mb-2">
                          <span className={`text-[10px] font-mono-tech font-bold uppercase px-2 py-0.5 rounded border ${colorConfig.badge}`}>
                            {colorConfig.title}
                          </span>
                          {isDone ? (
                            <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                              <CheckCircle2 size={13} />
                            </span>
                          ) : (
                            <span className="text-[10px] font-mono-tech text-slate-400">
                              0{index + 1}
                            </span>
                          )}
                        </div>

                        {/* Tool Identifier */}
                        <div className="text-[11px] font-mono-tech font-semibold text-emerald-700 mb-0.5">
                          {node.tool}
                        </div>

                        {/* Node Title */}
                        <div className="font-headline text-xs font-bold text-slate-900 mb-1.5 leading-snug">
                          {node.label}
                        </div>

                        {/* Explanation */}
                        <p className="text-[11px] text-slate-500 leading-relaxed">
                          {node.description}
                        </p>
                      </div>

                      {/* Connector Arrow (between nodes) */}
                      {index < scenario.nodes.length - 1 && (
                        <div className="flex items-center justify-center py-1 md:py-0 md:px-1 text-slate-300">
                          <ArrowRight
                            size={16}
                            className={`transition-colors ${
                              isDone ? 'text-emerald-500' : 'text-slate-300'
                            }`}
                          />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          ) : (
            /* JSON Payload Inspection View */
            <div className="p-6 bg-slate-900 text-slate-100 font-mono-tech text-xs overflow-x-auto">
              <div className="flex items-center justify-between text-slate-400 text-[11px] mb-3 pb-2 border-b border-slate-800">
                <span>// REAL-TIME WORKFLOW PAYLOAD TELEMETRY</span>
                <span>STATUS: {isRunning ? 'EXECUTING' : completedNodes.length > 0 ? 'SUCCESS (200 OK)' : 'STANDBY'}</span>
              </div>
              <pre className="text-emerald-400 leading-relaxed">
                {JSON.stringify(
                  {
                    pipelineId: scenario.id,
                    orchestrationEngine: scenario.category,
                    timestamp: new Date().toISOString(),
                    steps: scenario.nodes.map((n, i) => ({
                      stepNumber: i + 1,
                      name: n.label,
                      tool: n.tool,
                      status: completedNodes.includes(i) ? 'COMPLETED' : 'STANDBY',
                      output: n.payloadSnippet
                    }))
                  },
                  null,
                  2
                )}
              </pre>
            </div>
          )}

          {/* Live Step Logs Console */}
          {executionLogs.length > 0 && (
            <div className="bg-slate-900 p-4 sm:p-5 border-t border-slate-200 font-mono-tech text-xs text-slate-300 space-y-1.5 max-h-44 overflow-y-auto terminal-scroll">
              <div className="text-[11px] text-slate-400 uppercase font-semibold mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Live Execution Telemetry
                </span>
                <span>{executionLogs.length} events recorded</span>
              </div>
              {executionLogs.map((log, idx) => (
                <div key={idx} className="flex gap-3 leading-relaxed">
                  <span className="text-slate-500 select-none">[{log.time}]</span>
                  <span className={log.text.includes('SUCCESS') ? 'text-emerald-400 font-semibold' : 'text-slate-200'}>
                    {log.text}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
