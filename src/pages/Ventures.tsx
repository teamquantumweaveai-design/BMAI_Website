"use client";

import React from "react";
import { Link } from "react-router-dom";
import {
  Network,
  ArrowRight,
  Cpu,
  Layers,
  Sparkles,
  BookOpen,
  Rocket,
  Boxes,
} from "lucide-react";

import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import KineticFlowPipeline from "@/components/kinetic/KineticFlowPipeline";
import QuantumWeaveFilm from "@/experience/QuantumWeaveFilm";
import usePageClass from "@/experience/usePageClass";
import { VENTURES_COPY, WHAT_WE_ARE_BUILDING_COPY } from "@/lib/constants";

const INCUBATOR_ICONS = [Network, Layers, Cpu, Sparkles, BookOpen, Boxes, Rocket];
const INCUBATOR_STEPS = WHAT_WE_ARE_BUILDING_COPY.items.slice(0, 6).map((item, i) => ({
  num: `0${i + 1}`,
  label: item,
  shortTag: i < 3 ? "Core Infrastructure" : "Long-Term IP",
  detail: `Incubated capability layer: ${item} — ${WHAT_WE_ARE_BUILDING_COPY.directionDesc}`,
  metric: "Venture Studio",
  icon: INCUBATOR_ICONS[i % INCUBATOR_ICONS.length],
}));

export default function VenturesPage() {
  usePageClass("page-kinetic");

  return (
    <>
      <Navbar />
      <main className="kinetic-main flex-grow bg-[#05060B] text-[#F4F7FB]">
        <Hero
          eyebrow="Venture Studio · Beyond Services"
          title={
            <>
              BrandMint AI <br />
              <span className="k-text-gradient">Venture Holdings</span>
            </>
          }
          subtitle={VENTURES_COPY.heroSubtitle}
        />

        {/* 1. ACTIVE VENTURE SHOWCASE */}
        <section className="py-20 px-6 bg-[#05060B]">
          <div className="max-w-7xl mx-auto flex flex-col gap-10">
            {VENTURES_COPY.ventures.map((venture, idx) => (
              <div
                key={idx}
                className="k-panel rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
              >
                <div className="lg:col-span-5 flex flex-col gap-5">
                  <div className="inline-flex items-center gap-2 w-fit px-3 py-1 rounded-full bg-[#2AF5B8]/10 border border-[#2AF5B8]/30 text-[11px] font-mono uppercase text-[#2AF5B8] font-bold">
                    <span className="w-2 h-2 rounded-full bg-[#2AF5B8]" />
                    ACTIVE VENTURE · v2.4
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold font-display k-heading">
                    {venture.name}
                  </h2>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#818CF8] font-semibold">
                    {venture.tagline}
                  </p>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {venture.description}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      to="/quantum-weave"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2AF5B8] hover:bg-[#52FAD0] text-[#05060B] text-xs sm:text-sm font-bold shadow-[0_0_24px_-6px_#2AF5B8] transition-all"
                    >
                      <span>Inspect Visual Architecture</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a
                      href={venture.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <span>{venture.ctaText} ↗</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <QuantumWeaveFilm label="Animation: Quantum Weave ecosystem hub connecting buyers, communities, creators, suppliers and manufacturers." />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. INCUBATOR PIPELINE */}
        <section className="py-20 px-6 bg-[#070A13] border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto">
            <KineticFlowPipeline
              eyebrow="INCUBATOR PIPELINE"
              title={WHAT_WE_ARE_BUILDING_COPY.title}
              subtitle={WHAT_WE_ARE_BUILDING_COPY.subtitle}
              steps={INCUBATOR_STEPS}
              simulateLabel="Trace Venture Stack"
              footerBadge={WHAT_WE_ARE_BUILDING_COPY.simpleBelief}
            />
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
