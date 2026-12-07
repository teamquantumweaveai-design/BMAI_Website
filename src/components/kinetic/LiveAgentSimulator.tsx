import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Cpu,
  Database,
  CalendarCheck2,
  UserCheck,
  Zap,
  CheckCircle2,
  PhoneCall,
} from "lucide-react";

interface Scenario {
  id: string;
  label: string;
  channel: string;
  customerMsg: string;
  aiReply: string;
  crmFields: { k: string; v: string }[];
  finalActionTitle: string;
  finalActionSub: string;
  icon: React.ComponentType<{ className?: string }>;
}

const SCENARIOS: Scenario[] = [
  {
    id: "whatsapp-lead",
    label: "WhatsApp Lead",
    channel: "WhatsApp Business",
    customerMsg: "Hi, do you automate WhatsApp enquiries & follow-ups for our Bengaluru clinic?",
    aiReply: "Yes! I can share setup scope & book a 30-min walkthrough. Which day works best in IST?",
    crmFields: [
      { k: "Source", v: "WhatsApp Inbound" },
      { k: "Intent", v: "Clinic Automation" },
      { k: "Status", v: "Qualified ✓" },
    ],
    finalActionTitle: "Slot Locked on Calendar",
    finalActionSub: "Auto-reminder queued · Sales team notified",
    icon: MessageSquare,
  },
  {
    id: "voice-agent",
    label: "AI Voice Enquiry",
    channel: "AI Voice Agent",
    customerMsg: "\"We get 60 calls a day after hours and miss half of them. Can an AI voice agent answer?\"",
    aiReply: "\"Absolutely — I answer 24/7 in English, Hindi or Kannada, log caller details & book callbacks.\"",
    crmFields: [
      { k: "Channel", v: "Inbound Voice" },
      { k: "Volume", v: "~60 calls / day" },
      { k: "Priority", v: "High Fit ✓" },
    ],
    finalActionTitle: "Demo Call Scheduled",
    finalActionSub: "Summary emailed to team · CRM updated",
    icon: PhoneCall,
  },
  {
    id: "human-handoff",
    label: "Smart Handoff",
    channel: "Support + Escalation",
    customerMsg: "We need a custom ERP webhook + 4-branch approval workflow for 120 staff.",
    aiReply: "Got it — I've captured your 4-branch specs and am connecting our systems architect right now.",
    crmFields: [
      { k: "Type", v: "Enterprise Custom" },
      { k: "Context", v: "4 branches · ERP" },
      { k: "Route", v: "Human Architect ✓" },
    ],
    finalActionTitle: "Warm Human Handoff",
    finalActionSub: "Full context delivered — customer never repeats",
    icon: UserCheck,
  },
];

export default function LiveAgentSimulator({
  defaultScenario = "whatsapp-lead",
  eyebrow = "LIVE INTERACTIVE WORKFLOW",
  title = "Watch an Enquiry Flow End-to-End",
  subtitle = "Click any scenario to see how BrandMint AI replies, qualifies, updates CRM and books — automatically.",
}: {
  defaultScenario?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}) {
  const initialIdx = Math.max(
    0,
    SCENARIOS.findIndex((s) => s.id === defaultScenario)
  );
  const [scenarioIdx, setScenarioIdx] = useState(initialIdx);
  const [stage, setStage] = useState(0); // 0: incoming, 1: AI reply, 2: CRM save, 3: booked/handoff

  const active = SCENARIOS[scenarioIdx] || SCENARIOS[0];

  useEffect(() => {
    setStage(0);
    const t = window.setInterval(() => {
      setStage((s) => (s + 1) % 4);
    }, 1850);
    return () => window.clearInterval(t);
  }, [scenarioIdx]);

  return (
    <div className="w-full">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
        <div>
          <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#2AF5B8] mb-2">
            <span className="w-2 h-2 rounded-full bg-[#2AF5B8]" />
            {eyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display k-heading">
            {title}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">{subtitle}</p>
        </div>

        {/* Scenario Switcher */}
        <div className="flex flex-wrap gap-2">
          {SCENARIOS.map((sc, idx) => {
            const Icon = sc.icon;
            const isSelected = idx === scenarioIdx;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setScenarioIdx(idx)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                  isSelected
                    ? "bg-[#2AF5B8] text-[#05060B] border-[#2AF5B8] shadow-[0_0_22px_-6px_#2AF5B8]"
                    : "bg-[#0B101D] text-slate-300 border-white/10 hover:border-white/25 hover:text-white"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{sc.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4-Stage Animated Pipeline Grid */}
      <div className="k-panel rounded-3xl p-5 sm:p-8 relative overflow-hidden">
        {/* Top Conduit Progress Bar */}
        <div className="h-1 w-full bg-white/10 rounded-full mb-6 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            animate={{ width: `${((stage + 1) / 4) * 100}%` }}
            transition={{ duration: 0.45 }}
            style={{ background: "linear-gradient(90deg, #2AF5B8, #818CF8)" }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {/* Stage 1: Inbound Message */}
            <div
              className={`rounded-2xl p-5 border transition-all duration-300 ${
                stage === 0
                  ? "bg-[#0E1B2B] border-[#2AF5B8]/70 shadow-[0_0_28px_-10px_rgba(42,245,184,0.5)]"
                  : "bg-[#070B14] border-white/10"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold text-[#818CF8]">01 · {active.channel}</span>
                <MessageSquare className="w-4 h-4 text-[#2AF5B8]" />
              </div>
              <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3 text-xs text-slate-200 leading-relaxed">
                {active.customerMsg}
              </div>
              <div className="mt-3 text-[10px] font-mono text-[#2AF5B8]">
                {stage >= 0 ? "● CAPTURED IN <1s" : "WAITING"}
              </div>
            </div>

            {/* Stage 2: Instant AI Reply */}
            <div
              className={`rounded-2xl p-5 border transition-all duration-300 ${
                stage === 1
                  ? "bg-[#0E1B2B] border-[#2AF5B8]/70 shadow-[0_0_28px_-10px_rgba(42,245,184,0.5)]"
                  : stage > 1
                  ? "bg-[#070B14] border-[#2AF5B8]/30"
                  : "bg-[#070B14] border-white/10 opacity-50"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold text-[#2AF5B8]">02 · AI AGENT</span>
                <Cpu className="w-4 h-4 text-[#2AF5B8]" />
              </div>
              <div className="rounded-xl bg-[#2AF5B8]/10 border border-[#2AF5B8]/30 p-3 text-xs text-white leading-relaxed">
                {active.aiReply}
              </div>
              <div className="mt-3 text-[10px] font-mono text-[#2AF5B8]">
                {stage >= 1 ? "● VERIFIED ANSWER SENT ✓✓" : "○ PROCESSING..."}
              </div>
            </div>

            {/* Stage 3: CRM Sync */}
            <div
              className={`rounded-2xl p-5 border transition-all duration-300 ${
                stage === 2
                  ? "bg-[#0E1B2B] border-[#818CF8]/70 shadow-[0_0_28px_-10px_rgba(129,140,248,0.55)]"
                  : stage > 2
                  ? "bg-[#070B14] border-[#2AF5B8]/30"
                  : "bg-[#070B14] border-white/10 opacity-50"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold text-[#818CF8]">03 · CRM & SHEETS</span>
                <Database className="w-4 h-4 text-[#818CF8]" />
              </div>
              <div className="space-y-2">
                {active.crmFields.map((f) => (
                  <div
                    key={f.k}
                    className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white/[0.04] text-[11px] font-mono"
                  >
                    <span className="text-slate-400">{f.k}</span>
                    <span className="text-[#2AF5B8] font-bold">{f.v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stage 4: Outcome */}
            <div
              className={`rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between ${
                stage === 3
                  ? "bg-[#0A2226] border-[#2AF5B8] shadow-[0_0_32px_-8px_rgba(42,245,184,0.6)]"
                  : "bg-[#070B14] border-white/10 opacity-50"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold text-[#2AF5B8]">04 · NEXT ACTION</span>
                  <CalendarCheck2 className="w-4 h-4 text-[#2AF5B8]" />
                </div>
                <div className="text-sm font-bold text-white">{active.finalActionTitle}</div>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  {active.finalActionSub}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#2AF5B8]">
                <CheckCircle2 className="w-4 h-4" />
                <span>{stage === 3 ? "COMPLETED AUTOMATICALLY" : "QUEUED"}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
          <span className="text-[11px] font-mono text-slate-400">
            Interactive workflow preview · Live steps cycle automatically
          </span>
          <button
            type="button"
            onClick={() => setStage(0)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2AF5B8] hover:text-white transition-colors"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Replay Simulation</span>
          </button>
        </div>
      </div>
    </div>
  );
}
