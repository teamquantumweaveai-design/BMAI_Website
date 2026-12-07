"use client";

import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Cpu,
  Users,
  Rocket,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import KineticFlowPipeline from "@/components/kinetic/KineticFlowPipeline";
import usePageClass from "@/experience/usePageClass";
import { ACADEMY_COPY } from "@/lib/constants";

const LADDER_ICONS = [BookOpen, Cpu, Users, Sparkles, Rocket];
const LADDER_STEPS = ACADEMY_COPY.ladderSteps.map((step, i) => ({
  num: `0${i + 1}`,
  label: step,
  shortTag: ACADEMY_COPY.philosophyFlow[Math.min(i, ACADEMY_COPY.philosophyFlow.length - 1)],
  detail: `Progression stage ${i + 1}: grow into a capable ${step} through hands-on systems implementation.`,
  metric: `Tier 0${i + 1}`,
  icon: LADDER_ICONS[i % LADDER_ICONS.length],
}));

const DAY_ICONS = [BookOpen, Sparkles, Cpu, CheckCircle2, TrendingUp];
const MODEL_STEPS = ACADEMY_COPY.modelStages.map((s, i) => ({
  num: `0${i + 1}`,
  label: s.stage,
  shortTag: ["Foundations", "Lead Gen", "AI + WhatsApp", "Live Build", "Scale & Income"][i],
  detail: s.desc,
  metric: `${(i + 1) * 20}% Complete`,
  icon: DAY_ICONS[i % DAY_ICONS.length],
}));

export default function AcademyPage() {
  usePageClass("page-kinetic");

  return (
    <>
      <Navbar />
      <main className="kinetic-main flex-grow bg-[#05060B] text-[#F4F7FB]">
        <Hero
          eyebrow="Learn · Apply · Teach · Lead"
          title={
            <>
              BrandMint AI <br />
              <span className="k-text-gradient">Academy &amp; Community</span>
            </>
          }
          subtitle={ACADEMY_COPY.heroSubtitle}
        />

        {/* 1. LEARNING LADDER PIPELINE */}
        <section className="py-20 px-6 bg-[#05060B]">
          <div className="max-w-7xl mx-auto">
            <KineticFlowPipeline
              eyebrow="ROLE PROGRESSION"
              title={ACADEMY_COPY.ladderTitle}
              subtitle={ACADEMY_COPY.philosophyDesc}
              steps={LADDER_STEPS}
              simulateLabel="Trace Learning Ladder"
              footerBadge={`Creed: ${ACADEMY_COPY.philosophyFlow.join(" → ")}`}
            />
          </div>
        </section>

        {/* 2. 100-DAY TRANSFORMATION PIPELINE */}
        <section className="py-20 px-6 bg-[#070A13] border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto">
            <KineticFlowPipeline
              eyebrow="HANDS-ON INTENSIVE"
              title={ACADEMY_COPY.modelTitle}
              subtitle="Watch how participants move from clarity to deploying live AI & WhatsApp client systems in 100 days."
              steps={MODEL_STEPS}
              accent="#818CF8"
              secondary="#2AF5B8"
              simulateLabel="Run 100-Day Timeline"
            />
          </div>
        </section>

        {/* 3. GROWTH CIRCLE */}
        <section id="growth-circle" className="py-20 px-6 bg-[#05060B] border-t border-white/[0.06] scroll-mt-24">
          <div className="max-w-4xl mx-auto">
            <div className="k-panel rounded-3xl p-8 sm:p-12 text-center flex flex-col items-center gap-5">
              <div className="w-12 h-12 rounded-2xl bg-[#2AF5B8]/15 border border-[#2AF5B8]/40 flex items-center justify-center text-[#2AF5B8]">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#2AF5B8] font-bold">
                COMMUNITY LAYER
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-display k-heading">
                {ACADEMY_COPY.circleTitle}
              </h2>
              <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
                {ACADEMY_COPY.circleDesc}
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#2AF5B8] hover:bg-[#52FAD0] text-[#05060B] text-sm font-bold shadow-[0_0_24px_-6px_#2AF5B8] transition-all mt-2"
              >
                <span>Request Growth Circle Invite</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
