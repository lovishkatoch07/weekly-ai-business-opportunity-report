import { motion } from "motion/react";

const TICKER_ITEMS = [
  { text: "AI Voice booking agents", growth: "+410% yoy" },
  { text: "Multimodal visual audits", growth: "Surging" },
  { text: "Spatial virtual staging", growth: "+180% rate" },
  { text: "Lip-Synced localized translations", growth: "Hot niche" },
  { text: "Enterprise spreadsheet workflow agents", growth: "B2B Arbitrage" },
  { text: "API pipeline Make.com brokerages", growth: "Under-served" },
  { text: "Automatic customer-response bots", growth: "+240% volume" },
  { text: "Private synthetic corporate podcasts", growth: "Uncontested" }
];

export default function Ticker() {
  // Duplicate list to create seamless looping feel
  const doubledItems = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="w-full bg-[#0A0A0B] border-b border-white/5 py-2.5 overflow-hidden select-none relative z-20">
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#0A0A0B] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#0A0A0B] to-transparent z-10 pointer-events-none" />
      
      <div className="flex whitespace-nowrap gap-8 animate-marquee">
        {doubledItems.map((item, idx) => (
          <div 
            key={idx} 
            className="inline-flex items-center gap-2 text-[11px] font-mono tracking-wider uppercase text-slate-400"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-slate-200 font-medium">{item.text}</span>
            <span className="text-blue-400 font-semibold bg-blue-950/20 px-1.5 py-0.5 rounded border border-blue-500/10">
              {item.growth}
            </span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-33.3333%);
          }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
