import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mail, ArrowRight, Share2, Award, Sparkles, BookOpen, Users, 
  ArrowUpRight, Lock, Unlock, Copy, ExternalLink, Handshake, Zap, CheckCircle2, CheckSquare, ChevronRight, MessageSquare
} from "lucide-react";

import Ticker from "./components/Ticker";
import OpportunityMatcher from "./components/OpportunityMatcher";
import ArticleReader from "./components/ArticleReader";
import BlueprintDrawer from "./components/BlueprintDrawer";

import { OPPORTUNITIES, SAMPLE_ARTICLES, TESTIMONIALS, COPY_VARIATIONS } from "./data";
import { Article } from "./types";

export default function App() {
  const [email, setEmail] = useState<string>("");
  const [isSubscribed, setIsSubscribed] = useState<boolean>(false);
  const [subscriberCount, setSubscriberCount] = useState<number>(12482);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  
  // Article states
  const [articleCategory, setArticleCategory] = useState<string>("All");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  // Drawer state
  const [showBlueprint, setShowBlueprint] = useState<boolean>(false);

  // Email submission handle
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setIsSubscribed(true);
    // Increment active subscribers by 1 for realistic feedback!
    setSubscriberCount(prev => prev + 1);
    localStorage.setItem("newsletter_subscribed", "true");
    localStorage.setItem("subscriber_email", email);
  };

  // Immediate subscription unlock from reader
  const handleArticleUnlock = (unlockedEmail: string) => {
    setEmail(unlockedEmail);
    setIsSubscribed(true);
    setSubscriberCount(prev => prev + 1);
    localStorage.setItem("newsletter_subscribed", "true");
    localStorage.setItem("subscriber_email", unlockedEmail);
  };

  // Check state on mount
  useEffect(() => {
    const subscribed = localStorage.getItem("newsletter_subscribed");
    const storedEmail = localStorage.getItem("subscriber_email");
    if (subscribed === "true" && storedEmail) {
      setIsSubscribed(true);
      setEmail(storedEmail);
    }
  }, []);

  const handleCopyCode = () => {
    setCopiedCode(true);
    navigator.clipboard.writeText("WEEKLY-REF-3482");
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopyLink = () => {
    setCopiedLink(true);
    navigator.clipboard.writeText(`https://theweeklyreport.ai/ref?code=WEEKLY-REF-3482`);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Filter articles
  const filteredArticles = articleCategory === "All"
    ? SAMPLE_ARTICLES
    : SAMPLE_ARTICLES.filter(a => a.category === articleCategory);

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-slate-100 flex flex-col selection:bg-blue-500/30 selection:text-blue-200 overflow-x-hidden relative font-sans">
      
      {/* Top Banner Special */}
      <div className="w-full bg-[#121214] border-b border-white/5 px-4 py-1.5 text-center text-[10px] uppercase tracking-wider text-blue-400 font-mono flex items-center justify-center gap-1.5 z-30 relative sm:py-2">
        <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse shrink-0" />
        <span>LAUNCH BONUS: Subscribe today and instantly claim the <strong>Cold outreach Pitch Template Script Archive</strong>.</span>
      </div>

      {/* Infinite scrolling Ticker row */}
      <Ticker />

      {/* Primary Header */}
      <header className="w-full sticky top-0 z-40 bg-[#0A0A0B]/95 border-b border-white/5 backdrop-blur-md px-4 sm:px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          {/* Logo */}
          <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/10 shrink-0">
            <Zap className="w-4 h-4 text-white font-black fill-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-extrabold text-white tracking-tight leading-none">Weekly AI</span>
            <span className="text-[10px] font-mono text-blue-400 font-semibold uppercase tracking-widest leading-none mt-1 hidden sm:block">Business Report</span>
          </div>
        </div>

        {/* Header Navigation Options */}
        <div className="flex items-center gap-3 sm:gap-4 font-sans">
          <a 
            href="#opportunity-matcher" 
            className="text-xs text-slate-400 hover:text-blue-400 transition font-mono border border-white/5 hover:border-blue-500/20 px-2.5 py-1.5 rounded bg-white/5 cursor-pointer hidden md:flex items-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5 text-blue-400" />
            Niche Matcher Tool
          </a>
          <button
            type="button"
            onClick={() => setShowBlueprint(true)}
            className="text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 px-3.5 py-1.5 rounded flex items-center gap-1.5 transition-all shadow-md shadow-blue-500/10 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-white shrink-0" />
            <span>📖 Creator Blueprint & Copy</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-24 z-20 relative">
        
        {/* Decorative Grid overlays */}
        <div className="absolute top-0 inset-x-0 h-[600px] bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.02)_0%,transparent_70%)] pointer-events-none -z-10" />
        <div className="absolute top-10 left-10 w-44 h-44 bg-blue-500/3 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-20 right-10 w-44 h-44 bg-indigo-500/3 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* HERO AREA (Section 1) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 bg-blue-950/20 text-blue-400 font-mono text-[10px] uppercase font-semibold tracking-wider px-3 py-1 rounded-full border border-blue-500/10">
              <Users className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
              JOIN OVER {subscriberCount} SOLOPRENEURS FINDING EARLIEST ARBITRAGE
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight font-sans">
              Discover AI Business Opportunities <br />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-indigo-500 bg-clip-text text-transparent">
                Before Everyone Else.
              </span>
            </h1>
            
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl font-sans">
              Stop digesting generic AI announcements. Every Friday morning, we send you <strong>one emerging AI trend</strong>, <strong>one specific arbitrage business opportunity</strong>, and the <strong>exact actionable playbook</strong> you can launch immediately. Zero fluff, 100% execution rules.
            </p>

            {/* Outcome highlights */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="bg-[#121214] rounded px-3 py-3 border border-white/5 flex flex-col shadow-sm">
                <span className="text-blue-400 font-bold text-lg sm:text-xl font-mono">1</span>
                <span className="text-[10px] sm:text-xs text-slate-500 font-sans tracking-wide uppercase font-semibold mt-1">Surging AI Trend</span>
              </div>
              <div className="bg-[#121214] rounded px-3 py-3 border border-white/5 flex flex-col shadow-sm">
                <span className="text-blue-400 font-bold text-lg sm:text-xl font-mono">1</span>
                <span className="text-[10px] sm:text-xs text-slate-500 font-sans tracking-wide uppercase font-semibold mt-1">Micro Opportunity</span>
              </div>
              <div className="bg-[#121214] rounded px-3 py-3 border border-white/5 flex flex-col shadow-sm">
                <span className="text-blue-400 font-bold text-lg sm:text-xl font-mono">1</span>
                <span className="text-[10px] sm:text-xs text-slate-500 font-sans tracking-wide uppercase font-semibold mt-1">Ready Playbook</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 rounded-2xl blur-xl filter opacity-60" />
            
            <div className="relative bg-[#121214] rounded-2xl border border-white/5 p-6 md:p-8 shadow-2xl">
              <AnimatePresence mode="wait">
                {!isSubscribed ? (
                  <motion.div 
                    key="unsubscribed-form"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="space-y-4"
                  >
                    <div className="space-y-1.5 pb-2 border-b border-white/5">
                      <span className="text-[10px] font-mono font-semibold uppercase text-blue-400 tracking-wider block">
                        Get Friday's Exclusive Report
                      </span>
                      <p className="text-xs text-slate-400 leading-normal">
                        Join 12k+ developers, creators, and side-hustlers who receive the playbooks directly.
                      </p>
                    </div>

                    <form onSubmit={handleSubscribe} className="space-y-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest pl-0.5">
                          Professional Email Address
                        </label>
                        <div className="relative">
                          <input
                            required
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="your-name@gmail.com"
                            className="w-full bg-[#0A0A0B] text-white rounded border border-white/5 text-xs px-4 py-3 pl-10 focus:outline-none focus:border-blue-500 transition duration-150"
                          />
                          <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded text-xs transition duration-150 transform active:scale-[0.98] cursor-pointer"
                      >
                        Claim My Friday Opportunity Report ➡️
                      </button>
                    </form>

                    <p className="text-[10px] text-slate-500 leading-normal text-center">
                      No spam. Unsubscribe anytime. High signal delivered secure each Friday.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="subscribed-panel"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="space-y-5"
                  >
                    <div className="text-center pb-4 border-b border-white/5">
                      <div className="w-12 h-12 rounded-full bg-blue-950/30 border border-blue-500/20 flex items-center justify-center mx-auto mb-2 animate-bounce">
                        <CheckCircle2 className="w-6 h-6 text-blue-400" />
                      </div>
                      <h3 className="text-md font-bold text-white font-sans">Success! You are Fully Unlocked</h3>
                      <p className="text-[11px] text-blue-400 font-sans mt-0.5">
                        Subscribed as: {email}
                      </p>
                    </div>

                    {/* Viral loop mockup */}
                    <div className="space-y-3 bg-[#0A0A0B] rounded-xl border border-white/5 p-4">
                      <div>
                        <span className="text-[10px] font-mono font-semibold text-blue-400 uppercase tracking-wider block">
                          Claim Launch Rewards (Referral Loop)
                        </span>
                        <p className="text-[11px] text-slate-400 leading-normal mt-1">
                          Share with 3 partners and instantly unlock our private PDF template bundle: <strong>The AI Agency Pitch & Outreaching Script Pack</strong> (Actual sales emails we use to close agencies).
                        </p>
                      </div>

                      {/* Reward tracker progress */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] font-mono text-slate-400 font-bold">
                          <span>MILITARY STRETCH PROGRESS:</span>
                          <span className="text-blue-400">0 / 3 Refers</span>
                        </div>
                        <div className="h-1.5 w-full bg-black rounded-full overflow-hidden border border-white/5">
                          <div className="h-full bg-blue-600 w-0" />
                        </div>
                      </div>

                      {/* Share link and copy code */}
                      <div className="space-y-2 pt-1.5">
                        <span className="block text-[9px] uppercase font-mono text-slate-500">Your Share Reference Link</span>
                        <div className="flex gap-2">
                          <input
                            readOnly
                            type="text"
                            value="https://theweeklyreport.ai/ref?code=WEEKLY-REF-3482"
                            className="bg-black border border-white/5 text-[10px] font-mono px-3 py-1.5 rounded text-slate-300 w-full focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={handleCopyLink}
                            className="px-2.5 py-1.5 bg-[#121214] hover:bg-[#121214]/80 border border-white/5 text-slate-400 hover:text-white rounded text-xs transition h-fit shrink-0 cursor-pointer"
                          >
                            {copiedLink ? <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>
                    </div>

                    <a
                      href="#featured-articles"
                      className="inline-flex w-full items-center justify-center gap-1.5 text-xs text-center text-blue-400 hover:text-blue-300 font-mono"
                    >
                      Browse Past Issue Previews Below
                      <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* TRUST / SOCIAL PROOF (Section 2) */}
        <section className="bg-[#121214] border border-white/5 rounded-xl p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-5">
            <div>
              <span className="text-xs font-mono text-blue-400 tracking-wider">OUTCOME INTELLIGENCE:</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-1 font-sans">
                Hear From Active Solopreneurs Taking Action
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-mono text-gray-400">Average weekly open rate: <strong>54.2%</strong></span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-[#0A0A0B]/80 rounded-xl border border-white/5 p-5 flex flex-col justify-between shadow-sm">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover border border-blue-500/20"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white">{t.name}</h4>
                      <p className="text-[11px] text-slate-500 font-mono">{t.role}</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed italic">
                    "{t.quote}"
                  </p>
                </div>

                <div className="border-t border-white/5 mt-4 pt-4 space-y-2">
                  <span className="block text-[9px] uppercase tracking-wider font-mono text-slate-500">Documented Outcomes</span>
                  <div className="flex flex-wrap gap-1">
                    {t.outcomes.map((itm, idx) => (
                      <span key={idx} className="text-[10px] bg-blue-950/20 text-blue-400 border border-blue-500/10 px-2 py-0.5 rounded font-mono">
                        ✓ {itm}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS (Section 3) */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono text-blue-400 tracking-widest uppercase">The Weekly Content Engine</span>
            <h2 className="text-2xl sm:text-3.5xl font-extrabold text-white tracking-tight font-sans">
              One Concept. Three Levels Of Leverage.
            </h2>
            <p className="text-slate-400 text-sm">
              We cut through the noise of AI research papers. Every Friday report delivers three pure execution assets:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-[#121214] p-6 border border-white/5 rounded-2xl relative overflow-hidden group hover:border-blue-500/20 transition duration-300 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-blue-950/20 border border-blue-500/20 flex items-center justify-center mb-4 text-blue-400 font-mono font-bold text-sm">
                01
              </div>
              <h3 className="text-md font-bold text-white mb-2 font-sans">1. Micro AI Trend Signals</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                We identify specific, fast-moving technical waves (such as lip-sync API shifts or localized sentiment models) before they are reported in mainstream blogs or subreddits.
              </p>
              <div className="h-1 w-full bg-blue-500/10 absolute bottom-0 left-0 group-hover:bg-blue-500/30 transition duration-300" />
            </div>

            {/* Step 2 */}
            <div className="bg-[#121214] p-6 border border-white/5 rounded-2xl relative overflow-hidden group hover:border-blue-500/20 transition duration-300 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-blue-950/20 border border-blue-500/20 flex items-center justify-center mb-4 text-blue-400 font-mono font-bold text-sm">
                02
              </div>
              <h3 className="text-md font-bold text-white mb-2 font-sans">2. Uncontested Arbitrage Niches</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                We translate complex technology features into actionable B2B operations for local business, realtors, or agencies. We map the budget, required capital, and pricing retainers.
              </p>
              <div className="h-1 w-full bg-blue-500/10 absolute bottom-0 left-0 group-hover:bg-blue-500/30 transition duration-300" />
            </div>

            {/* Step 3 */}
            <div className="bg-[#121214] p-6 border border-white/5 rounded-2xl relative overflow-hidden group hover:border-blue-500/20 transition duration-300 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-blue-950/20 border border-blue-500/20 flex items-center justify-center mb-4 text-blue-400 font-mono font-bold text-sm">
                03
              </div>
              <h3 className="text-md font-bold text-white mb-2 font-sans">3. Exact Step-by-Step Playbooks</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                No theories. We handover exact workflow schemas (Make.com/Zapier screenshots), copy-paste cold email outreach scripts, and precise API endpoint URLs to build it fast.
              </p>
              <div className="h-1 w-full bg-blue-500/10 absolute bottom-0 left-0 group-hover:bg-blue-500/30 transition duration-300" />
            </div>
          </div>
        </section>

        {/* INTERACTIVE OPPORTUNITY MATCHER (Section 4) */}
        <section className="relative">
          <OpportunityMatcher />
        </section>

        {/* FEATURED ARTICLES SUB-SECTION (Section 5) */}
        <section id="featured-articles" className="space-y-8 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/5 pb-5">
            <div>
              <span className="text-xs font-mono text-blue-400 tracking-wider">REPORT PREVIEWS:</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans">
                Anatomy Of Past Live Reports
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                Click any preview article below to explore the detailed layout of our Weekly Reports.
              </p>
            </div>

            {/* Categories filter tabs */}
            <div className="flex flex-wrap gap-1.5 shrink-0 bg-black/60 p-1 rounded border border-white/5">
              {["All", "Local Biz", "SaaS Broker", "E-commerce"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setArticleCategory(cat)}
                  className={`text-xs px-2.5 py-1.5 rounded transition cursor-pointer font-medium ${
                    articleCategory === cat 
                      ? "bg-blue-600 text-white font-semibold" 
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredArticles.map((art) => (
              <div 
                key={art.id} 
                className="bg-[#121214] rounded-xl border border-white/5 p-5 flex flex-col justify-between hover:border-blue-500/20 hover:shadow-lg hover:shadow-blue-500/5 transition duration-300 relative group"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-blue-400 bg-blue-950/20 px-2 py-0.5 rounded border border-blue-500/10 uppercase">
                      {art.category}
                    </span>
                    <span className="text-slate-500">{art.readingTime}</span>
                  </div>

                  <h3 className="text-sm sm:text-md font-bold text-white group-hover:text-blue-400 transition leading-snug font-sans">
                    {art.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {art.excerpt}
                  </p>
                </div>

                <div className="border-t border-white/5 mt-5 pt-4 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-mono">{art.publishedDate}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(art)}
                    className="text-blue-400 font-mono font-semibold flex items-center gap-1 hover:text-blue-300 transition shrink-0 cursor-pointer"
                  >
                    Read Preview
                    <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* WHY THIS CONVERTING OPTION IS DIFFERENT (Section 6) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#121214] rounded-2xl border border-white/5 p-6 md:p-8 relative">
          
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs font-mono text-blue-400 tracking-wider">CREATING SIGNAL</span>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight font-sans">
              We focus purely on executable cashflows.
            </h2>
            <p className="text-xs text-slate-400 leading-normal">
              Most AI newsletters are written for venture capitalists or engineering researchers. We write exclusively for solopreneurs seeking early market edges.
            </p>
          </div>

          {/* Comparison table */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* News block */}
            <div className="bg-black/40 p-5 rounded-xl border border-rose-950/20 space-y-3">
              <span className="text-[10px] font-mono text-rose-450 font-bold bg-rose-950/10 px-2.5 py-1 rounded-full border border-rose-900/10">
                GENERIC NEWSLETTERS
              </span>
              <ul className="space-y-2 text-xs text-slate-400 font-sans">
                <li className="flex gap-2 items-center">
                  <span className="text-rose-500">✕</span> VC funding announcements or market valuations
                </li>
                <li className="flex gap-2 items-center">
                  <span className="text-rose-500">✕</span> Vague descriptions with Zero execution details
                </li>
                <li className="flex gap-2 items-center">
                  <span className="text-rose-500">✕</span> Outdated information already on mainstream X
                </li>
                <li className="flex gap-2 items-center">
                  <span className="text-rose-500">✕</span> Prompt theoretical templates that don't deploy
                </li>
              </ul>
            </div>

            {/* Our block */}
            <div className="bg-blue-950/10 p-5 rounded-xl border border-blue-500/10 space-y-3">
              <span className="text-[10px] font-mono text-blue-450 font-bold bg-blue-950/20 px-2.5 py-1 rounded-full border border-blue-500/20">
                OUR FRIDAY REPORT
              </span>
              <ul className="space-y-2 text-xs text-slate-200 font-sans">
                <li className="flex gap-2 items-center">
                  <span className="text-blue-400 font-semibold">✓</span> Cashflow niches with clear client profiles
                </li>
                <li className="flex gap-2 items-center">
                  <span className="text-blue-400 font-semibold">✓</span> Complete API stacks and Make.com workflows
                </li>
                <li className="flex gap-2 items-center">
                  <span className="text-blue-400 font-semibold">✓</span> Verified cold email with 30%+ response copy
                </li>
                <li className="flex gap-2 items-center">
                  <span className="text-blue-400 font-semibold">✓</span> Uncontested early micro-margins
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* BOTTOM FINAL CALL TO ACTION (Section 7) */}
        <section className="text-center max-w-3xl mx-auto space-y-6 pt-12 relative">
          <div className="absolute top-0 inset-x-0 h-44 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.05)_0%,transparent_70%)] pointer-events-none -z-10 animate-pulse" />
          
          <span className="text-xs bg-blue-950/20 text-blue-400 font-mono px-3 py-1 rounded border border-blue-500/10 uppercase">
            Start Your Sandbox Launch
          </span>
          <h2 className="text-3xl sm:text-4.5xl font-extrabold text-white tracking-tight font-sans">
            Stop spectator mode. Start selling.
          </h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed font-sans">
            Niche opportunities disappear as soon as they reach social media saturation. Secure Friday's report and capture your market edge early.
          </p>

          <div className="max-w-md mx-auto">
            {!isSubscribed ? (
              <form onSubmit={handleSubscribe} className="block sm:flex gap-2 mt-4 space-y-2 sm:space-y-0">
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@yourdomain.com"
                  className="bg-[#0A0A0B] border border-white/5 rounded px-4 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 flex-grow w-full"
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-5 py-3 rounded text-xs w-full sm:w-auto shrink-0 transition cursor-pointer"
                >
                  Join 12,482+ Now
                </button>
              </form>
            ) : (
              <div className="p-4 bg-blue-950/25 border border-blue-500/20 rounded inline-flex items-center gap-2">
                <CheckCircle2 className="text-blue-400 w-5 h-5 shrink-0" />
                <span className="text-xs font-semibold text-white">Signed up! See you Friday.</span>
              </div>
            )}
            <p className="text-[10px] text-slate-500 mt-2.5">
              Instant PDF blueprint bundle shared automatically on confirmation.
            </p>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="w-full bg-[#0A0A0B] border-t border-white/5 mt-24 py-12 px-4 sm:px-6 relative z-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 items-center text-center sm:text-left">
          <div className="space-y-1.5">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <div className="w-6 h-6 rounded bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <Zap className="w-3 h-3 text-white fill-white" />
              </div>
              <span className="text-sm font-extrabold text-white tracking-tight">The Weekly AI Opportunity Report</span>
            </div>
            <p className="text-[10px] text-slate-500 max-w-xs mx-auto sm:mx-0 leading-normal">
              Actionable weekly B2B opportunities, tech blueprints, and proven outreaching kits delivered Friday morning.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs text-slate-400">
            <a href="#opportunity-matcher" className="hover:text-blue-400 transition">Matcher Tool</a>
            <a href="#featured-articles" className="hover:text-blue-400 transition">Sample Reports</a>
            <button onClick={() => setShowBlueprint(true)} className="hover:text-blue-400 transition cursor-pointer">Blueprint Workspace</button>
          </div>

          <div className="sm:text-right space-y-1">
            <p className="text-[10px] text-slate-500 font-mono">
              Designed for Solo Agency Builders & Creators.
            </p>
            <p className="text-[10px] text-slate-600">
              © 2026 Opportunity Media Group. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Slide-over Drawer for Sample Articles */}
      <AnimatePresence>
        {selectedArticle && (
          <ArticleReader
            article={selectedArticle}
            onClose={() => setSelectedArticle(null)}
            onSubscribe={handleArticleUnlock}
            isSubscribed={isSubscribed}
          />
        )}
      </AnimatePresence>

      {/* Modal Drawer for creator SaaS Business Blueprint & copy-paste details */}
      <AnimatePresence>
        {showBlueprint && (
          <BlueprintDrawer onClose={() => setShowBlueprint(false)} />
        )}
      </AnimatePresence>

    </div>
  );
}
