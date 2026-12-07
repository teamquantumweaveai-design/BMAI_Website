import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MessageSquare,
  Globe,
  Megaphone,
  FileSpreadsheet,
  Calendar,
  BarChart3,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Zap,
} from "lucide-react";
import { useTheme } from "@/lib/theme";

const NODES = [
  {
    id: "wa",
    label: "WhatsApp",
    icon: MessageSquare,
    chaosPos: { x: 10, y: 14, r: -9 },
    systemPos: { x: 11, y: 18, r: 0 },
    chaosStatus: "Unanswered chat",
    systemStatus: "Instant AI reply",
  },
  {
    id: "ads",
    label: "Meta Ads",
    icon: Megaphone,
    chaosPos: { x: 74, y: 10, r: 11 },
    systemPos: { x: 11, y: 50, r: 0 },
    chaosStatus: "Cold CSV export",
    systemStatus: "Live lead capture",
  },
  {
    id: "web",
    label: "Website",
    icon: Globe,
    chaosPos: { x: 42, y: 6, r: 6 },
    systemPos: { x: 11, y: 82, r: 0 },
    chaosStatus: "Inbox burial",
    systemStatus: "Unified intake",
  },
  {
    id: "crm",
    label: "CRM Records",
    icon: FileSpreadsheet,
    chaosPos: { x: 15, y: 74, r: 10 },
    systemPos: { x: 89, y: 18, r: 0 },
    chaosStatus: "Manual copy-paste",
    systemStatus: "Auto-qualified ✓",
  },
  {
    id: "cal",
    label: "Appointments",
    icon: Calendar,
    chaosPos: { x: 78, y: 76, r: -12 },
    systemPos: { x: 89, y: 50, r: 0 },
    chaosStatus: "Forgotten follow-up",
    systemStatus: "Auto-booked ✓",
  },
  {
    id: "kpi",
    label: "Owner Reports",
    icon: BarChart3,
    chaosPos: { x: 48, y: 80, r: -6 },
    systemPos: { x: 89, y: 82, r: 0 },
    chaosStatus: "Zero clarity",
    systemStatus: "Live dashboard ✓",
  },
];

export default function ChaosToSystemVisualizer({
  title = "Too Many Tools. Zero Connected Flow.",
  subtitle = "Watch what happens when scattered tools snap into one BrandMint AI system.",
}: {
  title?: string;
  subtitle?: string;
}) {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [connected, setConnected] = useState(true);
  const [autoToggle, setAutoToggle] = useState(true);

  useEffect(() => {
    if (!autoToggle) return;
    const t = window.setInterval(() => setConnected((c) => !c), 4200);
    return () => window.clearInterval(t);
  }, [autoToggle]);

  return (
    <div className="w-full">
      {/* Header + Mode Switch */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#2AF5B8] mb-2">
            <span className="w-2 h-2 rounded-full bg-[#2AF5B8]" />
            SYSTEM DIAGNOSIS · BEFORE VS AFTER
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold font-display tracking-tight k-heading">
            {title}
          </h2>
          <p className="text-slate-400 text-sm md:text-base mt-2 max-w-xl">{subtitle}</p>
        </div>

        {/* Toggle Switch */}
        <div className="inline-flex items-center p-1.5 rounded-2xl bg-[#0B101D] border border-white/10 w-fit">
          <button
            type="button"
            onClick={() => {
              setConnected(false);
              setAutoToggle(false);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              !connected
                ? "bg-rose-500/20 text-rose-300 border border-rose-400/40 shadow-[0_0_20px_-6px_rgba(244,63,94,0.6)]"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Disconnected Tools
          </button>
          <button
            type="button"
            onClick={() => {
              setConnected(true);
              setAutoToggle(false);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all inline-flex items-center gap-1.5 ${
              connected
                ? "bg-[#2AF5B8] text-[#05060B] shadow-[0_0_24px_-4px_#2AF5B8]"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>BrandMint System</span>
          </button>
        </div>
      </div>

      {/* Interactive Visual Stage */}
      <div className="k-panel rounded-3xl p-4 sm:p-8 relative overflow-hidden">
        <div
          className="relative w-full h-[420px] sm:h-[460px] rounded-2xl bg-[#05070E] border border-white/10 overflow-hidden k-grid-bg"
          aria-label={
            connected
              ? "Connected BrandMint AI system routing WhatsApp, Meta Ads and Website leads through an AI hub into CRM, Appointments and Owner Reports"
              : "Disconnected business tools leaking leads and creating manual copy-paste delays"
          }
        >
          {/* SVG Optical Connections */}
          <svg
            viewBox="0 0 1000 500"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            <defs>
              <linearGradient id="k-mint-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#818CF8" />
                <stop offset="50%" stopColor="#2AF5B8" />
                <stop offset="100%" stopColor="#2AF5B8" />
              </linearGradient>
            </defs>

            {connected ? (
              <>
                {[90, 250, 410].map((y, idx) => (
                  <g key={`in-${idx}`}>
                    <path
                      d={`M 160 ${y} C 310 ${y}, 350 250, 500 250`}
                      fill="none"
                      stroke="url(#k-mint-grad)"
                      strokeWidth="2.5"
                      strokeOpacity="0.45"
                    />
                    <circle r="5" fill="#2AF5B8">
                      <animateMotion
                        dur={`${2.1 + idx * 0.35}s`}
                        repeatCount="indefinite"
                        path={`M 160 ${y} C 310 ${y}, 350 250, 500 250`}
                      />
                    </circle>
                  </g>
                ))}
                {[90, 250, 410].map((y, idx) => (
                  <g key={`out-${idx}`}>
                    <path
                      d={`M 500 250 C 650 250, 690 ${y}, 840 ${y}`}
                      fill="none"
                      stroke={isLight ? "#0ABC8D" : "#2AF5B8"}
                      strokeWidth="2.5"
                      strokeOpacity={isLight ? "0.6" : "0.45"}
                    />
                    <circle r="5" fill={isLight ? "#3423B8" : "#FFFFFF"}>
                      <animateMotion
                        dur={`${2.0 + idx * 0.3}s`}
                        repeatCount="indefinite"
                        path={`M 500 250 C 650 250, 690 ${y}, 840 ${y}`}
                      />
                    </circle>
                  </g>
                ))}
              </>
            ) : (
              <>
                <line x1="160" y1="90" x2="720" y2="380" stroke="#F43F5E" strokeWidth="1.5" strokeDasharray="6 8" strokeOpacity="0.35" />
                <line x1="740" y1="75" x2="180" y2="375" stroke="#F43F5E" strokeWidth="1.5" strokeDasharray="6 8" strokeOpacity="0.35" />
                <line x1="430" y1="60" x2="480" y2="400" stroke="#F43F5E" strokeWidth="1.5" strokeDasharray="6 8" strokeOpacity="0.3" />
              </>
            )}
          </svg>

          {/* Center Core Hub */}
          <motion.div
            animate={{
              scale: connected ? 1 : 0.82,
              opacity: connected ? 1 : 0.32,
            }}
            transition={{ type: "spring", stiffness: 160, damping: 20 }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
          >
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full flex flex-col items-center justify-center text-center border border-[#2AF5B8]/50 bg-[#08131E]/95 shadow-[0_0_65px_-12px_rgba(42,245,184,0.65)]">
              <div className="k-animate-orbit absolute -inset-3 rounded-full border border-dashed border-[#818CF8]/45" />
              <div className="k-animate-orbit absolute -inset-6 rounded-full border border-[#2AF5B8]/20" />
              <Cpu className="w-7 h-7 text-[#2AF5B8] mb-1.5" />
              <span className="text-xs font-bold font-display text-white">BrandMint AI</span>
              <span className="text-[10px] font-mono text-[#2AF5B8] mt-0.5">
                {connected ? "LIVE ENGINE" : "OFFLINE"}
              </span>
            </div>
          </motion.div>

          {/* Floating Tool Nodes */}
          {NODES.map((node) => {
            const Icon = node.icon;
            const pos = connected ? node.systemPos : node.chaosPos;
            return (
              <motion.div
                key={node.id}
                animate={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  rotate: pos.r,
                }}
                transition={{ type: "spring", stiffness: 120, damping: 18 }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 w-[142px] sm:w-[176px]"
              >
                <div
                  className={`rounded-2xl p-3 border backdrop-blur-md transition-colors duration-300 ${
                    connected
                      ? "bg-[#0B1525]/92 border-[#2AF5B8]/40 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.9)]"
                      : "bg-[#180E16]/90 border-rose-500/40 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.9)]"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        connected ? "bg-[#2AF5B8]/15 text-[#2AF5B8]" : "bg-rose-500/15 text-rose-400"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-white truncate">{node.label}</span>
                  </div>
                  <div
                    className={`mt-2 flex items-center gap-1 text-[10px] font-mono ${
                      connected ? "text-[#2AF5B8]" : "text-rose-300"
                    }`}
                  >
                    {connected ? (
                      <CheckCircle2 className="w-3 h-3 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-3 h-3 shrink-0" />
                    )}
                    <span className="truncate">{connected ? node.systemStatus : node.chaosStatus}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Outcome Strip */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              label: "Lead Leakage",
              before: "High · Missed chats",
              after: "Zero · Every enquiry captured",
            },
            {
              label: "Team Workload",
              before: "Manual copy-paste",
              after: "Automated CRM & reminders",
            },
            {
              label: "Owner Clarity",
              before: "Guesswork",
              after: "Live enquiries → bookings view",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white/[0.03] border border-white/[0.08] px-4 py-3 flex items-center justify-between gap-2"
            >
              <span className="text-xs text-slate-400 font-medium">{stat.label}</span>
              <span
                className={`text-xs font-mono font-bold ${
                  connected ? "text-[#2AF5B8]" : "text-rose-400"
                }`}
              >
                {connected ? stat.after : stat.before}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
