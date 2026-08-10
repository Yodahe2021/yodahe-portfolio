import React from 'react';
import { Globe2, ShieldCheck, Clock, MessageSquareCode, FileText, CheckCircle, Sparkles } from 'lucide-react';

export const RemoteReady: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-[1140px] mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-full">
            <Globe2 size={14} className="text-emerald-600" />
            <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
              Global Remote Collaboration
            </span>
          </div>

          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
            Seamless Asynchronous Workflow Delivery
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Whether your engineering and business teams are in North America, Europe, or the Middle East, I work autonomously with complete transparency, regular async updates, and zero friction.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <ShieldCheck size={18} className="text-emerald-600" />
                <span>Full Task Ownership</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                From initial requirements gathering to architecture, testing, deployment, and post-launch monitoring.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <MessageSquareCode size={18} className="text-emerald-600" />
                <span>Clear Async Updates</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Concise daily Slack/Teams summaries, Loom walkthrough videos, and structured Git pull requests.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <FileText size={18} className="text-emerald-600" />
                <span>Complete Runbooks</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Every flow is delivered with clear architecture diagrams and administrative handoff documentation.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <Clock size={18} className="text-emerald-600" />
                <span>Flexible Time Zones</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Comfortable overlapping with US (EST/PST), European (CET/GMT), and African/Middle Eastern teams.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Global Collaboration Radar Card */}
        <div className="lg:col-span-5 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mb-4 shadow-xs">
            <Globe2 size={32} />
          </div>

          <h3 className="font-headline text-lg font-bold text-slate-900 mb-1">
            100% Remote & Distributed Ready
          </h3>
          <p className="text-xs text-slate-500 max-w-xs mb-6">
            Equipped with enterprise-grade cloud environments, secure VPN access, and modern developer tooling.
          </p>

          <div className="w-full space-y-2.5 text-xs font-mono-tech text-left border-t border-slate-100 pt-6">
            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-200">
              <span className="text-slate-500">OPERATIONAL ZONE:</span>
              <span className="font-bold text-slate-800">UTC-8 to UTC+3</span>
            </div>
            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-200">
              <span className="text-slate-500">COMMUNICATION:</span>
              <span className="font-bold text-emerald-700">Slack, Teams, Email, Git</span>
            </div>
            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-200">
              <span className="text-slate-500">DELIVERY SPRINT:</span>
              <span className="font-bold text-slate-800">1-2 Week Iterations</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
