import { motion } from "motion/react";
import { X, Layers, Paintbrush, FileText, CheckSquare, Sparkles, BookOpen, ExternalLink, HelpCircle } from "lucide-react";
import { useState } from "react";
import { TOOL_ITEMS, HEADLINE_VARIATIONS_LIST, CTA_VARIATIONS_LIST, TAGLINE_VARIATIONS_LIST } from "../data";

interface BlueprintDrawerProps {
  onClose: () => void;
}

export default function BlueprintDrawer({ onClose }: BlueprintDrawerProps) {
  const [activeTab, setActiveTab] = useState<"architecture" | "copywriting" | "roadmap">("architecture");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end font-sans">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-xs"
      />

      {/* Drawer Panel */}
      <motion.div 
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 180 }}
        className="relative w-full max-w-2xl h-full bg-[#0A0A0B] shadow-2xl border-l border-white/5 flex flex-col z-10 overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/5 bg-[#121214]/90 sticky top-0 z-20">
          <div>
            <div className="flex items-center gap-1.5 text-[10px] text-blue-400 font-mono font-bold tracking-widest uppercase mb-1">
              <BookOpen className="w-3.5 h-3.5" />
              SaaS Blueprint Workspace
            </div>
            <h1 className="text-lg font-bold text-white tracking-tight font-sans">
              Newsletter Pitch & Launch Blueprints
            </h1>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/5 text-slate-400 hover:text-white transition duration-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-white/5 bg-[#121214] px-4">
          <button
            onClick={() => setActiveTab("architecture")}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono border-b-2 transition duration-150 cursor-pointer ${
              activeTab === "architecture" 
                ? "border-blue-500 text-blue-400" 
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Stack & Style
          </button>
          <button
            onClick={() => setActiveTab("copywriting")}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono border-b-2 transition duration-150 cursor-pointer ${
              activeTab === "copywriting" 
                ? "border-blue-500 text-blue-400" 
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Copywriting Variations
          </button>
          <button
            onClick={() => setActiveTab("roadmap")}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono border-b-2 transition duration-150 cursor-pointer ${
              activeTab === "roadmap" 
                ? "border-blue-500 text-blue-400" 
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5" />
            Launch Roadmap
          </button>
        </div>

        {/* Scrollable contents */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-gray-800">
          
          {/* TAB 1: ARCHITECTURE */}
          {activeTab === "architecture" && (
            <div className="space-y-6">
              {/* Introduction */}
              <div className="bg-[#121214] p-4 rounded-xl border border-white/5 shadow-md">
                <p className="text-xs text-slate-400 leading-relaxed font-sans mt-0.5">
                  Below is the complete architectural stack selected specifically for beginners to build and launch "The Weekly AI Business Opportunity Report" newsletter with maximum speed, zero redundant coding, and 100% security.
                </p>
              </div>

              {/* Recommended Tool Stack */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-blue-400" />
                  Starter Tech Stack Configuration
                </h3>
                <div className="space-y-3.5">
                  {TOOL_ITEMS.map((tool, idx) => (
                    <div key={idx} className="bg-[#121214] rounded-lg border border-white/5 p-4 shadow-sm">
                      <div className="flex items-center justify-between mb-1.5 flex-wrap gap-2">
                        <span className="text-sm font-semibold text-slate-100 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                          {tool.name}
                        </span>
                        <span className="text-[10px] font-mono font-semibold text-blue-400 bg-blue-950/20 border border-blue-500/10 px-2 py-0.5 rounded">
                          {tool.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed font-sans mt-1">
                        {tool.whyBest}
                      </p>
                      <div className="text-[11px] font-mono text-slate-500 mt-2 bg-[#0A0A0B] p-2 rounded flex items-center justify-between border border-white/5">
                        <span>Setup Budget:</span>
                        <span className="text-blue-400 font-semibold">{tool.setupCost}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Design Recommendations */}
              <div className="space-y-3 pt-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Paintbrush className="w-3.5 h-3.5 text-blue-400" />
                  Styling & Brand Identity Tokens
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Colors */}
                  <div className="bg-[#121214] p-4 border border-white/5 rounded-lg space-y-3 shadow-sm">
                    <h4 className="text-xs font-bold text-slate-200 font-mono">1. Sophisticated Palette</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded bg-[#0A0A0B] border border-white/10" />
                        <span className="text-xs text-slate-400">Pure Charcoal: <code className="text-slate-300 font-mono">#0A0A0B</code></span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded bg-[#121214] border border-white/10" />
                        <span className="text-xs text-slate-400">Card Charcoal: <code className="text-slate-300 font-mono">#121214</code></span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded bg-[#2563EB] border border-white/10" />
                        <span className="text-xs text-slate-400">Classic Blue Accent: <code className="text-slate-300 font-mono">#2563EB</code></span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded bg-[#4F46E5] border border-white/10" />
                        <span className="text-xs text-slate-400">Electric Purple: <code className="text-slate-300 font-mono">#4F46E5</code></span>
                      </div>
                    </div>
                  </div>

                  {/* Typography */}
                  <div className="bg-[#121214] p-4 border border-white/5 rounded-lg space-y-3 shadow-sm">
                    <h4 className="text-xs font-bold text-slate-200 font-mono">2. Typography Pairings</h4>
                    <ul className="space-y-2 text-xs text-slate-400">
                      <li>
                        <strong className="block text-slate-200 font-sans font-semibold">Primary Headers (SaaS Vibe)</strong>
                        <span>"Plus Jakarta Sans" for crisp, clean, premium geometric weights.</span>
                      </li>
                      <li>
                        <strong className="block text-slate-200 font-sans font-semibold">Details & Metadata (Analytics)</strong>
                        <span>"JetBrains Mono" for dynamic ticker items, tickers, and counters.</span>
                      </li>
                      <li>
                        <strong className="block text-slate-200 font-sans font-semibold">Body text (High Readability)</strong>
                        <span>"Inter" with neutral text color <code className="text-[11px] font-mono text-blue-400">text-slate-300</code>.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: COPYWRITING */}
          {activeTab === "copywriting" && (
            <div className="space-y-6 font-sans">
              <div className="bg-[#121214] p-4 rounded-xl border border-white/5 text-xs text-slate-400 leading-relaxed shadow-sm">
                The core psychology here is to emphasize **arbitrage revenue creation** over AI news. Every single visitor asks: <em>"How does this help me find opportunities and make money?"</em> Use direct, confident copywriting while remaining highly professional.
              </div>

              {/* Headline Variations */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  Hero Headline A/B Tests
                </h3>
                <div className="space-y-2">
                  {HEADLINE_VARIATIONS_LIST.map((h, i) => (
                    <div key={i} className="bg-[#121214] px-4 py-3 rounded-lg border border-white/5 flex gap-3 text-xs shadow-sm">
                      <span className="font-mono text-blue-400 font-semibold px-1.5 py-0.5 rounded bg-blue-950/25 h-fit border border-blue-500/10">
                        {`#${i+1}`}
                      </span>
                      <span className="font-medium text-slate-200 leading-relaxed mt-0.5">{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Button variations */}
              <div className="space-y-2.5 pt-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  CTA Button copy Variations
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {CTA_VARIATIONS_LIST.map((c, i) => (
                    <div key={i} className="bg-[#121214] px-3 py-3 rounded-lg border border-white/5 text-center font-semibold text-xs text-slate-300 shadow-sm font-sans hover:text-white transition">
                      {c}
                    </div>
                  ))}
                </div>
              </div>

              {/* Subheading tag lines */}
              <div className="space-y-2.5 pt-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
                  Supporting Taglines & Hooks
                </h3>
                <div className="space-y-2">
                  {TAGLINE_VARIATIONS_LIST.map((t, i) => (
                    <div key={i} className="bg-[#121214] p-4 rounded-lg border border-white/5 text-xs italic text-slate-300 leading-relaxed shadow-sm font-sans">
                      "{t}"
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ROADMAP */}
          {activeTab === "roadmap" && (
            <div className="space-y-5">
              <div className="bg-[#121214] p-4 rounded-xl border border-white/5 text-xs text-slate-400 leading-relaxed shadow-sm">
                Launch this newsletter in exactly **48 hours** by following this execution blueprint. Do not over-engineer a complex backend yet. Validate demand on day one, and automate on day two.
              </div>

              <div className="relative border-l border-white/5 ml-3.5 space-y-6 pt-2">
                
                {/* Step 1 */}
                <div className="relative pl-6">
                  <div className="absolute -left-2.5 top-0.5 w-5 h-5 rounded-full bg-blue-600 border-4 border-[#0A0A0B] z-10 font-bold font-mono text-[9px] text-white flex items-center justify-center">
                    1
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-mono text-blue-400 uppercase tracking-wide">
                      Day 1 Morning: Configure Beehiiv Newsletter Setup
                    </h4>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Create a free account on **Beehiiv**. Input your newsletter title, description, and custom branding logo. In Beehiiv's settings, configure the subscription confirmation screen to forward/redirect to your live landing page URL to manage the referral tracker dynamically.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative pl-6">
                  <div className="absolute -left-2.5 top-0.5 w-5 h-5 rounded-full bg-blue-600 border-4 border-[#0A0A0B] z-10 font-bold font-mono text-[9px] text-white flex items-center justify-center">
                    2
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-mono text-blue-400 uppercase tracking-wide">
                      Day 1 Afternoon: Deploy Custom Landing Page
                    </h4>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Publish your custom landing page (similar to this exact portal) onto Vercel. Point your custom domain (e.g. <code className="text-slate-400 font-mono">aibusinessintelligence.com</code>) to Vercel's global CDN settings. Use Beehiiv forms embedded directly inside your custom layout via API hooks to funnel all entries.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="relative pl-6">
                  <div className="absolute -left-2.5 top-0.5 w-5 h-5 rounded-full bg-blue-600 border-4 border-[#0A0A0B] z-10 font-bold font-mono text-[9px] text-white flex items-center justify-center">
                    3
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-mono text-blue-400 uppercase tracking-wide">
                      Day 1 Night: Draft Report #1 (Your Core MVP)
                    </h4>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Focus on value. Choose 1 highly actionable AI Trend (for example, *AI Local Audit Agency*). Draft the blueprint detailing: Trend signals, Arbitrage logic, technical setup scripts, and pricing retainers. Send this test draft to a few trusted friends to audit clarity.
                    </p>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="relative pl-6">
                  <div className="absolute -left-2.5 top-0.5 w-5 h-5 rounded-full bg-blue-600 border-4 border-[#0A0A0B] z-10 font-bold font-mono text-[9px] text-white flex items-center justify-center">
                    4
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-mono text-blue-400 uppercase tracking-wide">
                      Day 2 Morning: Setup Social & Launch Distribution
                    </h4>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Post your first thread on X/Twitter or LinkedIn detailing the opportunity overview. End the thread with: *"I outline the exact Make workflow schema and cold outreach emails in our newsletter landing page. Get the full detailed report free."* Place your landing page link at the bottom.
                    </p>
                  </div>
                </div>

                {/* Step 5 */}
                <div className="relative pl-6">
                  <div className="absolute -left-2.5 top-0.5 w-5 h-5 rounded-full bg-blue-600 border-4 border-[#0A0A0B] z-10 font-bold font-mono text-[9px] text-white flex items-center justify-center">
                    5
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-mono text-blue-400 uppercase tracking-wide">
                      Day 2 Evening: Leverage Referral loops
                    </h4>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Utilize the **Beehiiv Referral Hub** or integrated referral codes. When a subscriber signs up, reward them with "The Ultimate AI Cold Pitch Kit" (PDF) once they refer 3 friends. This drives organic compounding loops, slashing your customer acquisition budget to zero.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-6 bg-[#121214] border-t border-white/5 flex items-center justify-between">
          <p className="text-[10px] text-slate-500 font-mono">
            Drafted with precision for Katoch5677
          </p>
          <button 
            type="button"
            onClick={onClose}
            className="text-xs font-bold font-sans text-blue-400 hover:text-blue-300 flex items-center gap-1.5 transition cursor-pointer"
          >
            Close Blueprint Panel
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

      </motion.div>
    </div>
  );
}
