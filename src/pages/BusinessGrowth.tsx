"use client";

import React from "react";
import {
  Radar,
  Target,
  Cpu,
  BarChart3,
  RefreshCcw,
  Layers,
  Award,
  Zap,
  Compass,
  Lightbulb,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import KineticFlowPipeline from "@/components/kinetic/KineticFlowPipeline";
import LiveDiagnosticScanner from "@/components/kinetic/LiveDiagnosticScanner";
import usePageClass from "@/experience/usePageClass";
import { BUSINESS_GROWTH_COPY, AI_BUSINESS_PARTNER_COPY } from "@/lib/constants";

const APPROACH_ICONS = [Radar, Target, Cpu, BarChart3, RefreshCcw, Layers];

const APPROACH_STEPS = BUSINESS_GROWTH_COPY.steps.map((s, idx) => ({
  num: s.number,
  label: s.title,
  shortTag: s.phase,
  detail: s.desc,
  metric: `Phase 0${idx + 1}`,
  icon: APPROACH_ICONS[idx % APPROACH_ICONS.length],
}));

const JOURNEY_STEPS = BUSINESS_GROWTH_COPY.journeySteps.map((step, idx) => ({
  num: `0${idx + 1}`,
  label: step,
  shortTag: idx < 2 ? "Clarity" : idx < 4 ? "Systems" : "Partnership",
  detail: `Stage ${idx + 1} in the BrandMint AI systemic growth path: ${step}.`,
  metric: `Level 0${idx + 1}`,
  icon: Award,
}));

const MENTORING_ICONS = [Radar, Target, Lightbulb, Compass, Cpu, TrendingUp];
const MENTORING_STEPS = AI_BUSINESS_PARTNER_COPY.mentoringFlowSteps.map((step, idx) => ({
  num: `0${idx + 1}`,
  label: step,
  shortTag: `Step ${idx + 1}`,
  detail: `${AI_BUSINESS_PARTNER_COPY.mentoringFlowTitle} · ${step}`,
  metric: "Founder Layer",
  icon: MENTORING_ICONS[idx % MENTORING_ICONS.length],
}));

const SCAN_ITEMS = [
  { tag: "LEAKAGE", label: "Lost Opportunities", finding: BUSINESS_GROWTH_COPY.scanUncovers[0] },
  { tag: "QUICK WINS", label: "Immediate Fixes", finding: BUSINESS_GROWTH_COPY.scanUncovers[1] },
  { tag: "AI FIT", label: "Tools That Matter", finding: BUSINESS_GROWTH_COPY.scanUncovers[2] },
  { tag: "ROADMAP", label: "Next Best Step", finding: BUSINESS_GROWTH_COPY.scanUncovers[3] },
];

export default function BusinessGrowthPage() {
  usePageClass("page-kinetic");

  return (
    <>
      <Navbar />
      <main className="kinetic-main flex-grow bg-[#05060B] text-[#F4F7FB]">
        <Hero
          eyebrow="Operating Methodology"
          title={
            <>
              Business Growth <br />
              <span className="k-text-gradient">Operating Systems</span>
            </>
          }
          subtitle={BUSINESS_GROWTH_COPY.heroSubtitle}
        />

        {/* 1. 6-STEP METHODOLOGY — ANIMATED PIPELINE */}
        <section className="py-20 px-6 bg-[#05060B]">
          <div className="max-w-7xl mx-auto">
            <KineticFlowPipeline
              eyebrow="OUR 6-STAGE ENGINE"
              title={BUSINESS_GROWTH_COPY.approachTitle}
              subtitle={BUSINESS_GROWTH_COPY.approachDesc}
              steps={APPROACH_STEPS}
              simulateLabel="Run 6-Step Engine"
              footerBadge={BUSINESS_GROWTH_COPY.aiPrinciple}
            />
          </div>
        </section>

        {/* 2. QUANTUM GROWTH SCAN™ — LIVE DIAGNOSTIC RADAR */}
        <section id="scan" className="py-20 px-6 bg-[#070A13] border-t border-white/[0.06] scroll-mt-24">
          <div className="max-w-7xl mx-auto">
            <LiveDiagnosticScanner
              eyebrow="IMMEDIATE DIAGNOSTIC"
              title={BUSINESS_GROWTH_COPY.scanTitle}
              subtitle={BUSINESS_GROWTH_COPY.scanDesc}
              items={SCAN_ITEMS}
              ctaLabel="Book Growth Scan Now"
              ctaHref="/contact"
            />
          </div>
        </section>

        {/* 3. SYSTEMIC GROWTH JOURNEY */}
        <section className="py-20 px-6 bg-[#05060B] border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto">
            <KineticFlowPipeline
              eyebrow="SYSTEMIC PROGRESSION"
              title={BUSINESS_GROWTH_COPY.journeyTitle}
              subtitle="Start with a diagnostic scan and evolve step-by-step into an automated, self-scaling operating system."
              steps={JOURNEY_STEPS}
              compact
              simulateLabel="Trace Growth Journey"
            />
          </div>
        </section>

        {/* 4. AI BUSINESS PARTNER & MENTORING FLOW */}
        <section className="py-20 px-6 bg-[#070A13] border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto flex flex-col gap-12">
            <KineticFlowPipeline
              eyebrow="STRATEGIC ENGAGEMENT · FOUNDER INTELLIGENCE"
              title={AI_BUSINESS_PARTNER_COPY.title}
              subtitle={AI_BUSINESS_PARTNER_COPY.desc}
              steps={MENTORING_STEPS}
              accent="#818CF8"
              secondary="#2AF5B8"
              simulateLabel="Animate Mentoring Flow"
              footerBadge={AI_BUSINESS_PARTNER_COPY.founderLayerDesc}
            />

            {/* Compact Support Chips */}
            <div className="k-panel rounded-2xl p-6">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#2AF5B8] font-bold mb-4">
                <Zap className="w-4 h-4" />
                <span>Core Support Areas Covered</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {AI_BUSINESS_PARTNER_COPY.supportAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-slate-200"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2AF5B8] shrink-0" />
                    <span>{area}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
