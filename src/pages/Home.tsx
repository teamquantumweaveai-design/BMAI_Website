"use client";

import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, Plus, X, Zap } from "lucide-react";

import AmaterasuChrome from "@/components/amaterasu/AmaterasuChrome";
import { HeroSculptureCanvas, SCurveDivider } from "@/components/amaterasu/AmaterasuAtmosphere";
import { useAmaterasuTransition } from "@/components/amaterasu/AmaterasuTransition";
import BrandMintHero3D from "@/components/hero/BrandMintHero3D";
import usePageClass from "@/experience/usePageClass";
import {
  BUSINESS_GROWTH_COPY,
  CONTACT_COPY,
  HOME_COPY,
  QUANTUM_WEAVE_COPY,
  SOLUTIONS_COPY,
  WHO_WE_SERVE_COPY,
} from "@/lib/constants";

/* ============================================================================
   DATA FOR THE 7 AMATERASU-INSPIRED BRANDMINT CHAPTERS
   ============================================================================ */

const VISION_STAGES = [
  {
    num: "00",
    eyebrow: "CONNECTED BUSINESS SYSTEM",
    headline: "One live pipeline from first enquiry to clear owner reports.",
    caption: "Scroll to glide step by step through each station.",
  },
  {
    num: "01",
    eyebrow: "UNIFIED ENQUIRY INTAKE",
    headline: "Every enquiry arrives in one calm place.",
    caption: "WhatsApp, website forms and Meta Ads flow into a single live stream — zero lost chats.",
  },
  {
    num: "02",
    eyebrow: "INSTANT AI AGENT & CRM",
    headline: "Intelligent replies in seconds, records saved automatically.",
    caption: "Your AI agent answers accurately, captures details in your CRM, and notifies the right person.",
  },
  {
    num: "03",
    eyebrow: "ON-TIME FOLLOW-UPS & BOOKING",
    headline: "Reminders & appointments happen without manual chasing.",
    caption: "Automated follow-ups keep prospects warm and lock confirmed consultations onto your calendar.",
  },
  {
    num: "04",
    eyebrow: "OWNER CLARITY & SCALE",
    headline: "See exactly what is working in real time.",
    caption: "Live enquiries, bookings and completed work in one clear dashboard so you know what to scale next.",
  },
];

const TRIANGLE_PILLARS = [
  {
    id: "whatsapp",
    num: "1",
    shortTitle: "WhatsApp & Lead\nAutomation",
    eyebrow: "WHATSAPP BUSINESS SYSTEMS",
    title: "Turn WhatsApp enquiries into booked appointments automatically.",
    summary:
      "Capture every WhatsApp, website and Meta Ads lead into one guided journey — instant replies, lead qualification, CRM/Sheets sync, and warm human handoff.",
    highlights: [
      "Instant 24/7 enquiry handling & qualification",
      "Direct CRM & Google Sheets synchronization",
      "Permitted appointment & order updates",
      "Seamless escalation to your sales team",
    ],
    priceTag: "Custom Scope · Bengaluru",
    primaryCta: { label: "Explore WhatsApp Automation", href: "/whatsapp-automation-bangalore" },
    whatsappText: "Hi BrandMint AI! I'd like to see a WhatsApp automation demo for my business.",
  },
  {
    id: "agents",
    num: "2",
    shortTitle: "AI Voice &\nSupport Agents",
    eyebrow: "AUTONOMOUS AI AGENTS",
    title: "Practical AI voice and chat agents built around your operations.",
    summary:
      "Answer calls and routine questions in English, Hindi, or Kannada, qualify leads with clear guardrails, and route high-value conversations directly to your team.",
    highlights: [
      "AI Voice Agents for inbound & callback enquiries",
      "Customer support triage with strict knowledge guardrails",
      "Automated calendar availability & consultation booking",
      "Clear human oversight for sensitive exceptions",
    ],
    priceTag: "Custom Build · Fast Deployment",
    primaryCta: { label: "Explore AI Agents", href: "/ai-agents-bangalore/" },
    whatsappText: "Hi BrandMint AI! I'd like to explore an AI Voice or Support Agent for our team.",
  },
  {
    id: "growth",
    num: "3",
    shortTitle: "Growth Scan &\nOperating Systems",
    eyebrow: "CASH FLOW NOW → SCALE LATER",
    title: "Start with clarity. Build repeatable operating systems.",
    summary:
      "Begin with a complimentary Quantum Growth Scan™ or ₹999 Growth Consultation to uncover bottlenecks, then deploy practical AI & marketing systems that compound.",
    highlights: [
      "Quantum Growth Scan™ — Complimentary bottleneck audit",
      "Growth Consultation — ₹999 focused 1-on-1 roadmap",
      "AI & Digital Growth Package — ₹9,999 foundations",
      "Business AI & Automation Setup — ₹14,999 full core setup",
    ],
    priceTag: "From ₹999 · Structured Packages",
    primaryCta: { label: "Explore All Solutions", href: "/solutions" },
    whatsappText: "Hi BrandMint AI! I'd like to start with a Quantum Growth Scan or Growth Consultation.",
  },
];

const CLIENT_LOGOS = [
  { file: "tag.png", name: "TAG", height: 28 },
  { file: "custom-teamwear.png", name: "Custom Teamwear", height: 34 },
  { file: "minibe.png", name: "Minibé Indiranagar", height: 26 },
  { file: "bluewaters.svg", name: "Bluewater Adventure Sports", height: 36 },
  { file: "shree-krishna-gaana-nilaya.png", name: "Shree Krishna Gaana Nilaya", height: 42 },
];

export default function Home() {
  usePageClass("page-amaterasu");
  const { navigateWithBloom } = useAmaterasuTransition();

  const [scrollProgress, setScrollProgress] = useState(0);
  const [chapterLabel, setChapterLabel] = useState("VISION");
  const [isLightHeader, setIsLightHeader] = useState(false);

  // Chapter 2 Vision Portal state (100% manual scroll-driven entry & symmetric exit)
  const visionTrackRef = useRef<HTMLDivElement | null>(null);
  const [portalProgress, setPortalProgress] = useState(0); // 0 -> 1 across Chapter 2

  // Chapter 3 Triangle Pyramid Drawer + Architectural Assembly on Scroll
  const [activeTriangle, setActiveTriangle] = useState<number>(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const programsRef = useRef<HTMLDivElement | null>(null);

  // Lock background page scroll (and pause Lenis) while the pillar drawer is open,
  // and allow closing with Escape.
  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  // Chapter 4 Active Principle (1..6)
  const principleRefs = useRef<(HTMLElement | null)[]>([]);
  const [activePrinciple, setActivePrinciple] = useState(0);

  // Chapter 5 3D Perspective Stories
  const [storyIdx, setStoryIdx] = useState(0);

  // Section refs for header polarity detection
  const techSectionRef = useRef<HTMLElement | null>(null);
  const principlesSectionRef = useRef<HTMLElement | null>(null);
  const storiesSectionRef = useRef<HTMLElement | null>(null);
  const spotlightSectionRef = useRef<HTMLElement | null>(null);
  const footerSectionRef = useRef<HTMLElement | null>(null);

  // Pointer-reactive CSS variables (--app-deg, --app-x, --app-y) just like amaterasu.ai
  useEffect(() => {
    const root = document.documentElement;
    const onPointer = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(1, window.innerWidth);
      const ny = e.clientY / Math.max(1, window.innerHeight);
      const deg = 112 + (nx - 0.5) * 38 + (ny - 0.5) * 18;
      root.style.setProperty("--app-deg", `${deg.toFixed(1)}deg`);
      root.style.setProperty("--app-x", `${(nx * 100).toFixed(1)}%`);
      root.style.setProperty("--app-y", `${(ny * 100).toFixed(1)}%`);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => window.removeEventListener("pointermove", onPointer);
  }, []);

  // Scroll choreography: global progress, manual iris portal, chapter label, header polarity, principle glow
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const p = Math.max(0, Math.min(1, y / maxScroll));
        document.documentElement.style.setProperty("--app-scroll", p.toFixed(4));
        setScrollProgress(p);

        // Chapter 2 Vision Portal scroll progress (purely manual scroll-driven)
        let vProg = 0;
        const vt = visionTrackRef.current;
        if (vt) {
          const r = vt.getBoundingClientRect();
          const travel = Math.max(1, vt.offsetHeight - window.innerHeight);
          vProg = Math.max(0, Math.min(1, -r.top / travel));
          setPortalProgress(vProg);
        }

        // Chapter 3 Architectural Assembly progress (0 -> 1 as pyramid enters and locks at center)
        const progEl = programsRef.current;
        if (progEl) {
          const pr = progEl.getBoundingClientRect();
          const vh = window.innerHeight;
          const raw = Math.max(0, Math.min(1, (vh * 0.92 - pr.top) / (vh * 0.56)));
          const eased = 1 - Math.pow(1 - raw, 3);
          progEl.style.setProperty("--asm", eased.toFixed(4));
          progEl.style.setProperty("--asm-rem", (1 - eased).toFixed(4));
        }

        // Determine active section + light/dark header polarity
        const probeY = window.innerHeight * 0.25;
        const inEl = (el: HTMLElement | null) => {
          if (!el) return false;
          const r = el.getBoundingClientRect();
          return r.top <= probeY && r.bottom > probeY;
        };

        if (inEl(footerSectionRef.current)) {
          setChapterLabel("CONNECT");
          setIsLightHeader(false);
        } else if (inEl(spotlightSectionRef.current)) {
          setChapterLabel("QUANTUM WEAVE");
          setIsLightHeader(true);
        } else if (inEl(storiesSectionRef.current)) {
          setChapterLabel("PERSPECTIVES");
          setIsLightHeader(false);
        } else if (inEl(principlesSectionRef.current)) {
          setChapterLabel("6 PRINCIPLES");
          setIsLightHeader(false);
        } else if (inEl(techSectionRef.current)) {
          setChapterLabel("SYSTEMS");
          setIsLightHeader(true);
        } else if (vt && vt.getBoundingClientRect().top <= probeY && vt.getBoundingClientRect().bottom > probeY) {
          setChapterLabel("PROCESS");
          // Both the white iris portal and the Pearl Studio 3D stage use dark indigo HUD ink
          setIsLightHeader(true);
        } else {
          setChapterLabel("VISION");
          setIsLightHeader(false);
        }

        // Chapter 4 active principle nearest viewport center
        const midY = window.innerHeight * 0.48;
        let closestIdx = 0;
        let closestDist = Infinity;
        principleRefs.current.forEach((el, idx) => {
          if (!el) return;
          const r = el.getBoundingClientRect();
          const dist = Math.abs(r.top + r.height / 2 - midY);
          if (dist < closestDist) {
            closestDist = dist;
            closestIdx = idx;
          }
        });
        setActivePrinciple(closestIdx);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // 100% manual scroll-driven choreography for Chapter 2:
  //   0.00 -> 0.10 : clean reading pause on "THE SHIFT" (iris stays closed)
  //   0.10 -> 0.28 : circular iris opens 0% -> 102% smoothly with manual scroll (and closes identically on scroll up)
  //   0.28 -> 0.34 : full-screen 00 Full System panorama showcase
  //   0.34 -> 0.41 : next scroll transitions directly into 01 WhatsApp Enquiry
  //   0.41 -> 1.00 : smooth progression across 01 -> 02 -> 03 -> 04
  const IRIS_START = 0.10;
  const IRIS_END = 0.28;
  const FULL_HOLD_END = 0.34;
  const STAGE1_END = 0.41;

  const irisT = Math.max(0, Math.min(1, (portalProgress - IRIS_START) / (IRIS_END - IRIS_START)));
  const irisRadius = irisT * 102;

  let machineProgress = 0;
  if (portalProgress > FULL_HOLD_END) {
    if (portalProgress <= STAGE1_END) {
      machineProgress =
        ((portalProgress - FULL_HOLD_END) / (STAGE1_END - FULL_HOLD_END)) * 0.25;
    } else {
      machineProgress =
        0.25 + ((portalProgress - STAGE1_END) / (1 - STAGE1_END)) * 0.75;
    }
  }
  machineProgress = Math.max(0, Math.min(1, machineProgress));

  const activeVisionStage = Math.min(
    VISION_STAGES.length - 1,
    Math.max(0, Math.round(machineProgress * 4))
  );
  const currentVision = VISION_STAGES[activeVisionStage];
  const selectedPillar = TRIANGLE_PILLARS[activeTriangle] || TRIANGLE_PILLARS[0];

  const jumpToVisionChapter = (chapterIdx: number) => {
    const vt = visionTrackRef.current;
    if (!vt) return;
    const top = vt.getBoundingClientRect().top + window.scrollY;
    const travel = Math.max(1, vt.offsetHeight - window.innerHeight);
    const targetTrackProgress =
      chapterIdx === 0
        ? 0.30
        : chapterIdx === 1
        ? STAGE1_END
        : Math.min(0.99, STAGE1_END + ((chapterIdx - 1) / 3) * (1 - STAGE1_END));
    window.scrollTo({
      top: top + travel * targetTrackProgress,
      behavior: "smooth",
    });
  };

  return (
    <div className="ama-root relative w-full min-h-screen">
      {/* Persistent Minimal Amaterasu HUD */}
      <AmaterasuChrome
        chapterLabel={chapterLabel}
        isLightHeader={isLightHeader}
        scrollProgress={scrollProgress}
        onOpen3DMachine={() => jumpToVisionChapter(0)}
      />

      <main>
        {/* ====================================================================
            CHAPTER 1 — ATMOSPHERIC FULL-VIEWPORT HERO
           ==================================================================== */}
        <section className="ama-hero" aria-label="BrandMint AI Hero">
          <HeroSculptureCanvas />
          <SCurveDivider />

          {/* Mobile readability scrim so typography & CTA pop crisply over hero artwork */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[5] lg:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(2, 11, 76, 0.56) 0%, rgba(2, 11, 76, 0.22) 38%, rgba(2, 11, 76, 0.78) 72%, rgba(2, 11, 76, 0.94) 100%)",
            }}
          />

          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-10 min-h-screen lg:min-h-0 flex flex-col justify-end lg:block pt-24 pb-28 lg:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8">
              {/* Left Column: Cleanly spaced left of the portrait with zero overlap */}
              <div className="lg:col-span-5 lg:col-start-1 lg:pr-12 xl:pr-16 text-left lg:text-right flex flex-col items-start lg:items-end gap-5 sm:gap-7">
                <h1
                  className="text-[38px] sm:text-[52px] lg:text-[56px] xl:text-[64px] font-light leading-[1.06] tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(2,11,76,0.55)]"
                  style={{ fontFamily: "var(--ama-font-display)" }}
                >
                  Building
                  <br />
                  systems that help
                  <br />
                  people grow.
                </h1>

                <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                  <button
                    type="button"
                    onClick={() => navigateWithBloom("/journey")}
                    className="ama-pill-btn"
                  >
                    <span className="ama-dot" />
                    <span>START YOUR JOURNEY</span>
                  </button>
                </div>
              </div>

              {/* Right Bottom Positioning Blurb */}
              <div className="lg:col-span-3 lg:col-start-10 lg:self-end lg:mt-64">
                <p className="text-[14px] lg:text-[13.5px] leading-[1.65] text-white/90 font-light text-left max-w-sm lg:max-w-[250px] ml-0 lg:ml-auto">
                  BrandMint AI is a systems &amp; AI automation studio in Bengaluru building practical workflows, AI agents, and connected ventures.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            CHAPTER 2 — IRIS PORTAL → LIVE SCROLL-CHOREOGRAPHED 3D 4-STATION MACHINE
           ==================================================================== */}
        <section
          id="focus"
          ref={visionTrackRef}
          className="ama-vision-track"
          style={{ height: "340vh", background: "#F4F7FC" }}
        >
          <div className="ama-vision-sticky" style={{ background: "#F4F7FC" }}>
            {/* Full-Viewport Live 3D Kinetic Pipeline Machine (Scroll-Driven Step-by-Step) */}
            <div className="absolute inset-0 w-full h-full">
              <BrandMintHero3D
                scrollChoreography={false}
                height="100%"
                showControls={false}
                theme="light"
                externalProgress={machineProgress}
                onJumpChapter={jumpToVisionChapter}
              />
            </div>

            {/* Subtle Top Stage Banner Synced to Active 3D Camera Chapter (00 → 04) */}
            <div
              className="ama-vision-banner pointer-events-none absolute top-[58px] sm:top-[62px] left-0 right-0 z-20 px-6 flex justify-center transition-opacity duration-300"
              style={{ opacity: irisT >= 0.85 ? 1 : 0 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentVision.num}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28 }}
                  className="max-w-2xl text-center px-4 py-2 rounded-2xl bg-white/85 backdrop-blur-md border border-[#1b2978]/10 shadow-[0_12px_32px_-16px_rgba(27,41,120,0.22)]"
                >
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#3423b8] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0abc8d]" />
                    <span>
                      {currentVision.num} · {currentVision.eyebrow}
                    </span>
                  </div>
                  <h2
                    className="text-base sm:text-xl font-normal leading-snug tracking-[-0.02em] mt-0.5"
                    style={{ fontFamily: "var(--ama-font-display)", color: "#14233F" }}
                  >
                    {currentVision.headline}
                  </h2>
                  <p className="text-[11px] text-[#52637A] mt-0.5 hidden sm:block">
                    {currentVision.caption}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* White Iris Portal Overlay (Expands/contracts symmetrically 0% <-> 102% on entry/exit) */}
            {irisRadius < 101 && (
              <div
                className="ama-portal-mask"
                style={{
                  WebkitMaskImage: `radial-gradient(circle at 50% 50%, transparent ${irisRadius}%, #000 ${irisRadius + 0.5}%)`,
                  maskImage: `radial-gradient(circle at 50% 50%, transparent ${irisRadius}%, #000 ${irisRadius + 0.5}%)`,
                }}
              >
                <span className="ama-eyebrow text-[#1b2978] mb-5">
                  <i />
                  <span>THE SHIFT</span>
                </span>
                <h2
                  className="text-3xl sm:text-5xl lg:text-6xl font-light max-w-3xl leading-[1.1] tracking-[-0.03em]"
                  style={{ fontFamily: "var(--ama-font-display)", color: "#1b2978" }}
                >
                  Businesses don&apos;t need more tools.
                  <br />
                  They need connected systems.
                </h2>
              </div>
            )}
          </div>
        </section>

        {/* ====================================================================
            CHAPTER 3 — ICE-WHITE DIAGONAL WASH & 3-TRIANGLE PYRAMID + DRAWER
           ==================================================================== */}
        <section
          id="what-we-do"
          ref={techSectionRef}
          className="ama-tech-section pt-24 sm:pt-44 pb-20 sm:pb-36 px-5 sm:px-10"
        >
          <SCurveDivider light />

          <div className="relative z-10 max-w-6xl mx-auto">
            {/* Centered Display Heading */}
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2
                className="text-4xl sm:text-5xl lg:text-[62px] font-light leading-[1.06] tracking-[-0.03em] text-[#1b2978]"
                style={{ fontFamily: "var(--ama-font-display)" }}
              >
                Practical AI systems
                <br />
                built for sustainable growth
              </h2>
            </div>

            {/* Right-of-center Editorial Intro (Amaterasu grid-column 7/11 feel) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 mb-20">
              <div className="lg:col-span-5 lg:col-start-7 flex flex-col gap-4">
                <span className="ama-eyebrow text-[#1b2978]">
                  <i />
                  <span>CORE SYSTEMS &amp; SOLUTIONS</span>
                </span>
                <p className="text-base sm:text-lg text-[#1b2978]/85 font-light leading-relaxed">
                  Select any pillar below to inspect exact workflows, pricing, and live deliverables — without wading through walls of text.
                </p>
              </div>
            </div>

            {/* Signature 3-Triangle Pyramid Grid — Architectural Assembly on Scroll */}
            <div id="programs" ref={programsRef} className="ama-pyramid-stage max-w-3xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 items-end">
                {TRIANGLE_PILLARS.map((pillar, idx) => {
                  const isActive = idx === activeTriangle;
                  const gridSpanClass =
                    idx === 0
                      ? "sm:col-start-2 sm:col-span-2"
                      : idx === 1
                      ? "sm:col-start-1 sm:col-span-2"
                      : "sm:col-start-3 sm:col-span-2";
                  const pieceClass =
                    idx === 0
                      ? "ama-tri-top"
                      : idx === 1
                      ? "ama-tri-left"
                      : "ama-tri-right";

                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => {
                        setActiveTriangle(idx);
                        setDrawerOpen(true);
                      }}
                      className={`ama-triangle-card ama-triangle-assemble ${pieceClass} group ${gridSpanClass}`}
                    >
                      <div className="ama-triangle-inner">
                        <svg
                          viewBox="0 0 360 310"
                          className="absolute inset-0 w-full h-full pointer-events-none"
                          fill="none"
                          aria-hidden="true"
                        >
                          <defs>
                            <linearGradient id={`triGrad-${idx}`} x1="0%" y1="100%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#163854" />
                              <stop offset="42%" stopColor="#3423b8" />
                              <stop offset="76%" stopColor="#0abc8d" />
                              <stop offset="100%" stopColor="#90d3ee" />
                            </linearGradient>
                          </defs>
                          <polygon
                            points="180,14 346,296 14,296"
                            fill={isActive ? `url(#triGrad-${idx})` : "rgba(255,255,255,0.35)"}
                            className="ama-triangle-fill"
                          />
                          <polygon
                            points="180,14 346,296 14,296"
                            fill="none"
                            pathLength={100}
                            stroke={isActive ? "rgba(144,240,228,0.45)" : "rgba(27,41,120,0.28)"}
                            strokeWidth="1.25"
                            className="ama-triangle-stroke"
                          />
                        </svg>

                        <div className="relative z-10 flex flex-col items-center text-center px-6">
                          <span
                            className={`font-mono text-[11px] mb-1.5 ${
                              isActive ? "text-[#90f0e4]" : "text-[#1b2978]/60"
                            }`}
                          >
                            0{pillar.num}
                          </span>
                          <span
                            className={`text-base sm:text-lg font-medium whitespace-pre-line leading-snug ${
                              isActive ? "text-white" : "text-[#1b2978]"
                            }`}
                          >
                            {pillar.shortTitle}
                          </span>
                          <span
                            className={`mt-3 w-7 h-7 rounded-full border flex items-center justify-center transition-transform group-hover:rotate-90 ${
                              isActive
                                ? "border-white/40 text-white"
                                : "border-[#1b2978]/30 text-[#1b2978]"
                            }`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Subtle SEO Quick Links underneath pyramid */}
              <div className="mt-14 flex flex-wrap justify-center gap-6 text-[11px] font-mono tracking-[0.14em] uppercase text-[#1b2978]/75">
                <Link to="/solutions" className="hover:text-[#0abc8d] transition-colors">
                  All 7 Packages →
                </Link>
                <Link to="/whatsapp-automation-bangalore" className="hover:text-[#0abc8d] transition-colors">
                  WhatsApp Automation Bangalore →
                </Link>
                <Link to="/ai-agents-bangalore/" className="hover:text-[#0abc8d] transition-colors">
                  AI Agents Bangalore →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            CHAPTER 4 — MONUMENTAL NUMERAL 6 + SCROLL-ILLUMINATING PRINCIPLES
           ==================================================================== */}
        <section
          id="why-brandmint"
          ref={principlesSectionRef}
          className="ama-principles-section py-20 sm:py-36 px-5 sm:px-10"
        >
          <SCurveDivider />

          <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Pinned Monumental Numeral 6 */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-5 sm:gap-6">
              <span className="ama-eyebrow text-white/85">
                <i />
                <span>6-STEP OPERATING SYSTEM</span>
              </span>
              <div className="relative w-32 sm:w-56 lg:w-72 select-none" aria-hidden="true">
                <svg viewBox="0 0 320 440" className="w-full h-auto">
                  <defs>
                    <linearGradient id="amaSixGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="55%" stopColor="#82d8e4" />
                      <stop offset="100%" stopColor="#0abc8d" />
                    </linearGradient>
                  </defs>
                  <text
                    x="10"
                    y="385"
                    fill="url(#amaSixGrad)"
                    fontSize="430"
                    fontWeight="200"
                    fontFamily="Outfit, Plus Jakarta Sans, sans-serif"
                  >
                    6
                  </text>
                </svg>
              </div>
              <p className="text-sm sm:text-base text-white/70 font-light max-w-sm leading-relaxed">
                {BUSINESS_GROWTH_COPY.approachDesc} Every engagement follows 6 clear, measurable stages.
              </p>
              <Link to="/business-growth" className="ama-pill-outline w-fit">
                <span>EXPLORE GROWTH SYSTEM</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Right Stack of 6 Scroll-Illuminating Stages */}
            <div className="lg:col-span-6 lg:col-start-7 flex flex-col gap-12 sm:gap-16 pt-4">
              {BUSINESS_GROWTH_COPY.steps.map((step, idx) => {
                const isLit = idx === activePrinciple;
                return (
                  <article
                    key={step.number}
                    ref={(el) => {
                      principleRefs.current[idx] = el;
                    }}
                    className={`transition-all duration-500 border-t border-white/15 pt-8 ${
                      isLit ? "opacity-100 translate-x-0" : "opacity-35 hover:opacity-75"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className={`w-2 h-2 rounded-full transition-all ${
                          isLit ? "bg-[#75cdd6] shadow-[0_0_12px_#75cdd6]" : "bg-white/30"
                        }`}
                      />
                      <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#75cdd6]">
                        {step.number} · {step.phase}
                      </span>
                    </div>
                    <h3
                      className="text-2xl sm:text-4xl font-light text-white tracking-[-0.025em]"
                      style={{ fontFamily: "var(--ama-font-display)" }}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-white/80 font-light leading-relaxed max-w-lg">
                      {step.desc}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ====================================================================
            CHAPTER 5 — 3D PERSPECTIVE DEPTH CAROUSEL (WHO WE SERVE)
           ==================================================================== */}
        <section
          id="partners"
          ref={storiesSectionRef}
          className="ama-stories-section pt-24 sm:pt-44 pb-20 sm:pb-36 px-5 sm:px-10"
        >
          <div className="relative z-10 max-w-5xl mx-auto text-center">
            <span className="ama-eyebrow text-white/85 mb-4">
              <i />
              <span>WHO WE SERVE · PERSPECTIVES</span>
            </span>
            <h2
              className="text-3xl sm:text-5xl font-light text-white tracking-[-0.03em] mb-14"
              style={{ fontFamily: "var(--ama-font-display)" }}
            >
              Designed for teams ready to scale
            </h2>

            {/* 3D Perspective Stage */}
            <div
              className="relative min-h-[300px] sm:min-h-[340px] flex items-center justify-center cursor-pointer"
              style={{ perspective: "1200px" }}
              onClick={() => setStoryIdx((i) => (i + 1) % WHO_WE_SERVE_COPY.audiences.length)}
              role="region"
              aria-label="Who We Serve interactive perspective carousel"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={storyIdx}
                  initial={{ opacity: 0, rotateX: 12, rotateY: -10, z: -120, filter: "blur(6px)" }}
                  animate={{ opacity: 1, rotateX: 0, rotateY: 0, z: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, rotateX: -10, rotateY: 10, z: -120, filter: "blur(6px)" }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-3xl mx-auto px-6 py-10 rounded-3xl border border-white/15 bg-white/[0.04] backdrop-blur-md"
                >
                  <p
                    className="text-2xl sm:text-4xl font-light text-white leading-[1.3] tracking-[-0.02em]"
                    style={{ fontFamily: "var(--ama-font-display)" }}
                  >
                    &ldquo;{WHO_WE_SERVE_COPY.audiences[storyIdx].desc}&rdquo;
                  </p>
                  <div className="mt-8 flex items-center justify-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#75cdd6] shadow-[0_0_8px_#75cdd6]" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#75cdd6]">
                      0{storyIdx + 1} / 0{WHO_WE_SERVE_COPY.audiences.length} —{" "}
                      {WHO_WE_SERVE_COPY.audiences[storyIdx].title}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Carousel Controls */}
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setStoryIdx((i) => (i - 1 + WHO_WE_SERVE_COPY.audiences.length) % WHO_WE_SERVE_COPY.audiences.length)
                }
                className="w-11 h-11 rounded-full border border-white/25 hover:border-[#75cdd6] text-white flex items-center justify-center transition-colors"
                aria-label="Previous audience"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-2 px-3">
                {WHO_WE_SERVE_COPY.audiences.map((aud, i) => (
                  <button
                    key={aud.title}
                    type="button"
                    onClick={() => setStoryIdx(i)}
                    aria-label={aud.title}
                    className={`h-1.5 rounded-full transition-all ${
                      i === storyIdx ? "w-8 bg-[#75cdd6]" : "w-2 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setStoryIdx((i) => (i + 1) % WHO_WE_SERVE_COPY.audiences.length)}
                className="w-11 h-11 rounded-full border border-white/25 hover:border-[#75cdd6] text-white flex items-center justify-center transition-colors"
                aria-label="Next audience"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* ====================================================================
            CHAPTER 6 — PURE ICE-WHITE SPOTLIGHT (MEET QUANTUM WEAVE + CLIENTS)
           ==================================================================== */}
        <section
          id="ventures"
          ref={spotlightSectionRef}
          className="ama-spotlight-section py-28 sm:py-36 px-6 sm:px-10"
        >
          {/* Giant Translucent Geometric Watermark Symbol */}
          <img
            src="/brandmint-symbol.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] sm:w-[680px] opacity-[0.07] blur-[1px]"
          />

          <div className="relative z-10 max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2
                className="text-4xl sm:text-6xl lg:text-[68px] font-light leading-[1.05] tracking-[-0.03em] text-[#1b2978]"
                style={{ fontFamily: "var(--ama-font-display)" }}
              >
                The future
                <br />
                of connected
                <br />
                business ventures
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 mb-24">
              <div className="lg:col-span-5 lg:col-start-7 flex flex-col gap-5">
                <span className="ama-eyebrow text-[#1b2978]">
                  <i />
                  <span>MEET QUANTUM WEAVE</span>
                </span>
                <p className="text-base sm:text-lg text-[#1b2978]/85 font-light leading-relaxed">
                  {QUANTUM_WEAVE_COPY.commerceDesc} Connecting demand, AI visualizers, smart routing, and measurable fulfillment into one venture network.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link to="/quantum-weave" className="ama-pill-btn">
                    <span className="ama-dot" />
                    <span>DISCOVER QUANTUM WEAVE</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => jumpToVisionChapter(0)}
                    className="ama-pill-outline is-light"
                  >
                    <Zap className="w-3.5 h-3.5 text-[#0abc8d]" />
                    <span>REPLAY 3D PIPELINE</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Clean Client Logo Strip on Daylight Surface */}
            <div className="pt-12 border-t border-[#1b2978]/10">
              <p className="text-center font-mono text-[10px] uppercase tracking-[0.22em] text-[#1b2978]/60 mb-8">
                Brands our group has delivered for
              </p>
              <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14">
                {CLIENT_LOGOS.map((logo) => (
                  <img
                    key={logo.name}
                    src={`/meta-growth/assets/clients/${logo.file}`}
                    alt={logo.name}
                    style={{ height: logo.height, width: "auto" }}
                    className="opacity-80 hover:opacity-100 transition-opacity object-contain"
                    loading="lazy"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            CHAPTER 7 — FULL-CIRCLE RADIANT FOOTER
           ==================================================================== */}
        <footer
          id="contact"
          ref={footerSectionRef}
          className="ama-footer-section px-6 sm:px-10 pt-28 pb-12"
        >
          <SCurveDivider />

          <div className="relative z-10 max-w-6xl mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            {/* Left Column: Echoed Hero Display Title + Dual Pills */}
            <div className="lg:col-span-6 flex flex-col gap-8">
              <h2
                className="text-4xl sm:text-5xl lg:text-[66px] font-light leading-[1.04] tracking-[-0.03em] text-white"
                style={{ fontFamily: "var(--ama-font-display)" }}
              >
                Building
                <br />
                systems that help
                <br />
                people grow.
              </h2>

              <div className="flex flex-wrap items-center gap-3">
                <Link to="/contact" className="ama-pill-btn">
                  <span className="ama-dot" />
                  <span>BOOK DISCOVERY CALL</span>
                </Link>
                <button
                  type="button"
                  onClick={() => navigateWithBloom("/journey")}
                  className="ama-pill-outline"
                >
                  <span>START YOUR JOURNEY</span>
                </button>
              </div>
            </div>

            {/* Right Column: Editorial Links + Tracked Socials */}
            <div className="lg:col-span-4 lg:col-start-9 flex flex-col gap-8">
              <nav className="flex flex-col gap-2" aria-label="Footer primary links">
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="text-left text-2xl sm:text-3xl font-light text-white transition-colors bg-transparent border-0 p-0 cursor-pointer"
                  style={{ fontFamily: "var(--ama-font-display)" }}
                >
                  Vision
                </button>
                <button
                  type="button"
                  onClick={() => navigateWithBloom("/journey")}
                  className="text-left text-2xl sm:text-3xl font-light text-white/60 hover:text-white transition-colors bg-transparent border-0 p-0 cursor-pointer"
                  style={{ fontFamily: "var(--ama-font-display)" }}
                >
                  Journey
                </button>
                {[
                  { label: "Solutions", href: "/solutions" },
                  { label: "Business Growth", href: "/business-growth" },
                  { label: "Quantum Weave", href: "/quantum-weave" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="text-2xl sm:text-3xl font-light text-white/60 hover:text-white transition-colors"
                    style={{ fontFamily: "var(--ama-font-display)" }}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="flex flex-col gap-2 font-mono text-[10.5px] tracking-[0.18em] uppercase text-white/75">
                <a href="https://www.linkedin.com/in/brandmint-ai-b04477424/" target="_blank" rel="noopener noreferrer" className="hover:text-[#75cdd6] transition-colors">
                  LINKEDIN
                </a>
                <a href="https://www.instagram.com/team.brandmint/" target="_blank" rel="noopener noreferrer" className="hover:text-[#75cdd6] transition-colors">
                  INSTAGRAM
                </a>
                <a href="https://www.youtube.com/@BrandmintAi" target="_blank" rel="noopener noreferrer" className="hover:text-[#75cdd6] transition-colors">
                  YOUTUBE
                </a>
                <a href="mailto:connect@brandmintai.io" className="hover:text-[#75cdd6] transition-colors">
                  CONNECT@BRANDMINTAI.IO
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Legal & Location Bar */}
          <div className="relative z-10 max-w-6xl mx-auto w-full mt-14 sm:mt-20 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] font-mono text-white/65 sm:pr-16">
            <span>
              © {new Date().getFullYear()} {CONTACT_COPY.companyName} · Bengaluru, India
            </span>
            <div className="flex flex-wrap gap-4">
              <a href="/privacy-policy/" className="hover:text-white">Privacy</a>
              <a href="/terms-and-conditions/" className="hover:text-white">Terms</a>
              <a href="/cookie-policy/" className="hover:text-white">Cookies</a>
            </div>
          </div>
        </footer>
      </main>

      {/* ====================================================================
          SLIDE-OVER DETAIL DRAWER (FOR CHAPTER 3 TRIANGLE PYRAMID)
         ==================================================================== */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="ama-nav-backdrop"
            />
            <motion.aside
              initial={{ x: "105%" }}
              animate={{ x: 0 }}
              exit={{ x: "105%" }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label={selectedPillar.title}
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              className="fixed top-4 right-4 bottom-4 w-[min(460px,calc(100vw-32px))] max-h-[calc(100dvh-32px)] z-[95] rounded-3xl bg-white text-[#1b2978] shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Sticky drawer header so Close button stays reachable while scrolling */}
              <div className="shrink-0 flex items-center justify-between px-7 sm:px-9 pt-6 pb-4 border-b border-[#1b2978]/10 bg-white">
                <span className="ama-eyebrow text-[#1b2978]">
                  <i />
                  <span>{selectedPillar.eyebrow}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="w-9 h-9 rounded-full border border-[#1b2978]/20 flex items-center justify-center text-[#1b2978] hover:border-[#0abc8d] hover:text-[#0abc8d] cursor-pointer"
                  aria-label="Close detail drawer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable drawer content */}
              <div
                data-lenis-prevent
                className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-7 sm:px-9 py-6 flex flex-col justify-between"
                style={{ WebkitOverflowScrolling: "touch" }}
              >
                <div>
                  <h3
                    className="text-2xl sm:text-3xl font-light text-[#1b2978] leading-tight"
                    style={{ fontFamily: "var(--ama-font-display)" }}
                  >
                    {selectedPillar.title}
                  </h3>

                  <p className="mt-4 text-sm sm:text-base text-[#1b2978]/75 leading-relaxed">
                    {selectedPillar.summary}
                  </p>

                  <div className="mt-6 flex flex-col gap-3">
                    {selectedPillar.highlights.map((h) => (
                      <div
                        key={h}
                        className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#f1f6f8] border border-[#1b2978]/10 text-xs sm:text-sm text-[#1b2978]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0abc8d] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#1b2978]/10 flex flex-col gap-3 shrink-0">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0abc8d] font-semibold">
                    {selectedPillar.priceTag}
                  </span>
                  <Link
                    to={selectedPillar.primaryCta.href}
                    onClick={() => setDrawerOpen(false)}
                    className="ama-pill-btn justify-center w-full"
                  >
                    <span className="ama-dot" />
                    <span>{selectedPillar.primaryCta.label}</span>
                  </Link>
                  <a
                    href={`https://wa.me/919972965677?text=${encodeURIComponent(selectedPillar.whatsappText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ama-pill-outline is-light justify-center w-full"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#0abc8d]" />
                    <span>CHAT ON WHATSAPP</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Screen-reader / SEO full copy preservation */}
      <div className="sr-only">
        <h2>{SOLUTIONS_COPY.heroTitle}</h2>
        <p>{HOME_COPY.heroDescription}</p>
      </div>
    </div>
  );
}
