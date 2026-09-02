import React, { useState, useMemo } from 'react';
import {
  Target,
  Check,
  Send,
  Copy,
  CheckCheck,
  ArrowRight,
  Briefcase,
  Building2,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import {
  roleOptions,
  industryOptions,
  requirementOptions,
  workSetupOptions,
} from '../data/calculatorData';
import { soundManager } from '../utils/audio';

interface RoleFitAnalyzerProps {
  darkMode: boolean;
  onSendFitToContact: (summary: {
    roleTitle: string;
    industry: string;
    requirements: string[];
    workSetup: string;
    matchScore: number;
  }) => void;
}

export const RoleFitAnalyzer: React.FC<RoleFitAnalyzerProps> = ({
  darkMode,
  onSendFitToContact,
}) => {
  const [roleId, setRoleId] = useState('sales-supervisor');
  const [industryId, setIndustryId] = useState('fmcg');
  const [requirementIds, setRequirementIds] = useState<string[]>([
    'team-lead',
    'reporting',
    'order-processing',
    'cross-dept',
  ]);
  const [setupId, setSetupId] = useState('onsite-ph');
  const [copied, setCopied] = useState(false);

  const role = useMemo(() => roleOptions.find((r) => r.id === roleId) || roleOptions[0], [roleId]);
  const industry = useMemo(
    () => industryOptions.find((i) => i.id === industryId) || industryOptions[0],
    [industryId]
  );
  const setup = useMemo(
    () => workSetupOptions.find((s) => s.id === setupId) || workSetupOptions[0],
    [setupId]
  );

  const toggleRequirement = (id: string) => {
    soundManager.playTone(600, 0.04);
    setRequirementIds((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const { matchScore, matchedEvidence, coverage } = useMemo(() => {
    const selected = requirementOptions.filter((r) => requirementIds.includes(r.id));
    const totalWeight = selected.reduce((sum, r) => sum + r.weight, 0);
    const maxWeight = selected.length * 10;

    const requirementScore = maxWeight > 0 ? (totalWeight / maxWeight) * 100 : 100;

    const raw =
      role.baseMatch * 0.6 +
      requirementScore * 0.2 +
      (80 + industry.matchBoost * 3) * 0.12 +
      (80 + setup.matchBoost * 4) * 0.08;

    const score = Math.max(70, Math.min(99, Math.round(raw)));

    return {
      matchScore: score,
      matchedEvidence: selected.map((r) => ({ title: r.title, evidence: r.evidence })),
      coverage: selected.length,
    };
  }, [role, industry, setup, requirementIds]);

  const handleSend = () => {
    soundManager.playTone(850, 0.07);
    onSendFitToContact({
      roleTitle: role.title,
      industry: industry.label,
      requirements: requirementOptions
        .filter((r) => requirementIds.includes(r.id))
        .map((r) => r.title),
      workSetup: setup.label,
      matchScore,
    });
  };

  const handleCopy = () => {
    soundManager.playTone(700, 0.04);
    const reqs = requirementOptions
      .filter((r) => requirementIds.includes(r.id))
      .map((r) => `- ${r.title}: ${r.evidence}`)
      .join('\n');

    const text = `Role Fit Summary — Edgar Tuliao
Role: ${role.title}
Industry: ${industry.label}
Work setup: ${setup.label}
Indicative match: ${matchScore}%

Requirement evidence:
${reqs}

Supporting background:
${role.evidence.map((e) => `- ${e}`).join('\n')}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const cardBase = darkMode
    ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-300'
    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700';

  return (
    <section id="fit" className="py-20 md:py-28 relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-indigo-400 font-semibold mb-3 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
            <Target className="w-3.5 h-3.5" />
            <span>For Recruiters & Hiring Managers</span>
          </div>
          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Check the Fit for Your Role
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3">
            Select the role you are hiring for and the requirements that matter most. You will
            instantly see how my experience maps to each one — with the exact evidence from my career
            history.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-10">
            {/* Step 1: Role */}
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[11px]">
                  1
                </span>
                Which role are you hiring for?
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {roleOptions.map((r) => {
                  const active = roleId === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => {
                        soundManager.playTone(550, 0.03);
                        setRoleId(r.id);
                      }}
                      className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                        active
                          ? 'bg-indigo-600/15 border-indigo-500 ring-1 ring-indigo-500 text-white'
                          : cardBase
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold">{r.title}</span>
                        <span className="text-[11px] font-mono text-indigo-400 font-semibold shrink-0">
                          {r.baseMatch}% base
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{r.subtitle}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Industry */}
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[11px]">
                  2
                </span>
                Your industry
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {industryOptions.map((i) => {
                  const active = industryId === i.id;
                  return (
                    <button
                      key={i.id}
                      type="button"
                      onClick={() => {
                        soundManager.playTone(570, 0.03);
                        setIndustryId(i.id);
                      }}
                      className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer ${
                        active
                          ? 'bg-indigo-600/15 border-indigo-500 ring-1 ring-indigo-500 text-white'
                          : cardBase
                      }`}
                    >
                      <div className="text-xs font-bold">{i.label}</div>
                      <div className="text-[11px] text-slate-400 mt-1">{i.note}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Requirements */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[11px]">
                    3
                  </span>
                  Must-have requirements
                </span>
                <span className="text-xs text-indigo-400 font-mono">
                  {requirementIds.length} of {requirementOptions.length} selected
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {requirementOptions.map((req) => {
                  const checked = requirementIds.includes(req.id);
                  return (
                    <div
                      key={req.id}
                      onClick={() => toggleRequirement(req.id)}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
                        checked
                          ? 'bg-indigo-600/10 border-indigo-500/80 text-white'
                          : cardBase
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${
                          checked
                            ? 'bg-indigo-600 text-white'
                            : darkMode
                            ? 'border border-slate-700 bg-slate-800'
                            : 'border border-slate-300 bg-slate-100'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-slate-200">{req.title}</span>
                          <span className="text-[10px] font-mono text-indigo-400 uppercase shrink-0">
                            {req.category}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">{req.description}</p>
                        {checked && (
                          <p className="text-[11px] text-emerald-400 mt-1.5 flex items-start gap-1">
                            <Check className="w-3 h-3 mt-0.5 shrink-0" />
                            <span>{req.evidence}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Setup */}
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[11px]">
                  4
                </span>
                Work setup
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                {workSetupOptions.map((s) => {
                  const active = setupId === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        soundManager.playTone(590, 0.03);
                        setSetupId(s.id);
                      }}
                      className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer ${
                        active
                          ? 'bg-indigo-600/15 border-indigo-500 ring-1 ring-indigo-500 text-white'
                          : cardBase
                      }`}
                    >
                      <div className="text-xs font-bold">{s.label}</div>
                      <div className="text-[11px] text-slate-400 mt-1">{s.note}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sticky result card */}
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
            <div
              className={`p-6 sm:p-7 rounded-3xl border shadow-2xl relative overflow-hidden ${
                darkMode
                  ? 'bg-slate-900/80 border-slate-800 backdrop-blur-xl'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500" />

              <div className="space-y-6">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Indicative Role Match
                  </div>
                  <div className="flex items-end gap-2 mt-1">
                    <span
                      className={`text-5xl font-extrabold font-mono tracking-tight ${
                        darkMode ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {matchScore}%
                    </span>
                    <span className="text-xs text-emerald-400 font-semibold mb-2">
                      Strong fit
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-3 h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-500"
                      style={{ width: `${matchScore}%` }}
                    />
                  </div>
                </div>

                {/* Summary rows */}
                <div className="space-y-2.5 text-xs pt-2 border-t border-slate-800/60">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-indigo-400" /> Role
                    </span>
                    <span className={`font-semibold text-right ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {role.title}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-indigo-400" /> Industry
                    </span>
                    <span className="text-indigo-300 font-medium text-right">{industry.label}</span>
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-indigo-400" /> Setup
                    </span>
                    <span className="text-slate-200 font-medium text-right">{setup.label}</span>
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Requirements met
                    </span>
                    <span className="text-emerald-400 font-bold text-right font-mono">
                      {coverage} / {coverage}
                    </span>
                  </div>
                </div>

                {/* Evidence */}
                <div className="pt-2 border-t border-slate-800/60">
                  <div className="text-[11px] font-mono uppercase text-slate-400 mb-2">
                    Supporting Career Evidence
                  </div>
                  <ul className="space-y-1.5">
                    {role.evidence.map((e, i) => (
                      <li key={i} className="text-[11px] text-slate-300 flex items-start gap-1.5">
                        <Check className="w-3 h-3 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{e}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {matchedEvidence.length > 0 && (
                  <div className="pt-2 border-t border-slate-800/60 max-h-40 overflow-y-auto">
                    <div className="text-[11px] font-mono uppercase text-slate-400 mb-2">
                      Requirement Mapping
                    </div>
                    <ul className="space-y-2">
                      {matchedEvidence.map((m, i) => (
                        <li key={i} className="text-[11px]">
                          <span className="text-white font-semibold">{m.title}</span>
                          <span className="text-slate-400 block">{m.evidence}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Actions */}
                <div className="space-y-2.5 pt-2">
                  <button
                    type="button"
                    onClick={handleSend}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white text-xs sm:text-sm font-bold shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send This Role to Edgar</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-300 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied to clipboard</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Fit Summary</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[11px] text-slate-400 text-center leading-relaxed">
                  Match is an indicative guide based on documented CV experience — happy to walk
                  through any requirement in detail on a call.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
