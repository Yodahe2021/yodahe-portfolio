import React, { useState } from 'react';
import { Calculator, Clock, DollarSign, TrendingUp, Sparkles, ArrowRight, ShieldCheck, Check } from 'lucide-react';

interface RoiCalculatorProps {
  onOpenContactModal: () => void;
}

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({ onOpenContactModal }) => {
  const [teamSize, setTeamSize] = useState<number>(8);
  const [manualHoursPerWeek, setManualHoursPerWeek] = useState<number>(6);
  const [hourlyRate, setHourlyRate] = useState<number>(45);

  // Automation calculations (assuming ~80% of repetitive busywork is automated)
  const totalWeeklyManualHours = teamSize * manualHoursPerWeek;
  const annualManualHours = totalWeeklyManualHours * 52;
  const annualHoursSaved = Math.round(annualManualHours * 0.8);
  const annualCostSaved = Math.round(annualHoursSaved * hourlyRate);
  const paybackWeeks = Math.max(1, Math.round((5000 / (annualCostSaved / 52)) * 10) / 10);

  return (
    <section className="py-20 bg-white border-b border-slate-200" id="calculator">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-full mb-3">
            <Calculator size={14} className="text-emerald-600" />
            <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
              Business Value & ROI
            </span>
          </div>
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            How Much Time & Money Can Automation Save You?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Repetitive copy-pasting, manual data validation, spreadsheet updates, and email chasing cost teams hundreds of hours every month. Adjust the sliders below to see your potential savings.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Sliders Input Panel */}
          <div className="lg:col-span-7 bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-6">
            <h3 className="font-headline text-lg font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200/80 pb-3">
              <span>Workflow & Team Parameters</span>
            </h3>

            {/* Slider 1: Team Size */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm font-semibold text-slate-700">
                <label htmlFor="team-size">Team Members Doing Repetitive Tasks</label>
                <span className="text-emerald-700 font-mono-tech bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200 font-bold">
                  {teamSize} {teamSize === 1 ? 'person' : 'people'}
                </span>
              </div>
              <input
                id="team-size"
                type="range"
                min="1"
                max="50"
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono-tech">
                <span>1 person</span>
                <span>25 people</span>
                <span>50+ people</span>
              </div>
            </div>

            {/* Slider 2: Hours per Week */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm font-semibold text-slate-700">
                <label htmlFor="manual-hours">Manual Hours Spent Per Person / Week</label>
                <span className="text-emerald-700 font-mono-tech bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200 font-bold">
                  {manualHoursPerWeek} hrs / week
                </span>
              </div>
              <input
                id="manual-hours"
                type="range"
                min="1"
                max="20"
                value={manualHoursPerWeek}
                onChange={(e) => setManualHoursPerWeek(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono-tech">
                <span>1 hr</span>
                <span>10 hrs</span>
                <span>20 hrs</span>
              </div>
            </div>

            {/* Slider 3: Hourly Rate */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm font-semibold text-slate-700">
                <label htmlFor="hourly-rate">Average Blended Hourly Cost</label>
                <span className="text-emerald-700 font-mono-tech bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200 font-bold">
                  ${hourlyRate} / hour
                </span>
              </div>
              <input
                id="hourly-rate"
                type="range"
                min="20"
                max="120"
                step="5"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono-tech">
                <span>$20/hr</span>
                <span>$70/hr</span>
                <span>$120/hr</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
              <ShieldCheck size={16} className="text-emerald-600 shrink-0 mt-0.5" />
              <span>
                Calculations assume standard 80% automated task handoff with human-in-the-loop approvals, eliminating routine transcription and document formatting.
              </span>
            </div>
          </div>

          {/* Results Display Panel */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 sm:p-8 rounded-2xl shadow-lg flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between text-xs font-mono-tech text-emerald-400 uppercase tracking-wider mb-4 pb-2 border-b border-slate-700">
                <span>// ESTIMATED ANNUAL RETURN</span>
                <span className="flex items-center gap-1">
                  <Sparkles size={12} /> Live Result
                </span>
              </div>

              {/* Primary Cost Saved Metric */}
              <div className="mb-6">
                <div className="text-xs text-slate-400 uppercase font-semibold mb-1">
                  Estimated Annual Cost Saved
                </div>
                <div className="font-headline text-4xl sm:text-5xl font-bold text-emerald-400 tracking-tight">
                  ${annualCostSaved.toLocaleString()}
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  equivalent to ${(Math.round(annualCostSaved / 12)).toLocaleString()} in monthly operational overhead
                </div>
              </div>

              {/* Secondary Metrics Grid */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700/80">
                <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <Clock size={14} className="text-emerald-400" />
                    <span>Hours Saved / Year</span>
                  </div>
                  <div className="font-headline text-2xl font-bold text-white">
                    {annualHoursSaved.toLocaleString()} hrs
                  </div>
                </div>

                <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <TrendingUp size={14} className="text-emerald-400" />
                    <span>Processing Speed</span>
                  </div>
                  <div className="font-headline text-2xl font-bold text-white">
                    5x–10x Faster
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action button */}
            <div className="space-y-3 pt-4 border-t border-slate-700/80">
              <button
                onClick={onOpenContactModal}
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 py-3.5 rounded-xl font-headline text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                <span>Automate Your Team's Workflows</span>
                <ArrowRight size={16} />
              </button>
              <p className="text-center text-[11px] text-slate-400">
                Free initial workflow audit & architectural scoping
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
