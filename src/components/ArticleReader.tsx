import React, { useState } from "react";
import { motion } from "motion/react";
import { Article } from "../types";
import { X, Calendar, Clock, Sparkles, AlertCircle, ArrowRight, CheckCircle, Mail, DollarSign } from "lucide-react";

interface ArticleReaderProps {
  article: Article;
  onClose: () => void;
  onSubscribe: (email: string) => void;
  isSubscribed: boolean;
}

export default function ArticleReader({ article, onClose, onSubscribe, isSubscribed }: ArticleReaderProps) {
  const [emailValue, setEmailValue] = useState<string>("");
  const [success, setSuccess] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailValue || !emailValue.includes("@")) return;
    onSubscribe(emailValue);
    setSuccess(true);
  };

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
        {/* Header toolbar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#121214]/90 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-blue-950/20 text-blue-400 font-mono px-2.5 py-1 rounded border border-blue-500/10 uppercase font-medium tracking-wider">
              {article.category}
            </span>
            <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {article.readingTime}
            </span>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/5 text-slate-400 hover:text-white transition duration-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content body */}
        <div className="flex-grow overflow-y-auto px-6 py-8 space-y-6 scrollbar-thin scrollbar-thumb-gray-800">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-mono flex items-center gap-1.5 mb-1 bg-white/5 w-fit px-2 py-0.5 rounded">
              <Calendar className="w-3.5 h-3.5 text-blue-400" />
              Published: {article.publishedDate}
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight mt-2 font-sans">
              {article.title}
            </h1>
            <p className="text-slate-400 italic text-sm mt-3 leading-relaxed border-l-2 border-blue-500 pl-3">
              "{article.excerpt}"
            </p>
          </div>

          {/* Quick analysis summary box */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#121214] p-4 rounded-xl border border-white/5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1 text-[10px] text-blue-400 font-mono font-semibold tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                SURGING WEAK SIGNAL
              </div>
              <p className="text-xs font-bold text-slate-200 mt-1">{article.trendDetails.name}</p>
              <p className="text-[11px] text-slate-400 leading-tight">{article.trendDetails.description}</p>
            </div>
            <div className="space-y-1 sm:border-l sm:border-white/5 sm:pl-4">
              <div className="inline-flex items-center gap-1 text-[10px] text-indigo-400 font-mono font-semibold tracking-wider">
                <DollarSign className="w-3.5 h-3.5" />
                ARBITRAGE ANGLE
              </div>
              <p className="text-xs font-bold text-slate-200 mt-1">{article.opportunityDetails.niche}</p>
              <p className="text-[11px] text-slate-400 leading-tight">{article.opportunityDetails.angle}</p>
            </div>
          </div>

          {/* Core Content */}
          <article className="prose prose-invert max-w-none text-slate-200 text-sm leading-relaxed space-y-4 font-sans">
            {article.content.split("\n\n").map((para, i) => {
              const text = para.trim();
              if (text.startsWith("###")) {
                return (
                  <h3 key={i} className="text-lg font-bold text-white mt-6 mb-2 border-b border-white/5 pb-1.5 font-sans">
                    {text.replace("###", "").trim()}
                  </h3>
                );
              }
              if (text.startsWith("####")) {
                return (
                  <h4 key={i} className="text-sm font-semibold text-blue-400 mt-4 mb-1 font-mono">
                    {text.replace("####", "").trim()}
                  </h4>
                );
              }
              if (text.startsWith("-") || text.startsWith("*")) {
                return (
                  <ul key={i} className="list-disc pl-5 space-y-1.5 my-2">
                    {text.split("\n").map((li, j) => (
                      <li key={j} className="text-slate-300">
                        {li.replace(/^[-*]\s+/, "").trim()}
                      </li>
                    ))}
                  </ul>
                );
              }
              if (text.startsWith("```")) {
                const codeText = text.replace(/```[a-z]*/g, "").replace(/```/g, "").trim();
                return (
                  <pre key={i} className="bg-black p-3.5 rounded-lg border border-white/5 overflow-x-auto font-mono text-[11px] text-slate-300 my-4 leading-normal">
                    <code>{codeText}</code>
                  </pre>
                );
              }
              return (
                <p key={i} className="leading-relaxed text-slate-300">
                  {text}
                </p>
              );
            })}
          </article>

          {/* Locked overlay logic to encourage conversions */}
          {!isSubscribed && (
            <div className="relative pt-6 mt-8 border-t border-white/5">
              <div className="absolute inset-x-0 -top-24 bottom-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/95 to-transparent pointer-events-none z-10" />
              
              <div className="relative z-20 bg-[#121214] p-6 rounded-xl border border-white/5 text-center max-w-md mx-auto shadow-xl">
                <AlertCircle className="w-8 h-8 text-blue-400 mx-auto mb-3 animate-bounce" />
                <h4 className="text-md font-bold text-white font-sans">Unlock Friday Playbook Toolkits</h4>
                <p className="text-xs text-slate-400 mt-1 leading-normal">
                  Each Friday report contains 30+ highly-targeted outreach scripts, specific workflow JSON schemas, and budget allocations. Subscribe free to unlock.
                </p>

                {!success ? (
                  <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
                    <input
                      required
                      type="email"
                      value={emailValue}
                      onChange={(e) => setEmailValue(e.target.value)}
                      placeholder="work-email@yourdomain.com"
                      className="bg-[#0A0A0B] border border-white/5 rounded px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 flex-grow font-sans"
                    />
                    <button
                      type="submit"
                      className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded text-xs font-semibold transition duration-150 shrink-0 cursor-pointer font-sans"
                    >
                      Unlock Now
                    </button>
                  </form>
                ) : (
                  <div className="mt-4 p-3 bg-blue-950/20 border border-blue-500/20 rounded-lg flex items-center justify-center gap-2">
                    <CheckCircle className="w-5 h-5 text-blue-400 shrink-0" />
                    <span className="text-xs font-semibold text-white">Full issue unlocked! Thank you.</span>
                  </div>
                )}
                
                <p className="text-[10px] text-slate-500 mt-2.5 font-mono">
                  Join 12,482+ builders getting AI opportunities before they saturate.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer info lock indicator */}
        <div className="px-6 py-4 bg-[#121214] border-t border-white/5 text-center">
          <p className="text-[11px] text-slate-500 font-mono">
            Weekly AI Business Opportunity Report © 2026. All rights reserved.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
