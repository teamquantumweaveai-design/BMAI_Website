"use client";

import React from "react";
import {
  Compass,
  Sparkles,
  Network,
  ShoppingBag,
  Package,
  Eye,
  CheckCircle2,
  ShieldCheck,
  Factory,
  Cpu,
  Truck,
  GraduationCap,
  Target,
  TrendingUp,
  ExternalLink,
} from "lucide-react";

import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import KineticFlowPipeline from "@/components/kinetic/KineticFlowPipeline";
import QuantumWeaveFilm from "@/experience/QuantumWeaveFilm";
import usePageClass from "@/experience/usePageClass";
import { QUANTUM_WEAVE_COPY } from "@/lib/constants";

const COMMERCE_ICONS = [Compass, Sparkles, Network, ShoppingBag];
const COMMERCE_STEPS = QUANTUM_WEAVE_COPY.commerceFlow.map((step, i) => ({
  num: `0${i + 1}`,
  label: step,
  shortTag: QUANTUM_WEAVE_COPY.capabilities[i] || "AI-assisted",
  detail: `${step} — ${QUANTUM_WEAVE_COPY.capabilities[i] || QUANTUM_WEAVE_COPY.commerceDesc}`,
  metric: "Community Commerce",
  icon: COMMERCE_ICONS[i % COMMERCE_ICONS.length],
}));

const MFG_ICONS = [Package, Eye, CheckCircle2, ShieldCheck, Factory, Cpu, Truck];
const MFG_STEPS = QUANTUM_WEAVE_COPY.mfgWorkflow.map((step, i) => ({
  num: `0${i + 1}`,
  label: step,
  shortTag: QUANTUM_WEAVE_COPY.mfgEngine[i % QUANTUM_WEAVE_COPY.mfgEngine.length],
  detail: `Automated Manufacturing Network stage ${i + 1}: ${step}. Powered by ${QUANTUM_WEAVE_COPY.mfgEngine[i % QUANTUM_WEAVE_COPY.mfgEngine.length]}.`,
  metric: "Industrial AI",
  icon: MFG_ICONS[i % MFG_ICONS.length],
}));

const EDU_ICONS = [GraduationCap, Sparkles, Target, CheckCircle2, TrendingUp, ShieldCheck];
const EDU_STEPS = QUANTUM_WEAVE_COPY.eduJourney.map((step, i) => ({
  num: `0${i + 1}`,
  label: step,
  shortTag: "JobMatrix × QW",
  detail: `AI-enabled student placement stage ${i + 1}: ${step}.`,
  metric: "Placement Flow",
  icon: EDU_ICONS[i % EDU_ICONS.length],
}));

export default function QuantumWeavePage() {
  usePageClass("page-kinetic");

  return (
    <>
      <Navbar />
      <main className="kinetic-main flex-grow bg-[#05060B] text-[#F4F7FB]">
        <Hero
          eyebrow="Core Incubated Venture"
          title={
            <>
              The Quantum-Weave <br />
              <span className="k-text-gradient">Integration Engine</span>
            </>
          }
          subtitle={QUANTUM_WEAVE_COPY.positioning}
          ctaText="Visit QuantumWeave.io ↗"
          ctaHref="https://quantumweaveai.io/"
          visual={
            <div className="w-full">
              <QuantumWeaveFilm label="Animation: one order travels round the Quantum Weave network, from communities to institutions, creators, suppliers, manufacturers and buyers." />
            </div>
          }
        />

        {/* Quick Live Platform Strip */}
        <div className="px-6 py-5 bg-[#070A13] border-b border-white/[0.06]">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {QUANTUM_WEAVE_COPY.focus.map((item) => (
                <span
                  key={item}
                  className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
            <a
              href="https://quantumweaveai.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#2AF5B8] hover:text-white"
            >
              <span>quantumweaveai.io</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* 1. COMMUNITY COMMERCE PIPELINE */}
        <section className="py-20 px-6 bg-[#05060B]">
          <div className="max-w-7xl mx-auto">
            <KineticFlowPipeline
              eyebrow="ECOSYSTEM INFRASTRUCTURE"
              title={QUANTUM_WEAVE_COPY.commerceTitle}
              subtitle={QUANTUM_WEAVE_COPY.commerceDesc}
              steps={COMMERCE_STEPS}
              simulateLabel="Run Commerce Flow"
              footerBadge={QUANTUM_WEAVE_COPY.pilotPhilosophyDesc}
            />
          </div>
        </section>

        {/* 2. MANUFACTURING INTELLIGENCE 7-STEP PIPELINE */}
        <section className="py-20 px-6 bg-[#070A13] border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto">
            <KineticFlowPipeline
              eyebrow="INDUSTRIAL SYSTEMS · AI ROUTING"
              title={QUANTUM_WEAVE_COPY.mfgTitle}
              subtitle={QUANTUM_WEAVE_COPY.mfgDesc}
              steps={MFG_STEPS}
              accent="#818CF8"
              secondary="#2AF5B8"
              simulateLabel="Simulate Factory Order"
              footerBadge={`AI Engines: ${QUANTUM_WEAVE_COPY.mfgEngine.join(" · ")}`}
            />
          </div>
        </section>

        {/* 3. EDUCATION & PLACEMENT PIPELINE */}
        <section className="py-20 px-6 bg-[#05060B] border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto">
            <KineticFlowPipeline
              eyebrow="ACADEMIC NETWORKS · JOBMATRIX"
              title={QUANTUM_WEAVE_COPY.eduTitle}
              subtitle={QUANTUM_WEAVE_COPY.eduDesc}
              steps={EDU_STEPS}
              simulateLabel="Simulate Placement Path"
            />
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
