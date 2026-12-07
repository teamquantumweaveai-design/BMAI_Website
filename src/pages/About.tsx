"use client";

import React from "react";
import { Link } from "react-router-dom";
import {
  Boxes,
  Network,
  Cpu,
  TrendingUp,
  CheckCircle2,
  Layers,
  Shield,
  Zap,
  RefreshCcw,
  ArrowRight,
} from "lucide-react";

import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import ChaosToSystemVisualizer from "@/components/kinetic/ChaosToSystemVisualizer";
import KineticFlowPipeline from "@/components/kinetic/KineticFlowPipeline";
import usePageClass from "@/experience/usePageClass";
import { ABOUT_COPY, BELIEF_COPY, WHY_BRANDMINT_COPY, WHAT_WE_DO } from "@/lib/constants";

const PILLAR_ICONS = [CheckCircle2, Layers, Shield, Zap, Cpu, TrendingUp, RefreshCcw];
const WHY_STEPS = WHY_BRANDMINT_COPY.pillars.slice(0, 6).map((p, i) => ({
  num: `0${i + 1}`,
  label: p.title,
  shortTag: `Principle 0${i + 1}`,
  detail: p.desc,
  metric: "Core Standard",
  icon: PILLAR_ICONS[i % PILLAR_ICONS.length],
}));

const CAP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Boxes,
  Network,
  Cpu,
  TrendingUp,
};

export default function AboutPage() {
  usePageClass("page-kinetic");

  return (
    <>
      <Navbar />
      <main className="kinetic-main flex-grow bg-[#05060B] text-[#F4F7FB]">
        <Hero
          eyebrow="Our Identity · Bengaluru"
          title={
            <>
              Architecting Systems <br />
              <span className="k-text-gradient">Over More Tools</span>
            </>
          }
          subtitle={ABOUT_COPY.whoWeAre}
        />

        {/* 1. VISUAL MISSION / VISION + CHAOS-TO-SYSTEM */}
        <section className="py-20 px-6 bg-[#05060B]">
          <div className="max-w-7xl mx-auto flex flex-col gap-14">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="k-panel rounded-2xl p-7">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#2AF5B8] font-bold">
                  {ABOUT_COPY.missionTitle}
                </span>
                <h2 className="text-2xl font-bold font-display k-heading mt-2">
                  Clarity. Action. Growth.
                </h2>
                <p className="text-slate-300 text-sm mt-2 leading-relaxed">
                  {ABOUT_COPY.missionDesc}
                </p>
              </div>
              <div className="k-panel rounded-2xl p-7">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#818CF8] font-bold">
                  {ABOUT_COPY.visionTitle}
                </span>
                <h2 className="text-2xl font-bold font-display k-heading mt-2">
                  Decade-Scale Value
                </h2>
                <p className="text-slate-300 text-sm mt-2 leading-relaxed">
                  {ABOUT_COPY.visionDesc}
                </p>
              </div>
            </div>

            <ChaosToSystemVisualizer
              title="Systems Before More Tools"
              subtitle={BELIEF_COPY.simpleBelief.quote}
            />
          </div>
        </section>

        {/* 2. FUNCTIONAL DIVISIONS */}
        <section className="py-20 px-6 bg-[#070A13] border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#2AF5B8] font-bold">
                FUNCTIONAL DIVISIONS
              </span>
              <h2 className="text-3xl font-bold font-display k-heading mt-1">
                {WHAT_WE_DO.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {WHAT_WE_DO.services.map((srv, idx) => {
                const Icon = CAP_ICONS[srv.icon] || Cpu;
                return (
                  <div key={srv.id} className="k-panel rounded-2xl p-6 flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-[#2AF5B8]/10 border border-[#2AF5B8]/30 flex items-center justify-center text-[#2AF5B8]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono text-slate-500">0{idx + 1}</span>
                    </div>
                    <h3 className="text-lg font-bold font-display k-heading">{srv.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{srv.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. WHY BRANDMINT AI — KINETIC OPERATING PRINCIPLES */}
        <section className="py-20 px-6 bg-[#05060B] border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto flex flex-col gap-12">
            <KineticFlowPipeline
              eyebrow="FOUNDATIONAL PRINCIPLES"
              title={WHY_BRANDMINT_COPY.title}
              subtitle={WHY_BRANDMINT_COPY.promise}
              steps={WHY_STEPS}
              simulateLabel="Cycle Principles"
            />

            {/* SEO Internal Service Links */}
            <div className="k-panel rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl font-bold font-display k-heading">
                  Explore Our AI Automation Services
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Practical WhatsApp automation and AI agents built for Bangalore teams.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  to="/whatsapp-automation-bangalore"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-bold text-white transition-colors"
                >
                  <span>WhatsApp Automation</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#2AF5B8]" />
                </Link>
                <Link
                  to="/ai-agents-bangalore"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-bold text-white transition-colors"
                >
                  <span>AI Agents in Bangalore</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#818CF8]" />
                </Link>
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
