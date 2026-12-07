import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Zap, CheckCircle2, ArrowRight, ChevronDown } from "lucide-react";
import { useTheme } from "@/lib/theme";

export interface KineticStep {
  id?: string;
  num: string;
  label: string;
  shortTag?: string;
  detail: string;
  metric?: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface KineticFlowPipelineProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  steps: KineticStep[];
  accent?: string;
  secondary?: string;
  intervalMs?: number;
  simulateLabel?: string;
  compact?: boolean;
  /** Optional footer pill / equation / motto */
  footerBadge?: string;
}

export default function KineticFlowPipeline({
  eyebrow,
  title,
  subtitle,
  steps,
  accent,
  secondary,
  intervalMs = 2600,
  simulateLabel = "Replay Flow",
  compact = false,
  footerBadge,
}: KineticFlowPipelineProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const resolvedAccent = accent ?? (isLight ? "#0ABC8D" : "#2AF5B8");
  const resolvedSecondary = secondary ?? (isLight ? "#3423B8" : "#818CF8");
  const accentTextOnFill = isLight ? "#FFFFFF" : "#05060B";

  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [showAllDetails, setShowAllDetails] = useState(false);

  useEffect(() => {
    if (!playing || steps.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % steps.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [playing, steps.length, intervalMs]);

  const activeStep = steps[activeIdx] || steps[0];
  const progressPct = steps.length > 1 ? (activeIdx / (steps.length - 1)) * 100 : 100;

  const replayFlow = () => {
    setActiveIdx(0);
    setPlaying(true);
  };

  return (
    <div className="w-full">
      {/* Compact Header + Live Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          {eyebrow && (
            <span
              className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.18em] mb-2"
              style={{ color: isLight ? "#068966" : resolvedAccent }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: resolvedAccent, boxShadow: `0 0 12px ${resolvedAccent}` }}
              />
              {eyebrow}
            </span>
          )}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display tracking-tight k-heading">
            {title}
          </h2>
          {subtitle && (
            <p className="text-slate-400 text-sm md:text-base mt-2 max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? "Pause" : "Auto-Play"}</span>
          </button>
          <button
            type="button"
            onClick={replayFlow}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-transform hover:scale-[1.02]"
            style={{
              backgroundColor: resolvedAccent,
              color: accentTextOnFill,
              boxShadow: `0 8px 22px -6px ${resolvedAccent}`,
            }}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>{simulateLabel}</span>
          </button>
        </div>
      </div>

      {/* Main Kinetic Stage */}
      <div className={`k-panel rounded-3xl ${compact ? "p-5 sm:p-6" : "p-6 sm:p-8"} relative overflow-hidden`}>
        {/* Subtle ambient radial glow */}
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[220px] rounded-full blur-[110px]"
          style={{
            opacity: isLight ? 0.14 : 0.25,
            background: `linear-gradient(90deg, ${resolvedAccent}, ${resolvedSecondary})`,
          }}
        />

        {/* Optical Conduit Track (Desktop) */}
        <div className="relative z-10">
          <div className="hidden md:block relative h-1 bg-white/10 rounded-full mb-7 mx-8 overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              style={{
                background: `linear-gradient(90deg, ${resolvedAccent}, ${resolvedSecondary})`,
                boxShadow: `0 0 18px ${resolvedAccent}`,
              }}
            />
            {playing && (
              <div
                className="k-animate-beam absolute inset-y-0 w-24 rounded-full"
                style={{
                  background: `linear-gradient(90deg, transparent, ${resolvedSecondary}, ${resolvedAccent}, transparent)`,
                }}
              />
            )}
          </div>

          {/* Interactive Process Nodes */}
          <div
            className={`grid gap-3 grid-cols-2 ${
              steps.length <= 4
                ? "sm:grid-cols-4"
                : steps.length === 5
                ? "sm:grid-cols-3 lg:grid-cols-5"
                : "sm:grid-cols-3 lg:grid-cols-6"
            }`}
          >
            {steps.map((step, idx) => {
              const isActive = idx === activeIdx;
              const isDone = idx < activeIdx;
              const Icon = step.icon;

              return (
                <button
                  key={step.id || `${step.num}-${step.label}`}
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    setPlaying(false);
                  }}
                  aria-current={isActive ? "step" : undefined}
                  className={`group relative text-left rounded-2xl p-4 border transition-all duration-300 flex flex-col justify-between gap-3 ${
                    isActive
                      ? "bg-[#0F1A2B]/95 border-[#2AF5B8]/60 shadow-[0_0_32px_-12px_rgba(42,245,184,0.45)] -translate-y-1"
                      : isDone
                      ? "bg-white/[0.04] border-[#2AF5B8]/25 hover:border-[#2AF5B8]/50"
                      : "bg-white/[0.02] border-white/[0.07] hover:border-white/20 hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md"
                      style={{
                        backgroundColor: isActive
                          ? resolvedAccent
                          : isDone
                          ? "rgba(10,188,141,0.14)"
                          : isLight
                          ? "rgba(20,35,63,0.06)"
                          : "rgba(255,255,255,0.06)",
                        color: isActive
                          ? accentTextOnFill
                          : isDone
                          ? isLight
                            ? "#068966"
                            : resolvedAccent
                          : "#64748B",
                      }}
                    >
                      {step.num}
                    </span>

                    <span className="relative flex items-center justify-center">
                      {isActive && (
                        <span
                          className="k-animate-ring absolute inset-0 rounded-full"
                          style={{ backgroundColor: resolvedAccent }}
                        />
                      )}
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-[#2AF5B8]" />
                      ) : Icon ? (
                        <Icon
                          className={`w-4 h-4 transition-colors ${
                            isActive ? "text-[#2AF5B8]" : "text-slate-400 group-hover:text-white"
                          }`}
                        />
                      ) : (
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{
                            backgroundColor: isActive ? resolvedAccent : "rgba(148,163,184,0.35)",
                          }}
                        />
                      )}
                    </span>
                  </div>

                  <div>
                    <div
                      className={`text-sm font-bold font-display leading-snug ${
                        isActive ? "text-white" : "text-slate-200"
                      }`}
                    >
                      {step.label}
                    </div>
                    {step.shortTag && (
                      <div className="text-[11px] font-mono text-slate-400 mt-1 truncate">
                        {step.shortTag}
                      </div>
                    )}
                  </div>

                  {/* Step status bar */}
                  <div className="h-0.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: isDone || isActive ? "100%" : "0%",
                        backgroundColor: isActive ? resolvedAccent : resolvedSecondary,
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Focused Active Station Readout — 1 concise block instead of a wall of text */}
          <div className="mt-6 rounded-2xl bg-[#070B15]/90 border border-white/10 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="flex items-start gap-4 flex-1"
              >
                <div
                  className="w-11 h-11 rounded-2xl shrink-0 flex items-center justify-center font-mono text-sm font-bold"
                  style={{
                    color: accentTextOnFill,
                    background: `linear-gradient(135deg, ${resolvedAccent}, ${resolvedSecondary})`,
                  }}
                >
                  {activeStep.num}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#2AF5B8]">
                      ACTIVE STAGE · {activeIdx + 1} / {steps.length}
                    </span>
                    {activeStep.metric && (
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#818CF8]/15 border border-[#818CF8]/35 text-[#C7D2FE]">
                        {activeStep.metric}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold font-display k-heading mt-1">
                    {activeStep.label}
                  </h3>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-1 max-w-3xl">
                    {activeStep.detail}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setActiveIdx((prev) => (prev + 1) % steps.length);
                  setPlaying(false);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-colors"
              >
                <span>Next Stage</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#2AF5B8]" />
              </button>
            </div>
          </div>

          {/* Footer Badge + Accessible Full-Step Drawer (preserves SEO & deep-read option) */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            {footerBadge ? (
              <span className="text-xs font-mono text-slate-400">
                <span className="text-[#2AF5B8] mr-1.5">●</span>
                {footerBadge}
              </span>
            ) : (
              <span />
            )}

            <button
              type="button"
              onClick={() => setShowAllDetails((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-[#2AF5B8] transition-colors"
            >
              <span>{showAllDetails ? "Hide full text breakdown" : "View all steps in text"}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${showAllDetails ? "rotate-180" : ""}`}
              />
            </button>
          </div>

          {/* Visually hidden unless expanded, keeping all customer copy crawlable & searchable */}
          <div className={showAllDetails ? "mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3" : "sr-only"}>
            {steps.map((s) => (
              <div
                key={`text-${s.num}-${s.label}`}
                className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07]"
              >
                <div className="text-xs font-mono text-[#2AF5B8] font-bold">
                  {s.num} · {s.label}
                </div>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
