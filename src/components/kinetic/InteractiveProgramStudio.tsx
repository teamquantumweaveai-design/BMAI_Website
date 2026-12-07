import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Radar,
  MessageSquare,
  Cpu,
  GraduationCap,
  Users,
  Sparkles,
  Network,
  Zap,
} from "lucide-react";
import { BRANDMINT_PROGRAMS } from "@/lib/constants";

const PROGRAM_FLOWS: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string }>;
    nodes: { label: string; tag: string }[];
    visualMetric: string;
  }
> = {
  "growth-scan": {
    icon: Radar,
    nodes: [
      { label: "Audit Enquiries", tag: "Find leaks" },
      { label: "Map Workflows", tag: "Spot bottlenecks" },
      { label: "Rank AI ROI", tag: "Cut tool noise" },
      { label: "Action Plan", tag: "Next best step" },
    ],
    visualMetric: "FREE DIAGNOSTIC",
  },
  "growth-consultation": {
    icon: Sparkles,
    nodes: [
      { label: "Problem Intake", tag: "1-on-1 review" },
      { label: "Stack Simplify", tag: "Remove friction" },
      { label: "30-Day Plan", tag: "Clear priorities" },
    ],
    visualMetric: "₹999 · 1 SESSION",
  },
  "business-automation": {
    icon: Cpu,
    nodes: [
      { label: "WhatsApp + Web", tag: "Unified intake" },
      { label: "AI Qualifier", tag: "Instant reply" },
      { label: "CRM Sync", tag: "Auto saved" },
      { label: "Auto Follow-Up", tag: "Zero manual work" },
    ],
    visualMetric: "₹14,999 · FULL SETUP",
  },
  "100-day-transformation": {
    icon: GraduationCap,
    nodes: [
      { label: "Days 1–40", tag: "Clarity & Leads" },
      { label: "Days 41–60", tag: "WhatsApp + AI" },
      { label: "Days 61–80", tag: "Live Client Build" },
      { label: "Days 81–100", tag: "Consult & Scale" },
    ],
    visualMetric: "5-STAGE OPERATOR PATH",
  },
  "growth-circle": {
    icon: Users,
    nodes: [
      { label: "Playbooks", tag: "Real AI systems" },
      { label: "Peer Breakdown", tag: "Live cases" },
      { label: "Templates", tag: "Plug & deploy" },
    ],
    visualMetric: "INVITE COMMUNITY",
  },
  "ai-business-partner": {
    icon: MessageSquare,
    nodes: [
      { label: "Weekly Strategy", tag: "Founder clarity" },
      { label: "Build Workflows", tag: "AI + WhatsApp" },
      { label: "SOPs & Scale", tag: "Repeatable engine" },
    ],
    visualMetric: "MONTHLY PARTNER",
  },
  "quantum-weave": {
    icon: Network,
    nodes: [
      { label: "Community Demand", tag: "Design-first" },
      { label: "AI Visualizer", tag: "Instant quote" },
      { label: "Factory Routing", tag: "Smart production" },
      { label: "Fulfillment", tag: "Tracked delivery" },
    ],
    visualMetric: "VENTURE ECOSYSTEM",
  },
};

export default function InteractiveProgramStudio() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [pulseStep, setPulseStep] = useState(0);

  const activeProgram = BRANDMINT_PROGRAMS[selectedIdx] || BRANDMINT_PROGRAMS[0];
  const flow = PROGRAM_FLOWS[activeProgram.id] || PROGRAM_FLOWS["growth-scan"];
  const ActiveIcon = flow.icon;

  useEffect(() => {
    setPulseStep(0);
    const t = window.setInterval(() => {
      setPulseStep((s) => (s + 1) % flow.nodes.length);
    }, 1800);
    return () => window.clearInterval(t);
  }, [selectedIdx, flow.nodes.length]);

  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#2AF5B8] mb-2">
            <span className="w-2 h-2 rounded-full bg-[#2AF5B8]" />
            OPERATING PATHWAYS · INTERACTIVE BLUEPRINTS
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold font-display tracking-tight k-heading">
            BrandMint AI Programs
          </h2>
        </div>
        <p className="text-slate-400 text-sm max-w-md">
          Tap any program to watch its exact delivery flow — no walls of text.
        </p>
      </div>

      {/* Program Selector Dock */}
      <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="BrandMint AI Programs">
        {BRANDMINT_PROGRAMS.map((prog, idx) => {
          const active = idx === selectedIdx;
          const Icon = (PROGRAM_FLOWS[prog.id] || PROGRAM_FLOWS["growth-scan"]).icon;
          return (
            <button
              key={prog.id}
              id={`program-${prog.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedIdx(idx)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-semibold border transition-all duration-200 ${
                active
                  ? "bg-[#2AF5B8] text-[#05060B] border-[#2AF5B8] shadow-[0_0_26px_-6px_#2AF5B8]"
                  : "bg-[#0B101D] text-slate-300 border-white/10 hover:border-[#2AF5B8]/40 hover:text-white"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{prog.title}</span>
            </button>
          );
        })}
      </div>

      {/* Visual Blueprint Stage */}
      <div className="k-panel rounded-3xl p-6 sm:p-8 lg:p-10 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProgram.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Left: Animated Live Process Diagram */}
            <div className="lg:col-span-7 rounded-2xl bg-[#05070E] border border-white/10 p-6 relative overflow-hidden k-grid-bg">
              {/* Laser scanner sweep */}
              <div
                className="k-animate-radar pointer-events-none absolute inset-x-0 top-0 h-16 opacity-30"
                style={{
                  background: "linear-gradient(180deg, rgba(42,245,184,0.35), transparent)",
                }}
              />

              <div className="relative z-10 flex items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#2AF5B8]/15 border border-[#2AF5B8]/40 flex items-center justify-center text-[#2AF5B8]">
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-[#2AF5B8]">
                      LIVE PROCESS BLUEPRINT
                    </div>
                    <div className="text-sm font-bold text-white">{activeProgram.title}</div>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#818CF8]/15 border border-[#818CF8]/40 text-[10px] font-mono font-bold text-[#C7D2FE]">
                  {flow.visualMetric}
                </span>
              </div>

              {/* Animated Steps Circuit */}
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {flow.nodes.map((node, nIdx) => {
                  const isNow = nIdx === pulseStep;
                  const isDone = nIdx < pulseStep;
                  return (
                    <button
                      key={node.label}
                      type="button"
                      onClick={() => setPulseStep(nIdx)}
                      className={`text-left rounded-2xl p-4 border transition-all duration-300 relative overflow-hidden ${
                        isNow
                          ? "bg-[#0F1E2D] border-[#2AF5B8]/70 shadow-[0_0_30px_-10px_rgba(42,245,184,0.55)] scale-[1.01]"
                          : isDone
                          ? "bg-white/[0.04] border-[#2AF5B8]/25"
                          : "bg-white/[0.02] border-white/[0.07]"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${
                            isNow
                              ? "bg-[#2AF5B8] text-[#05060B]"
                              : isDone
                              ? "bg-[#2AF5B8]/15 text-[#2AF5B8]"
                              : "bg-white/10 text-slate-400"
                          }`}
                        >
                          STEP 0{nIdx + 1}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          {isNow ? "● RUNNING" : isDone ? "DONE ✓" : "QUEUED"}
                        </span>
                      </div>
                      <div className="text-sm font-bold text-white">{node.label}</div>
                      <div className="text-xs text-[#2AF5B8]/90 mt-0.5 font-mono">{node.tag}</div>
                    </button>
                  );
                })}
              </div>

              {/* Conduit Progress Footer */}
              <div className="relative z-10 mt-5 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  animate={{ width: `${((pulseStep + 1) / flow.nodes.length) * 100}%` }}
                  transition={{ duration: 0.4 }}
                  style={{ background: "linear-gradient(90deg, #2AF5B8, #818CF8)" }}
                />
              </div>
            </div>

            {/* Right: Crisp Outcome Summary & Instant Action */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#2AF5B8]/15 border border-[#2AF5B8]/35 text-[11px] font-mono font-bold uppercase text-[#2AF5B8]">
                  {activeProgram.badge}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono font-semibold text-slate-300">
                  {activeProgram.durationOrPricing}
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold font-display k-heading">
                  {activeProgram.title}
                </h3>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  {activeProgram.description}
                </p>
              </div>

              <div className="flex flex-col gap-2.5">
                {activeProgram.highlights.map((h) => (
                  <div
                    key={h}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs sm:text-sm text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#2AF5B8] shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to={activeProgram.href}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2AF5B8] hover:bg-[#52FAD0] text-[#05060B] text-xs sm:text-sm font-bold transition-all shadow-[0_0_26px_-6px_#2AF5B8]"
                >
                  <span>{activeProgram.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`https://wa.me/919972965677?text=${encodeURIComponent(
                    `Hi BrandMint AI! I'd like to explore the ${activeProgram.title} (${activeProgram.durationOrPricing}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Zap className="w-3.5 h-3.5 text-[#2AF5B8]" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Accessible catalog for crawlers / voice search */}
        <div className="sr-only">
          {BRANDMINT_PROGRAMS.map((p) => (
            <article key={`sr-${p.id}`}>
              <h3>{p.title}</h3>
              <p>{p.durationOrPricing} — {p.description}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
