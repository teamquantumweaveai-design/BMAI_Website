"use client";

import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "@/lib/motion";
import { STATS } from "@/lib/constants";
import { useTheme } from "@/lib/theme";

interface HeroProps {
  title: string | React.ReactNode;
  subtitle: string;
  showStats?: boolean;
  ctaText?: string;
  ctaHref?: string;
  eyebrow?: string;
  visual?: React.ReactNode;
}

export default function Hero({
  title,
  subtitle,
  showStats = false,
  ctaText = "Book Discovery Call",
  ctaHref = "/contact",
  eyebrow = "BrandMint AI · Kinetic Systems",
  visual,
}: HeroProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-20 px-6 bg-[#05060B] text-white overflow-hidden k-grid-bg border-b border-white/[0.07]">
      {/* Luminous ambient glows matching BrandMintHero3D */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[360px] rounded-full blur-[130px]"
        style={{
          opacity: isLight ? 0.16 : 0.25,
          background: isLight
            ? "radial-gradient(circle, #0ABC8D, transparent 70%)"
            : "radial-gradient(circle, #2AF5B8, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute top-10 right-1/4 w-[480px] h-[340px] rounded-full blur-[130px]"
        style={{
          opacity: isLight ? 0.12 : 0.2,
          background: isLight
            ? "radial-gradient(circle, #3423B8, transparent 70%)"
            : "radial-gradient(circle, #818CF8, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div
          className={`grid grid-cols-1 ${
            visual ? "lg:grid-cols-12 gap-12 items-center" : "text-center max-w-4xl mx-auto"
          }`}
        >
          <motion.div
            variants={staggerContainer(0.1, 0.05)}
            initial="hidden"
            animate="show"
            className={`${
              visual
                ? "lg:col-span-6 items-start text-left"
                : "items-center text-center"
            } flex flex-col gap-5`}
          >
            <motion.div
              variants={fadeIn("up", 0, 0.4)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-[11px] font-mono uppercase tracking-[0.18em] text-[#2AF5B8]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#2AF5B8]" />
              <span>{eyebrow}</span>
            </motion.div>

            <motion.h1
              variants={fadeIn("up", 0.08, 0.5)}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display tracking-tight k-heading leading-[1.06]"
            >
              {title}
            </motion.h1>

            <motion.p
              variants={fadeIn("up", 0.14, 0.5)}
              className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed"
            >
              {subtitle}
            </motion.p>

            <motion.div
              variants={fadeIn("up", 0.2, 0.5)}
              className="flex flex-wrap gap-3 pt-2"
            >
              {ctaHref.startsWith("http") ? (
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2AF5B8] hover:bg-[#52FAD0] text-[#05060B] text-sm font-bold shadow-[0_0_26px_-6px_#2AF5B8] transition-all"
                >
                  <span>{ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              ) : (
                <Link
                  to={ctaHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2AF5B8] hover:bg-[#52FAD0] text-[#05060B] text-sm font-bold shadow-[0_0_26px_-6px_#2AF5B8] transition-all"
                >
                  <span>{ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}

              <Link
                to="/solutions"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white text-sm font-semibold transition-colors"
              >
                Explore Solutions
              </Link>
            </motion.div>

            {showStats && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 mt-4 border-t border-white/10 w-full">
                {STATS.map((stat, i) => (
                  <div key={i} className="flex flex-col gap-0.5">
                    <span className="text-2xl sm:text-3xl font-bold font-display text-white">
                      {stat.value}
                    </span>
                    <span className="text-slate-400 text-[11px] font-mono uppercase tracking-wider">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {visual && <div className="lg:col-span-6">{visual}</div>}
        </div>
      </div>
    </section>
  );
}
