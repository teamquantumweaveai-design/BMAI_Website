import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Radar, CheckCircle2, Zap, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export interface ScanItem {
  label: string;
  finding: string;
  tag: string;
}

interface LiveDiagnosticScannerProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  items: ScanItem[];
  ctaLabel?: string;
  ctaHref?: string;
}

export default function LiveDiagnosticScanner({
  eyebrow = "LIVE DIAGNOSTIC RADAR",
  title,
  subtitle,
  items,
  ctaLabel = "Book Growth Scan Now",
  ctaHref = "/contact",
}: LiveDiagnosticScannerProps) {
  const [scannedCount, setScannedCount] = useState(1);
  const [scanRunId, setScanRunId] = useState(0);

  useEffect(() => {
    setScannedCount(1);
    const t = window.setInterval(() => {
      setScannedCount((c) => (c >= items.length ? 1 : c + 1));
    }, 1700);
    return () => window.clearInterval(t);
  }, [items.length, scanRunId]);

  const progress = Math.round((scannedCount / Math.max(1, items.length)) * 100);

  return (
    <div className="k-panel rounded-3xl p-6 sm:p-10 relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Compact Action & Summary */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#2AF5B8]">
            <Radar className="w-4 h-4" />
            {eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display k-heading leading-tight">
            {title}
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{subtitle}</p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to={ctaHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2AF5B8] hover:bg-[#52FAD0] text-[#05060B] text-xs sm:text-sm font-bold shadow-[0_0_26px_-6px_#2AF5B8] transition-all"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => setScanRunId((n) => n + 1)}
              className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-colors"
            >
              <Zap className="w-3.5 h-3.5 text-[#2AF5B8]" />
              <span>Re-Run Scan</span>
            </button>
          </div>
        </div>

        {/* Right: Animated Laser Scanner Console */}
        <div className="lg:col-span-7 rounded-2xl bg-[#05070E] border border-white/10 p-5 sm:p-6 relative overflow-hidden k-grid-bg">
          {/* Scanning Laser Beam */}
          <div
            className="k-animate-radar pointer-events-none absolute inset-x-0 top-0 h-14"
            style={{
              background:
                "linear-gradient(180deg, rgba(42,245,184,0.38) 0%, rgba(42,245,184,0.06) 65%, transparent 100%)",
              borderTop: "2px solid #2AF5B8",
            }}
          />

          <div className="relative z-10 flex items-center justify-between mb-4">
            <span className="text-[11px] font-mono font-bold text-[#2AF5B8]">
              ⚡ SCANNING SYSTEM LAYERS...
            </span>
            <span className="text-xs font-mono font-bold text-white">{progress}% COMPLETE</span>
          </div>

          <div className="relative z-10 h-1.5 w-full rounded-full bg-white/10 overflow-hidden mb-5">
            <motion.div
              className="h-full rounded-full"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.45 }}
              style={{ background: "linear-gradient(90deg, #2AF5B8, #818CF8)" }}
            />
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {items.map((item, idx) => {
              const detected = idx < scannedCount;
              const scanningNow = idx === scannedCount - 1;
              return (
                <div
                  key={item.label}
                  className={`rounded-xl p-4 border transition-all duration-300 ${
                    scanningNow
                      ? "bg-[#0D1E2E] border-[#2AF5B8]/70 shadow-[0_0_24px_-8px_rgba(42,245,184,0.55)]"
                      : detected
                      ? "bg-white/[0.04] border-[#2AF5B8]/30"
                      : "bg-white/[0.02] border-white/[0.06] opacity-55"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#818CF8] font-bold">
                      {item.tag}
                    </span>
                    <CheckCircle2
                      className={`w-4 h-4 transition-colors ${
                        detected ? "text-[#2AF5B8]" : "text-slate-600"
                      }`}
                    />
                  </div>
                  <div className="text-sm font-bold text-white">{item.label}</div>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{item.finding}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
