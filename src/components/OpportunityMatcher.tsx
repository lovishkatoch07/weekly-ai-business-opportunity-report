import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { OPPORTUNITIES } from "../data";
import { Playbook } from "../types";
import { Sparkles, Zap, DollarSign, Hourglass, Layers, ArrowRight, RotateCcw, CheckCircle2, ShieldAlert } from "lucide-react";

export default function OpportunityMatcher() {
  const [background, setBackground] = useState<string>("No-code");
  const [commitment, setCommitment] = useState<string>("Under 5 hrs/wk");
  const [capital, setCapital] = useState<string>("Zero");
  
  const [isCaclulating, setIsCalculating] = useState<boolean>(false);
  const [progressStep, setProgressStep] = useState<number>(0);
  const [matchedPlaybook, setMatchedPlaybook] = useState<Playbook | null>(null);
  const [joinedSuccess, setJoinedSuccess] = useState<boolean>(false);
  const [emailInput, setEmailInput] = useState<string>("");

  const handleStartMatching = () => {
    setIsCalculating(true);
    setProgressStep(0);
    setMatchedPlaybook(null);
    setJoinedSuccess(false);

    // Progressive loading indicators
    const steps = [
      "Quering AI opportunity database...",
      "Filtering saturation and agency pricing tiers...",
      "Assembling actionable no-code execution steps..."
    ];

    setTimeout(() => setProgressStep(1), 700);
    setTimeout(() => setProgressStep(2), 1400);
    setTimeout(() => {
      // Find matches
      const filtered = OPPORTUNITIES.filter(o => {
        const backgroundLower = background.toLowerCase();
        
        if (backgroundLower.includes("web") || backgroundLower.includes("dev")) {
          return o.difficulty === "Medium" || o.id === "voice-agent-broker" || o.id === "workflow-blueprinter";
        }
        if (backgroundLower.includes("writ") || backgroundLower.includes("design") || backgroundLower.includes("content")) {
          return o.id === "localized-dubbing" || o.id === "realestate-enricher" || o.id === "niche-podcast-clapper";
        }
        if (commitment.includes("Under 5")) {
          return o.timeCommitment === "Under 5 hrs/wk";
        }
        if (capital.includes("Zero")) {
          return o.capital === "Zero";
        }
        return true;
      });

      const match = filtered.length > 0 ? filtered[Math.floor(Math.random() * filtered.length)] : OPPORTUNITIES[0];
      setMatchedPlaybook(match);
      setIsCalculating(false);
    }, 2200);
  };

  const handleClaimPlaybook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !emailInput.includes("@")) return;
    setJoinedSuccess(true);
  };

  return (
    <div id="opportunity-matcher" className="w-full bg-[#121214] rounded-2xl border border-white/5 p-6 md:p-8 relative overflow-hidden shadow-2xl">
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mb-6 border-b border-white/5 pb-5">
        <div className="inline-flex items-center gap-2 bg-blue-950/20 text-blue-400 font-mono text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full border border-blue-500/10 mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          INTERACTIVE AI PLAYBOOK PARTNER
        </div>
        <h3 className="text-2xl font-bold text-white tracking-tight font-sans">
          Find Your Custom AI Arbitrage Match
        </h3>
        <p className="text-slate-400 text-sm mt-1 leading-relaxed">
          Select your baseline limits and instantly secure a custom step-by-step business playbook tailored to your exact starting environment.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!isCaclulating && !matchedPlaybook && (
          <motion.div
            key="matcher-form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Background */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">
                  1. Your Core Competency
                </label>
                <div className="relative">
                  <select
                    value={background}
                    onChange={(e) => setBackground(e.target.value)}
                    className="w-full bg-[#0A0A0B] text-slate-200 rounded-lg border border-white/5 px-3.5 py-2.5 text-sm focus:outline-none focus:border-blue-500 transition appearance-none cursor-pointer"
                  >
                    <option value="No-code">No-code (Simple visual workflows)</option>
                    <option value="Marketing">Marketing / Sales Outreach / Networking</option>
                    <option value="Writer/Designer">Creative (Writer, Designer, Video Edits)</option>
                    <option value="Developer">Developer (Coding, custom API script integrations)</option>
                    <option value="Generalist">Determined Generalist (Learning quickly)</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
                  </div>
                </div>
              </div>

              {/* Weekly Time */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">
                  2. Focus Time Available
                </label>
                <div className="relative">
                  <select
                    value={commitment}
                    onChange={(e) => setCommitment(e.target.value)}
                    className="w-full bg-[#0A0A0B] text-slate-200 rounded-lg border border-white/5 px-3.5 py-2.5 text-sm focus:outline-none focus:border-blue-500 transition appearance-none cursor-pointer"
                  >
                    <option value="Under 5 hrs/wk">Under 5 hours / week (Weekend project)</option>
                    <option value="10-20 hrs/wk">10 to 20 hours / week (Active side-hustle)</option>
                    <option value="Full-time potential">Full Time (Ready to construct an agency)</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
                  </div>
                </div>
              </div>

              {/* Capital */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">
                  3. Startup Budget
                </label>
                <div className="relative">
                  <select
                    value={capital}
                    onChange={(e) => setCapital(e.target.value)}
                    className="w-full bg-[#0A0A0B] text-slate-200 rounded-lg border border-white/5 px-3.5 py-2.5 text-sm focus:outline-none focus:border-blue-500 transition appearance-none cursor-pointer"
                  >
                    <option value="Zero">Zero Budget ($0 starting cost)</option>
                    <option value="Low ($100-500)">Low Budget ($100 to $500 for API credits)</option>
                    <option value="Medium ($500+)">Medium Budget ($500+ for SaaS configurations)</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 block sm:flex justify-between items-center bg-[#0A0A0B] p-4 rounded-xl border border-white/5">
              <span className="text-xs text-slate-400 font-mono block sm:inline mb-2 sm:mb-0">
                ⚡ Opportunity Index Synced: Realtime database.
              </span>
              <button
                type="button"
                onClick={handleStartMatching}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg text-sm transition-all duration-300 transform active:scale-95 shadow-lg shadow-blue-500/10 cursor-pointer"
              >
                Find My Niche Match
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </motion.div>
        )}

        {isCaclulating && (
          <motion.div
            key="matcher-loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-12"
          >
            <div className="relative w-16 h-16 mb-6">
              <div className="absolute inset-0 rounded-full border-t-2 border-blue-400 animate-spin" />
              <div className="absolute inset-2 rounded-full border-b-2 border-indigo-500 animate-spin" style={{ animationDirection: "reverse" }} />
              <div className="absolute inset-4 flex items-center justify-center text-blue-400">
                <Zap className="w-5 h-5 animate-pulse" />
              </div>
            </div>
            
            <div className="font-mono text-[11px] text-blue-400 uppercase tracking-widest text-center max-w-xs space-y-1">
              <p className="font-semibold text-slate-200 text-sm">PRODUCING AI OPPORTUNITY INDEX</p>
              <div className="h-1.5 w-40 bg-white/5 rounded-full overflow-hidden mx-auto my-2">
                <div 
                  className="h-full bg-blue-500 transition-all duration-700" 
                  style={{ width: `${(progressStep + 1) * 33.3}%` }} 
                />
              </div>
              <p className="text-slate-500 italic mt-1 font-normal animate-pulse">
                {progressStep === 0 && "Querying structural margins..."}
                {progressStep === 1 && "Verifying high-margin local targets..."}
                {progressStep === 2 && "Synthesizing step-by-step action roadmap..."}
              </p>
            </div>
          </motion.div>
        )}

        {matchedPlaybook && (
          <motion.div
            key="matcher-result"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            <div className="bg-[#0A0A0B] p-5 rounded-xl border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono text-blue-400 tracking-wider">RECOMMENDED BLUEPRINT:</span>
                <h4 className="text-xl md:text-2xl font-bold text-white mt-1 flex items-center gap-2">
                  {matchedPlaybook.title}
                  <span className="text-[10px] font-mono font-normal uppercase bg-[#18181A] text-blue-400 border border-white/5 px-2.5 py-1 rounded-full">
                    Best Match
                  </span>
                </h4>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <div className="px-3.5 py-1.5 bg-[#18181A]/80 rounded border border-white/5 text-center min-w-28">
                  <span className="block text-[10px] uppercase font-mono text-slate-500">Mo. Potential</span>
                  <span className="text-sm font-bold text-blue-400">{matchedPlaybook.potentialRevenue}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMatchedPlaybook(null)}
                  className="p-2.5 bg-[#18181A] hover:bg-neutral-800 text-slate-400 hover:text-white rounded border border-white/5 transition cursor-pointer"
                  title="Recalculate Niche"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="md:col-span-2 space-y-4">
                <div className="space-y-2">
                  <h5 className="text-[10px] font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-blue-400" />
                    Market Arbitrage Concept
                  </h5>
                  <p className="text-sm text-slate-300 leading-relaxed bg-[#0A0A0B]/60 p-4 rounded-lg border border-white/5">
                    {matchedPlaybook.opportunity}
                  </p>
                </div>

                <div className="space-y-2">
                  <h5 className="text-[10px] font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-blue-400" />
                    Actionable Playbook (Next Steps)
                  </h5>
                  <ol className="space-y-3 bg-[#0a0a0b]/60 p-4 rounded-xl border border-white/5 text-xs">
                    {matchedPlaybook.actionSteps.map((step, idx) => (
                      <li key={idx} className="flex gap-3 text-slate-300">
                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-950/40 border border-blue-500/20 text-blue-400 font-mono flex items-center justify-center font-bold text-[10px]">
                          {idx + 1}
                        </span>
                        <span className="pt-0.5 leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Sidebar stats */}
              <div className="space-y-4 bg-[#0A0A0B]/60 p-4.5 rounded-xl border border-white/5 flex flex-col justify-between">
                <div className="space-y-3.5">
                  <div className="flex justify-between items-center text-xs pb-2 border-b border-white/5">
                    <span className="text-slate-500 font-mono">Trend Wave</span>
                    <span className="text-slate-200 font-medium truncate max-w-40 text-right font-mono text-[11px]">{matchedPlaybook.trend}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs pb-2 border-b border-white/5">
                    <span className="text-slate-500 font-mono">Difficulty level</span>
                    <span className={`font-semibold ${matchedPlaybook.difficulty === 'Easy' ? 'text-blue-400' : 'text-indigo-400'}`}>{matchedPlaybook.difficulty}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs pb-2 border-b border-white/5">
                    <span className="text-slate-500 font-mono">Setup Capital</span>
                    <span className="text-slate-200 font-medium">{matchedPlaybook.capital}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs pb-2 border-b border-white/5">
                    <span className="text-slate-500 font-mono">Weekly Hours</span>
                    <span className="text-slate-200 font-medium">{matchedPlaybook.timeCommitment}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="block text-[10px] uppercase tracking-wider font-mono text-slate-500">Tech Stack Suggested</span>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {matchedPlaybook.techStack.map((tool, idx) => (
                        <span key={idx} className="text-[10px] bg-[#18181A] text-slate-300 px-2 py-0.5 rounded font-mono border border-white/5">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-t border-white/5 pt-4 space-y-3">
                  {!joinedSuccess ? (
                    <form onSubmit={handleClaimPlaybook} className="space-y-2">
                      <p className="text-[11px] text-slate-400 leading-normal">
                        Get the full CSV playbook, outreach templates, and contract sheets for <strong>{matchedPlaybook.title}</strong> directly to your inbox.
                      </p>
                      <div className="flex gap-2">
                        <input
                          type="email"
                          required
                          value={emailInput}
                          onChange={(e) => setEmailInput(e.target.value)}
                          placeholder="Enter your email"
                          className="flex-grow bg-[#121214] border border-white/5 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                        />
                        <button
                          type="submit"
                          className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-3 py-1.5 rounded text-xs transition-colors shrink-0 cursor-pointer"
                        >
                          Send Free Playbook
                        </button>
                      </div>
                    </form>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-blue-950/20 border border-blue-500/20 rounded-lg p-3 text-center"
                    >
                      <CheckCircle2 className="w-5 h-5 text-blue-400 mx-auto mb-1.5" />
                      <p className="text-xs font-semibold text-white font-sans">Full Playbook Dispatched!</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">We sent the templates and Make patterns. Check your inbox.</p>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
