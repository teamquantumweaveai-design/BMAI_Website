"use client";

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  Megaphone,
  MessageSquare,
  ShieldCheck,
  TrendingUp,
  Coins,
  Cpu,
  Rocket,
  Layers,
} from "lucide-react";

import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import KineticFlowPipeline from "@/components/kinetic/KineticFlowPipeline";
import LiveDiagnosticScanner from "@/components/kinetic/LiveDiagnosticScanner";
import LiveAgentSimulator from "@/components/kinetic/LiveAgentSimulator";
import usePageClass from "@/experience/usePageClass";
import { SOLUTIONS_COPY, BUSINESS_MODEL_COPY } from "@/lib/constants";

const EQUATION_STEPS = [
  { num: "01", label: "Marketing", shortTag: "Creatives & SEO", detail: "Targeted digital visibility attracts the right local and online prospects.", metric: "Reach", icon: Megaphone },
  { num: "02", label: "Conversations", shortTag: "WhatsApp & Web", detail: "Instant AI + WhatsApp engagement starts real two-way buyer conversations.", metric: "<2s reply", icon: MessageSquare },
  { num: "03", label: "Trust", shortTag: "Clear messaging", detail: "Consistent answers and timely follow-ups build confidence automatically.", metric: "Verified", icon: ShieldCheck },
  { num: "04", label: "Sales & Cash", shortTag: "Bookings & deals", detail: "Qualified prospects convert smoothly into booked appointments and revenue.", metric: "Cash Flow Now", icon: Coins },
  { num: "05", label: "Systems", shortTag: "CRM & SOPs", detail: "Working flows are turned into repeatable, automated operating pipelines.", metric: "Zero chaos", icon: Cpu },
  { num: "06", label: "Scale", shortTag: "Predictable growth", detail: "Expand across channels without multiplying manual headcount.", metric: "Scale Later", icon: Rocket },
];

const LADDER_STEPS = BUSINESS_MODEL_COPY.ladderSteps.map((step, i) => ({
  num: `0${i + 1}`,
  label: step,
  shortTag: i < 3 ? "Cash Flow Now" : "Scale Later",
  detail: `Stage ${i + 1} of the BrandMint AI Revenue Ladder: ${step}.`,
  metric: i < 3 ? "Immediate ROI" : "Compounding leverage",
  icon: i < 3 ? TrendingUp : Layers,
}));

const VISIBILITY_SCAN_ITEMS = SOLUTIONS_COPY.visibilityServices.slice(0, 6).map((s, i) => ({
  label: s.title,
  finding: s.desc,
  tag: `LAYER 0${i + 1}`,
}));

export default function SolutionsPage() {
  usePageClass("page-kinetic");
  const [selectedPkgIdx, setSelectedPkgIdx] = useState(0);
  const [activeModelTab, setActiveModelTab] = useState<"now" | "scale">("now");

  const activePkg = SOLUTIONS_COPY.packages[selectedPkgIdx] || SOLUTIONS_COPY.packages[0];

  const getPackageWhatsAppUrl = (pkg: {
    title: string;
    price: string;
    desc: string;
    badge: string;
  }) => {
    const text = [
      `Hi BrandMint AI! 👋`,
      ``,
      `I am interested in getting started with the *${pkg.title}* package.`,
      ``,
      `📋 *Package Details:*`,
      `• *Investment / Price:* ${pkg.price}`,
      `• *Tier / Type:* ${pkg.badge}`,
      `• *Overview:* ${pkg.desc}`,
      ``,
      `Could you please share the next steps, timeline, and how we can get started?`,
    ].join("\n");

    return `https://wa.me/919972965677?text=${encodeURIComponent(text)}`;
  };

  return (
    <>
      <Navbar />
      <main className="kinetic-main flex-grow bg-[#05060B] text-[#F4F7FB]">
        <Hero
          eyebrow="Practical Systems · Cash Flow Now"
          title={
            <>
              Practical Solutions <br />
              <span className="k-text-gradient">For Immediate Growth</span>
            </>
          }
          subtitle={SOLUTIONS_COPY.heroSubtitle}
        />

        {/* 1. INTERACTIVE PACKAGE STUDIO (Compact selector instead of 7 text cards) */}
        <section className="py-20 px-6 bg-[#05060B]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#2AF5B8] font-bold">
                  SERVICES &amp; IMPLEMENTATION
                </span>
                <h2 className="text-3xl md:text-4xl font-bold font-display k-heading mt-1">
                  Cash Flow Now Packages
                </h2>
              </div>
              <p className="text-slate-400 text-sm max-w-md">
                Click any package to inspect scope &amp; launch a pre-filled WhatsApp conversation.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Selector List */}
              <div className="lg:col-span-5 flex flex-col gap-2">
                {SOLUTIONS_COPY.packages.map((pkg, idx) => {
                  const active = idx === selectedPkgIdx;
                  return (
                    <button
                      key={pkg.title}
                      type="button"
                      onClick={() => setSelectedPkgIdx(idx)}
                      className={`w-full text-left px-4 py-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                        active
                          ? "bg-[#0F1E2D] border-[#2AF5B8]/70 shadow-[0_0_24px_-10px_#2AF5B8]"
                          : "bg-[#0A0E1A] border-white/[0.08] hover:border-white/20"
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono uppercase text-[#2AF5B8] block">
                          {pkg.badge}
                        </span>
                        <span className="text-sm font-bold text-white truncate block">
                          {pkg.title}
                        </span>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#C7D2FE] shrink-0 px-2.5 py-1 rounded-lg bg-white/[0.05]">
                        {pkg.price}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Package Blueprint Card */}
              <div className="lg:col-span-7 k-panel k-panel-hot rounded-3xl p-6 sm:p-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePkg.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                    className="flex flex-col gap-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="px-3 py-1 rounded-full bg-[#2AF5B8]/15 border border-[#2AF5B8]/40 text-xs font-mono font-bold uppercase text-[#2AF5B8]">
                        {activePkg.badge}
                      </span>
                      <span className="text-3xl font-bold font-display text-white">
                        {activePkg.price}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold font-display k-heading">
                        {activePkg.title}
                      </h3>
                      <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                        {activePkg.desc}
                      </p>
                    </div>

                    {/* Mini Visual Delivery Flow */}
                    <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-[#05070E] border border-white/10">
                      {[
                        { s: "01", t: "Scope & Map" },
                        { s: "02", t: "Build & Connect" },
                        { s: "03", t: "Launch & Measure" },
                      ].map((step) => (
                        <div key={step.s} className="text-center p-2">
                          <span className="text-[10px] font-mono text-[#2AF5B8] block">{step.s}</span>
                          <span className="text-xs font-bold text-white">{step.t}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={getPackageWhatsAppUrl(activePkg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2AF5B8] hover:bg-[#52FAD0] text-[#05060B] text-xs sm:text-sm font-bold shadow-[0_0_24px_-6px_#2AF5B8] transition-all"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Select &amp; Chat on WhatsApp</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                      <Link
                        to={`/contact?package=${encodeURIComponent(activePkg.title)}`}
                        className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white text-xs sm:text-sm font-semibold transition-colors"
                      >
                        <span>Inquire via Web Form</span>
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* 2. MARKETING-FIRST ENGINE — KINETIC FLOW */}
        <section className="py-20 px-6 bg-[#070A13] border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto">
            <KineticFlowPipeline
              eyebrow="MARKETING FIRST · BUSINESS ENGINE"
              title="From Visibility to Scalable Cash Flow"
              subtitle={SOLUTIONS_COPY.philosophyText}
              steps={EQUATION_STEPS}
              simulateLabel="Animate Revenue Engine"
              footerBadge={SOLUTIONS_COPY.equation}
            />
          </div>
        </section>

        {/* 3. DIGITAL VISIBILITY SCANNER */}
        <section className="py-20 px-6 bg-[#05060B] border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto">
            <LiveDiagnosticScanner
              eyebrow="BRAND DISTRIBUTION · LIVE LAYERS"
              title={SOLUTIONS_COPY.visibilityTitle}
              subtitle="Creatives, messaging, SEO, AEO, GEO and Google Business working together as one discovery engine."
              items={VISIBILITY_SCAN_ITEMS}
              ctaLabel="Upgrade Your Visibility"
              ctaHref="/contact"
            />
          </div>
        </section>

        {/* 4. LIVE AUTOMATION SIMULATOR + DEDICATED BANGALORE LINKS */}
        <section className="py-20 px-6 bg-[#070A13] border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto flex flex-col gap-12">
            <LiveAgentSimulator
              eyebrow="WHATSAPP & AI AGENTS · BENGALURU"
              title="See Automation Handle Real Enquiries"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="k-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-4">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#2AF5B8] font-bold">
                  WhatsApp Business Automation · Bengaluru
                </span>
                <h3 className="text-2xl font-bold font-display k-heading">
                  WhatsApp Automation Services in Bangalore
                </h3>
                <p className="text-sm text-slate-400">
                  Lead qualification, automated enquiry handling, CRM &amp; Google Sheets sync, and seamless human handoff.
                </p>
                <Link
                  to="/whatsapp-automation-bangalore/"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#2AF5B8] hover:text-white w-fit"
                >
                  <span>Explore WhatsApp Automation in Bangalore</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="k-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-4">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#818CF8] font-bold">
                  AI Agent Development · Bengaluru
                </span>
                <h3 className="text-2xl font-bold font-display k-heading">
                  AI Agent Development Services in Bangalore
                </h3>
                <p className="text-sm text-slate-400">
                  Customer enquiry handling, qualification, support workflows and clear human escalation.
                </p>
                <Link
                  to="/ai-agents-bangalore/"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#818CF8] hover:text-white w-fit"
                >
                  <span>Explore AI Agents in Bangalore</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 5. STRATEGIC MODEL & REVENUE LADDER */}
        <section className="py-20 px-6 bg-[#05060B] border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto flex flex-col gap-16">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#2AF5B8] font-bold">
                    STRATEGIC MODEL
                  </span>
                  <h2 className="text-3xl font-bold font-display k-heading mt-1">
                    {BUSINESS_MODEL_COPY.title}
                  </h2>
                </div>
                <div className="inline-flex p-1 rounded-xl bg-[#0B101D] border border-white/10 w-fit">
                  <button
                    type="button"
                    onClick={() => setActiveModelTab("now")}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                      activeModelTab === "now" ? "bg-[#2AF5B8] text-[#05060B]" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Division 01 · Cash Flow Now
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveModelTab("scale")}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                      activeModelTab === "scale" ? "bg-[#818CF8] text-[#05060B]" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Division 02 · Scale Later
                  </button>
                </div>
              </div>

              <div className="k-panel rounded-3xl p-6 sm:p-8">
                <h3 className="text-xl font-bold font-display k-heading">
                  {activeModelTab === "now" ? BUSINESS_MODEL_COPY.div1Title : BUSINESS_MODEL_COPY.div2Title}
                </h3>
                <p className="text-sm text-slate-400 mt-1 mb-5">
                  {activeModelTab === "now" ? BUSINESS_MODEL_COPY.div1Desc : BUSINESS_MODEL_COPY.div2Desc}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {(activeModelTab === "now" ? BUSINESS_MODEL_COPY.div1Items : BUSINESS_MODEL_COPY.div2Items).map(
                    (item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs text-slate-200"
                      >
                        {activeModelTab === "now" ? (
                          <CheckCircle2 className="w-4 h-4 text-[#2AF5B8] shrink-0" />
                        ) : (
                          <Sparkles className="w-4 h-4 text-[#818CF8] shrink-0" />
                        )}
                        <span>{item}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>

            <KineticFlowPipeline
              eyebrow="EXPANSION PATHWAY"
              title={BUSINESS_MODEL_COPY.ladderTitle}
              steps={LADDER_STEPS}
              compact
              simulateLabel="Trace Revenue Ladder"
            />

            {/* Helpful Guides */}
            <div className="k-panel rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold font-display k-heading">
                  Helpful Guides for Choosing an AI Solution
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Compare practical options before planning your automation project.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-xs font-semibold">
                <a className="text-[#2AF5B8] hover:underline" href="/ai-agents-vs-workflow-automation/">
                  AI Agents vs Workflow Automation ↗
                </a>
                <a className="text-[#818CF8] hover:underline" href="/ai-voice-agents-small-business/">
                  AI Voice Agents Checklist ↗
                </a>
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
