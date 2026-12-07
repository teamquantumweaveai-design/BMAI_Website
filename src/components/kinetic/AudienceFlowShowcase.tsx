import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Store,
  Users,
  GraduationCap,
  Trophy,
  Compass,
  Rocket,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { WHO_WE_SERVE_COPY } from "@/lib/constants";

const AUDIENCE_FLOWS = [
  {
    icon: Store,
    flow: ["Enquiries", "AI Follow-Up", "Booked Calendar", "Owner Clarity"],
    result: "Predictable growth systems without extra headcount",
  },
  {
    icon: Users,
    flow: ["Members", "Smart Engagement", "Community Commerce", "Shared Value"],
    result: "Active participation instead of passive followers",
  },
  {
    icon: GraduationCap,
    flow: ["Student Profile", "AI Optimization", "Role Match", "Placement"],
    result: "Measurable employability & campus AI adoption",
  },
  {
    icon: Trophy,
    flow: ["Team Identity", "Fan Engagement", "Merch & Events", "Scale"],
    result: "Connected academies, clubs & sports communities",
  },
  {
    icon: Compass,
    flow: ["Bottleneck Audit", "Core Workflows", "SOPs & AI", "Founder Freedom"],
    result: "Operations that scale beyond founder effort",
  },
  {
    icon: Rocket,
    flow: ["Clarity", "Skills", "Implementation", "Income → Venture"],
    result: "From learner to operator to entrepreneur",
  },
];

export default function AudienceFlowShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [pulseIdx, setPulseIdx] = useState(0);

  const audience = WHO_WE_SERVE_COPY.audiences[activeIdx] || WHO_WE_SERVE_COPY.audiences[0];
  const meta = AUDIENCE_FLOWS[activeIdx] || AUDIENCE_FLOWS[0];
  const Icon = meta.icon;

  useEffect(() => {
    setPulseIdx(0);
    const t = window.setInterval(() => {
      setPulseIdx((p) => (p + 1) % meta.flow.length);
    }, 1500);
    return () => window.clearInterval(t);
  }, [activeIdx, meta.flow.length]);

  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#2AF5B8] mb-2">
            <span className="w-2 h-2 rounded-full bg-[#2AF5B8]" />
            WHO WE SERVE · TAILORED FLOWS
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold font-display tracking-tight k-heading">
            {WHO_WE_SERVE_COPY.title}
          </h2>
        </div>
        <p className="text-slate-400 text-sm max-w-md">
          Pick your segment to see the exact system BrandMint AI builds for you.
        </p>
      </div>

      {/* Horizontal Selector Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-6">
        {WHO_WE_SERVE_COPY.audiences.map((aud, idx) => {
          const AudIcon = AUDIENCE_FLOWS[idx]?.icon || Store;
          const isActive = idx === activeIdx;
          return (
            <button
              key={aud.title}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col gap-2 ${
                isActive
                  ? "bg-[#0F1E2D] border-[#2AF5B8]/70 shadow-[0_0_26px_-10px_rgba(42,245,184,0.55)]"
                  : "bg-[#0A0F1D] border-white/[0.08] hover:border-white/20"
              }`}
            >
              <div className="flex items-center justify-between">
                <AudIcon className={`w-4 h-4 ${isActive ? "text-[#2AF5B8]" : "text-slate-400"}`} />
                <span className="text-[10px] font-mono text-slate-500">0{idx + 1}</span>
              </div>
              <span className={`text-xs font-bold leading-snug ${isActive ? "text-white" : "text-slate-300"}`}>
                {aud.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Visual Stage */}
      <div className="k-panel rounded-3xl p-6 sm:p-8 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIdx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Visual Animated Journey Nodes */}
            <div className="lg:col-span-7 rounded-2xl bg-[#05070E] border border-white/10 p-6 k-grid-bg">
              <div className="flex items-center gap-2 text-[11px] font-mono text-[#2AF5B8] uppercase mb-5">
                <Icon className="w-4 h-4" />
                <span>LIVE TRANSFORMATION PATH · 0{activeIdx + 1}</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {meta.flow.map((node, i) => {
                  const hot = i === pulseIdx;
                  const done = i < pulseIdx;
                  return (
                    <div
                      key={node}
                      className={`rounded-xl p-3.5 border transition-all duration-300 relative ${
                        hot
                          ? "bg-[#0F242D] border-[#2AF5B8] shadow-[0_0_24px_-8px_#2AF5B8]"
                          : done
                          ? "bg-white/[0.05] border-[#2AF5B8]/30"
                          : "bg-white/[0.02] border-white/[0.08]"
                      }`}
                    >
                      <span className="text-[10px] font-mono text-[#2AF5B8] block mb-1.5">
                        0{i + 1}
                      </span>
                      <div className="text-xs sm:text-sm font-bold text-white leading-snug">
                        {node}
                      </div>
                      {i < meta.flow.length - 1 && (
                        <ArrowRight className="hidden sm:block w-3.5 h-3.5 text-[#818CF8] absolute -right-2.5 top-1/2 -translate-y-1/2 z-10" />
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 px-4 py-3 rounded-xl bg-[#2AF5B8]/10 border border-[#2AF5B8]/25 text-xs font-mono text-[#2AF5B8]">
                OUTCOME → {meta.result}
              </div>
            </div>

            {/* Concise Copy & CTA */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#818CF8]">
                Focus Target · 0{activeIdx + 1} / 0{WHO_WE_SERVE_COPY.audiences.length}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-display k-heading">
                {audience.title}
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {audience.desc}
              </p>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2AF5B8] hover:bg-[#52FAD0] text-[#05060B] text-xs sm:text-sm font-bold transition-all shadow-[0_0_24px_-6px_#2AF5B8]"
                >
                  <span>Build this for your team</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
