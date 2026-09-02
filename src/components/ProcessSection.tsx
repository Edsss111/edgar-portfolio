import React from 'react';
import { 
  GitCommit, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  Sparkles,
  Users
} from 'lucide-react';
import { processSteps } from '../data/portfolioData';

interface ProcessSectionProps {
  darkMode: boolean;
  onBookCall: () => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({
  darkMode,
  onBookCall,
}) => {
  return (
    <section id="process" className="py-20 md:py-28 relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-indigo-400 font-semibold mb-3 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
            <GitCommit className="w-3.5 h-3.5" />
            <span>Structured Sprint Cadence</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            How We Build Together
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3">
            A frictionless, transparent workflow designed to minimize your overhead while maximizing delivery speed. You stay informed at every step with zero black-box mystery.
          </p>
        </div>

        {/* 5 Process Steps Timeline */}
        <div className="relative">
          {/* Connecting vertical line on desktop */}
          <div className="hidden lg:block absolute left-8 top-12 bottom-12 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-emerald-500 -z-10" />

          <div className="space-y-8">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className={`rounded-3xl border p-6 sm:p-8 transition-all relative ${
                  darkMode
                    ? 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700'
                    : 'bg-white border-slate-200 shadow-md'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Step Badge & Duration */}
                  <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 text-indigo-400 flex items-center justify-center font-bold text-lg font-mono">
                        0{step.step}
                      </div>
                      <div className="lg:hidden">
                        <span className="text-xs font-mono text-indigo-400 font-semibold uppercase">{step.duration}</span>
                        <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{step.title}</h3>
                      </div>
                    </div>

                    <div className="hidden lg:block space-y-1">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium border ${
                        darkMode ? 'bg-slate-800/80 text-indigo-300 border-slate-700' : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                      }`}>
                        <Clock className="w-3.5 h-3.5 text-indigo-500" />
                        {step.duration}
                      </span>
                      <div className="text-[11px] text-slate-400 pt-2 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Client load: {step.clientCommitment.split('+')[0]}</span>
                      </div>
                    </div>
                  </div>

                  {/* Main Details */}
                  <div className="lg:col-span-9 space-y-4">
                    <div className="hidden lg:block">
                      <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{step.title}</h3>
                    </div>

                    <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                      {step.description}
                    </p>

                    {/* Deliverables checklist */}
                    <div className="pt-2">
                      <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-2.5">
                        Guaranteed Milestone Deliverables:
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {step.deliverables.map((item, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl bg-slate-950/50 border border-slate-800/80 flex items-start gap-2 text-xs text-slate-300"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Client commitment callout */}
                    <div className="p-3 rounded-xl bg-indigo-500/5 border border-indigo-500/20 text-xs flex items-center justify-between text-indigo-300">
                      <span className="font-medium">
                        ⏱️ <strong>Client Commitment:</strong> {step.clientCommitment}
                      </span>
                      <span className="hidden sm:inline text-slate-400 font-mono text-[11px]">
                        Asynchronous & streamlined
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA banner */}
        <div className="mt-14 text-center">
          <button
            onClick={onBookCall}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-500/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ready to start Step 1? Schedule a 30-min discovery call</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
