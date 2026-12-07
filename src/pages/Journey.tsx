"use client";

import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";

import AmaterasuChrome from "@/components/amaterasu/AmaterasuChrome";
import { SCurveDivider } from "@/components/amaterasu/AmaterasuAtmosphere";
import { useAmaterasuTransition } from "@/components/amaterasu/AmaterasuTransition";
import {
  ChaosOrderCanvas,
  DigitalTwinTunnelCanvas,
  LuminousPlumesCanvas,
  QuantumCircuitCanvas,
  ScrollOdometer,
} from "@/components/amaterasu/JourneyCanvases";
import usePageClass from "@/experience/usePageClass";
import {
  BELIEF_COPY,
  BUSINESS_GROWTH_COPY,
  CONTACT_COPY,
  HOME_COPY,
  PROBLEM_COPY,
  SOLUTIONS_COPY,
  WHY_BRANDMINT_COPY,
} from "@/lib/constants";

/* ============================================================================
   AUTHENTIC BRANDMINT COPY MAPPED TO AMATERASU /ALEPH JOURNEY CHAPTERS
   ============================================================================ */

const DIAGNOSTIC_QUESTIONS = [
  {
    id: "q1",
    tag: "OPPORTUNITY LEAKAGE",
    text: "Where is your business quietly losing enquiries before your team even has time to reply?",
  },
  {
    id: "q2",
    tag: "IMMEDIATE CLARITY",
    text: "Which repetitive daily tasks can be simplified or automated immediately for faster execution?",
  },
  {
    id: "q3",
    tag: "PRACTICAL AI FIT",
    text: "Which AI tools and connected systems actually matter for your next stage of sustainable growth?",
  },
];

const JOURNEY_STAGE_NOTES = [
  "A practical starting point that uncovers where you lose enquiries and what can be improved immediately.",
  "A focused ₹999 1-on-1 growth conversation to prioritize bottlenecks and establish your 30-day roadmap.",
  "Your custom connected architecture across WhatsApp, CRM, AI agents, and marketing channels.",
  "End-to-end practical implementation of workflows that capture, follow up, and book appointments automatically.",
  "Ongoing strategic & implementation support combining AI leverage, systems thinking, and SOPs.",
  "Long-term scale partnership turning working systems into documented, repeatable organisational value.",
];

// Helper: computes staggered blur-to-sharp style for scroll-driven line reveals (amaterasu.ai/aleph)
function getBlurLineStyle(progress: number, start: number, end: number): React.CSSProperties {
  const t = Math.max(0, Math.min(1, (progress - start) / Math.max(0.01, end - start)));
  const eased = 1 - Math.pow(1 - t, 3);
  const blur = (1 - eased) * 10;
  const y = (1 - eased) * 18;
  return {
    opacity: 0.22 + eased * 0.78,
    filter: blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : "none",
    transform: `translate3d(0, ${y.toFixed(1)}px, 0)`,
    willChange: "transform, filter, opacity",
  };
}

export default function Journey() {
  usePageClass("page-amaterasu");
  const { navigateWithBloom } = useAmaterasuTransition();

  const [scrollProgress, setScrollProgress] = useState(0);
  const [chapterLabel, setChapterLabel] = useState("JOURNEY");
  const [isLightHeader, setIsLightHeader] = useState(true);

  // Interactive Chapter 2 Question Card Stack + 3D pointer tilt
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0 });

  // Section refs & scroll-scrubbed progress across all chapters
  const heroRef = useRef<HTMLElement | null>(null);
  const profileRef = useRef<HTMLElement | null>(null);
  const chaosRef = useRef<HTMLElement | null>(null);
  const twinRef = useRef<HTMLElement | null>(null);
  const circuitRef = useRef<HTMLElement | null>(null);
  const optimalRef = useRef<HTMLElement | null>(null);
  const waitlistRef = useRef<HTMLElement | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);

  const [heroProgress, setHeroProgress] = useState(0);
  const [profileProgress, setProfileProgress] = useState(0);
  const [chaosProgress, setChaosProgress] = useState(0);
  const [twinProgress, setTwinProgress] = useState(0);
  const [circuitProgress, setCircuitProgress] = useState(0);
  const [optimalProgress, setOptimalProgress] = useState(0);
  const [waitlistProgress, setWaitlistProgress] = useState(0);

  // Interactive Chapter 6 Growth Journey Ribbon
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  // Chapter 7 Quantum Growth Scan Waitlist Pill Form
  const [contactInput, setContactInput] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Cursor-reactive CSS variables (--app-deg, --app-x, --app-y)
  useEffect(() => {
    const root = document.documentElement;
    const onPointer = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(1, window.innerWidth);
      const ny = e.clientY / Math.max(1, window.innerHeight);
      const deg = 148 + (nx - 0.5) * 44 + (ny - 0.5) * 18;
      root.style.setProperty("--app-deg", `${deg.toFixed(1)}deg`);
      root.style.setProperty("--app-x", `${(nx * 100).toFixed(1)}%`);
      root.style.setProperty("--app-y", `${(ny * 100).toFixed(1)}%`);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => window.removeEventListener("pointermove", onPointer);
  }, []);

  // Scroll choreography across all 8 chapters
  useEffect(() => {
    let raf = 0;

    const getTrackProgress = (el: HTMLElement | null) => {
      if (!el) return 0;
      const r = el.getBoundingClientRect();
      const travel = Math.max(1, el.offsetHeight - window.innerHeight);
      return Math.max(0, Math.min(1, -r.top / travel));
    };

    // Viewport-entry progress (completes cleanly by ~42% from top or near document bottom)
    const getRevealProgress = (el: HTMLElement | null) => {
      if (!el) return 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const nearBottom = window.scrollY + vh >= document.documentElement.scrollHeight - 60;
      if (nearBottom && r.top < vh * 0.95) return 1;
      return Math.max(0, Math.min(1, (vh * 0.96 - r.top) / (vh * 0.54)));
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const p = Math.max(0, Math.min(1, y / maxScroll));
        document.documentElement.style.setProperty("--app-scroll", p.toFixed(4));
        setScrollProgress(p);

        const hp = heroRef.current
          ? Math.max(0, Math.min(1, -heroRef.current.getBoundingClientRect().top / Math.max(1, window.innerHeight)))
          : 0;
        const pp = getRevealProgress(profileRef.current);
        const cp = getTrackProgress(chaosRef.current);
        const tp = getTrackProgress(twinRef.current);
        const qp = getTrackProgress(circuitRef.current);
        const op = getRevealProgress(optimalRef.current);
        const wp = getRevealProgress(waitlistRef.current);

        setHeroProgress(hp);
        setProfileProgress(pp);
        setChaosProgress(cp);
        setTwinProgress(tp);
        setCircuitProgress(qp);
        setOptimalProgress(op);
        setWaitlistProgress(wp);

        const probeY = window.innerHeight * 0.28;
        const inEl = (el: HTMLElement | null) => {
          if (!el) return false;
          const r = el.getBoundingClientRect();
          return r.top <= probeY && r.bottom > probeY;
        };

        if (inEl(footerRef.current)) {
          setChapterLabel("CONNECT");
          setIsLightHeader(false);
        } else if (inEl(waitlistRef.current)) {
          setChapterLabel("GROWTH SCAN");
          setIsLightHeader(true);
        } else if (inEl(optimalRef.current)) {
          setChapterLabel("BLUEPRINT");
          setIsLightHeader(true);
        } else if (inEl(circuitRef.current)) {
          setChapterLabel("AI VELOCITY");
          setIsLightHeader(qp >= 0.87);
        } else if (inEl(twinRef.current)) {
          setChapterLabel("CONNECTED OS");
          setIsLightHeader(false);
        } else if (inEl(chaosRef.current)) {
          setChapterLabel("CLARITY");
          setIsLightHeader(cp < 0.84);
        } else {
          setChapterLabel("JOURNEY");
          setIsLightHeader(true);
        }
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

  // Derived states for Chapter 3 (Chaos -> Clarity)
  const chaosPhase =
    chaosProgress < 0.26 ? 0 : chaosProgress < 0.54 ? 1 : chaosProgress < 0.84 ? 2 : 3;
  const chaosStepLabel = `0${Math.min(4, chaosPhase + 1)}`;
  const chaosExitT = Math.max(0, Math.min(1, (chaosProgress - 0.78) / 0.14));
  const chaosContentOpacity = 1 - chaosExitT;
  const chaosContentBlur = chaosExitT * 10;

  // Derived states for Chapter 4 (Digital Twin Tunnel)
  const twinBeat = twinProgress < 0.3 ? 0 : twinProgress < 0.58 ? 1 : 2;
  const twinExitT = Math.max(0, Math.min(1, (twinProgress - 0.85) / 0.13));
  const twinContentOpacity = 1 - twinExitT;
  const twinContentBlur = twinExitT * 12;
  const twinContentScale = 1 + twinExitT * 0.08;

  // Derived states for Chapter 5 (Quantum Circuit + Rolling Odometer -> 8760 hrs/yr + Dawn Bloom)
  const circuitBeat = circuitProgress < 0.28 ? 0 : 1;
  const odometerT = Math.max(0, Math.min(1, (circuitProgress - 0.28) / 0.44));
  const easedOdometer = 1 - Math.pow(1 - odometerT, 2.2);
  const odometerValue = Math.round(140 + easedOdometer * (8760 - 140));
  const circuitExitT = Math.max(0, Math.min(1, (circuitProgress - 0.84) / 0.13));
  const circuitContentOpacity = 1 - circuitExitT;
  const circuitContentBlur = circuitExitT * 10;

  const handleScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactInput.trim()) return;
    setSubmitted(true);
  };

  const whatsappScanUrl = `https://wa.me/919972965677?text=${encodeURIComponent(
    `Hi BrandMint AI! I'd like to start my Quantum Growth Scan™. My email/contact is: ${
      contactInput.trim() || "Sharing details here"
    }`
  )}`;

  return (
    <div className="ama-root relative w-full min-h-screen">
      {/* Persistent Minimal Amaterasu HUD (Light/Dark auto polarity) */}
      <AmaterasuChrome
        chapterLabel={chapterLabel}
        isLightHeader={isLightHeader}
        scrollProgress={scrollProgress}
        onOpen3DMachine={() => navigateWithBloom("/")}
      />

      <main>
        {/* ====================================================================
            CHAPTER 1 — MEET YOUR GROWTH JOURNEY (Centered Editorial + BrandMint Aura)
           ==================================================================== */}
        <section
          ref={heroRef}
          className="jrn-hero px-6 sm:px-10 py-28"
          aria-label="BrandMint Growth Journey"
        >
          {/* Living BrandMint Atmospheric Gradient Orbs (Mint · Cyan · Indigo-Periwinkle) */}
          <div
            className="pointer-events-none select-none absolute inset-0 overflow-hidden"
            aria-hidden="true"
            style={{
              opacity: Math.max(0.15, 1 - heroProgress * 0.7),
            }}
          >
            <div className="jrn-hero-orb jrn-hero-orb-a" />
            <div className="jrn-hero-orb jrn-hero-orb-b" />
            <div className="jrn-hero-orb jrn-hero-orb-c" />
          </div>

          {/* Centered Crystal-Clear Hero Copy */}
          <div
            className="relative z-10 max-w-4xl mx-auto w-full text-center flex flex-col items-center justify-center gap-6"
            style={{
              transform: `translate3d(0, ${(-heroProgress * 48).toFixed(1)}px, 0)`,
              opacity: Math.max(0, 1 - heroProgress * 1.15),
              filter: heroProgress > 0.15 ? `blur(${((heroProgress - 0.15) * 10).toFixed(1)}px)` : "none",
              willChange: "transform, opacity, filter",
            }}
          >
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="ama-eyebrow justify-center"
              style={{ color: "#1b2978" }}
            >
              <i />
              <span>MEET YOUR GROWTH JOURNEY</span>
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl lg:text-[64px] font-light leading-[1.08] tracking-[-0.03em] max-w-4xl"
              style={{ fontFamily: "var(--ama-font-display)", color: "#1b2978" }}
            >
              {HOME_COPY.coreMessage}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.85, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg lg:text-[19px] leading-[1.7] font-normal max-w-2xl"
              style={{ color: "rgba(27, 41, 120, 0.84)" }}
            >
              {HOME_COPY.heroDescription}
            </motion.p>
          </div>
        </section>

        {/* ====================================================================
            CHAPTER 2 — YOUR BUSINESS, MAPPED (Replicates Amaterasu .profile)
           ==================================================================== */}
        <section
          ref={profileRef}
          className="jrn-profile-section py-20 sm:py-36 px-5 sm:px-10"
          aria-label="Your Business Mapped"
        >
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <h2
              className="text-4xl sm:text-6xl lg:text-[68px] font-light leading-[1.06] tracking-[-0.03em]"
              style={{ fontFamily: "var(--ama-font-display)", color: "#1b2978" }}
            >
              <span className="block" style={getBlurLineStyle(profileProgress, 0.06, 0.36)}>
                Your Business,
              </span>
              <span className="block" style={getBlurLineStyle(profileProgress, 0.16, 0.48)}>
                Mapped
              </span>
            </h2>

            <p
              className="mt-7 text-base sm:text-lg font-light leading-[1.75] max-w-xl mx-auto"
              style={{
                color: "rgba(27, 41, 120, 0.80)",
                ...getBlurLineStyle(profileProgress, 0.24, 0.56),
              }}
            >
              {BUSINESS_GROWTH_COPY.scanDesc} Before recommending a single tool, our{" "}
              <strong className="font-medium text-[#1b2978]">{BUSINESS_GROWTH_COPY.scanTitle}</strong>{" "}
              maps your real enquiries, workflows, and daily bottlenecks.
            </p>

            {/* Interactive 3D Perspective Frosted-Glass Diagnostic Pills with Scroll Depth-of-Field Parallax */}
            <div
              className="mt-16 relative max-w-2xl mx-auto min-h-[250px] sm:min-h-[270px] flex flex-col items-center justify-center cursor-pointer select-none"
              style={{ perspective: "1100px" }}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
                const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
                setCardTilt({ rx: -ny * 10, ry: nx * 12 });
              }}
              onMouseLeave={() => setCardTilt({ rx: 0, ry: 0 })}
              onClick={() => setActiveQuestion((i) => (i + 1) % DIAGNOSTIC_QUESTIONS.length)}
              role="region"
              aria-label="Interactive business diagnostic questions"
            >
              {DIAGNOSTIC_QUESTIONS.map((q, idx) => {
                const offset =
                  (idx - activeQuestion + DIAGNOSTIC_QUESTIONS.length) %
                  DIAGNOSTIC_QUESTIONS.length;
                // offset 0 = front active, 1 = mid receding, 2 = back receding
                const parallaxY = (1 - profileProgress) * (28 + offset * 24);
                const translateY = offset === 0 ? 0 : offset === 1 ? 66 : 118;
                const scale = offset === 0 ? 1 : offset === 1 ? 0.91 : 0.82;
                const opacity = offset === 0 ? 1 : offset === 1 ? 0.58 : 0.28;
                const scrollEntryBlur = Math.max(0, 1 - profileProgress * 1.65) * 6;
                const blurPx = (offset === 0 ? 0 : offset === 1 ? 1.5 : 3.5) + scrollEntryBlur;

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveQuestion((curr) =>
                        idx === curr ? (curr + 1) % DIAGNOSTIC_QUESTIONS.length : idx
                      );
                    }}
                    className="jrn-question-pill absolute left-0 right-0 px-6 sm:px-8 py-5 sm:py-6 flex items-center gap-4 sm:gap-5 text-left cursor-pointer"
                    style={{
                      zIndex: 30 - offset * 10,
                      opacity,
                      filter: `blur(${blurPx.toFixed(2)}px)`,
                      transform: `translateY(${(translateY - 40 + parallaxY).toFixed(1)}px) scale(${scale}) rotateX(${
                        offset === 0 ? cardTilt.rx : cardTilt.rx * 0.4
                      }deg) rotateY(${offset === 0 ? cardTilt.ry : cardTilt.ry * 0.4}deg)`,
                    }}
                  >
                    {/* Amaterasu-style Sine Wave Icon */}
                    <span className="w-10 h-10 rounded-full border border-[#1b2978]/15 bg-[#f1f6f8] flex items-center justify-center shrink-0">
                      <svg width="20" height="12" viewBox="0 0 24 14" fill="none" aria-hidden="true">
                        <path
                          d="M2 7 C5 1, 8 13, 12 7 C16 1, 19 13, 22 7"
                          stroke="#0abc8d"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[9.5px] tracking-[0.2em] uppercase text-[#0abc8d] font-semibold mb-1">
                        0{idx + 1} · {q.tag}
                      </span>
                      <span
                        className="block text-sm sm:text-base font-light leading-snug"
                        style={{ color: "#1b2978" }}
                      >
                        &ldquo;{q.text}&rdquo;
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.2em] text-[#1b2978]/55">
              Click any card to cycle diagnostic questions ({activeQuestion + 1} /{" "}
              {DIAGNOSTIC_QUESTIONS.length})
            </p>
          </div>
        </section>

        {/* ====================================================================
            CHAPTER 3 — FROM CHAOS TO CLARITY (Scroll-Pinned + Dark Bokeh Burst)
           ==================================================================== */}
        <section
          ref={chaosRef}
          className="jrn-chaos-track"
          aria-label="From Chaos to Clarity"
        >
          <div className="jrn-chaos-sticky">
            {/* Canvas Layer: Scattered Particles -> Hex Sphere -> Dark Bokeh Implosion */}
            <ChaosOrderCanvas progress={chaosProgress} />

            {/* Left Editorial Narrative Column (Blur-to-Sharp Phases 01 -> 03, blurs cleanly into bokeh) */}
            <div
              className="relative z-30 max-w-6xl mx-auto w-full px-6 sm:px-10"
              style={{
                opacity: chaosContentOpacity,
                filter: chaosContentBlur > 0.2 ? `blur(${chaosContentBlur.toFixed(1)}px)` : "none",
                transform: `translate3d(0, ${(-chaosExitT * 18).toFixed(1)}px, 0)`,
                pointerEvents: chaosContentOpacity < 0.1 ? "none" : "auto",
              }}
            >
              <div className="max-w-md flex flex-col gap-6">
                {/* Circular Step Ring Indicator */}
                <div className="inline-flex items-center gap-3.5">
                  <div className="relative w-12 h-12 flex items-center justify-center">
                    <svg className="w-12 h-12 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
                      <circle
                        cx="24"
                        cy="24"
                        r="21"
                        fill="none"
                        stroke="rgba(27,41,120,0.16)"
                        strokeWidth="1.2"
                      />
                      <circle
                        cx="24"
                        cy="24"
                        r="21"
                        fill="none"
                        stroke="#0abc8d"
                        strokeWidth="1.6"
                        strokeDasharray={132}
                        strokeDashoffset={132 * (1 - chaosProgress)}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute font-mono text-[10px] font-semibold tracking-[0.12em] text-[#1b2978]">
                      {chaosStepLabel}
                    </span>
                  </div>
                  <span className="ama-eyebrow" style={{ color: "#1b2978" }}>
                    <i />
                    <span>FROM CHAOS TO CLARITY</span>
                  </span>
                </div>

                {/* Phase-Synced Editorial Reveal */}
                <AnimatePresence mode="wait">
                  {chaosPhase === 0 && (
                    <motion.div
                      key="chaos-p0"
                      initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -14, filter: "blur(8px)" }}
                      transition={{ duration: 0.45 }}
                    >
                      <h2
                        className="text-4xl sm:text-6xl font-light leading-[1.04] tracking-[-0.03em]"
                        style={{ fontFamily: "var(--ama-font-display)", color: "#1b2978" }}
                      >
                        Clear
                        <br />
                        Paths
                        <br />
                        Ahead
                      </h2>
                      <p
                        className="mt-5 text-base font-light leading-relaxed"
                        style={{ color: "rgba(27, 41, 120, 0.80)" }}
                      >
                        {PROBLEM_COPY.subtitle}
                      </p>
                    </motion.div>
                  )}

                  {chaosPhase === 1 && (
                    <motion.div
                      key="chaos-p1"
                      initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -14, filter: "blur(8px)" }}
                      transition={{ duration: 0.45 }}
                    >
                      <div
                        className="text-5xl sm:text-6xl font-light leading-[1.04] tracking-[-0.03em]"
                        style={{ fontFamily: "var(--ama-font-display)" }}
                      >
                        <div style={{ color: "rgba(27, 41, 120, 0.34)" }}>Chaos</div>
                        <div style={{ color: "#1b2978" }}>Order</div>
                      </div>
                      <p
                        className="mt-5 text-base font-light leading-relaxed"
                        style={{ color: "rgba(27, 41, 120, 0.84)" }}
                      >
                        {PROBLEM_COPY.summary} We turn scattered WhatsApp chats, ads, and manual
                        follow-ups into one connected representation of order.
                      </p>
                    </motion.div>
                  )}

                  {chaosPhase >= 2 && (
                    <motion.div
                      key="chaos-p2"
                      initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -14, filter: "blur(8px)" }}
                      transition={{ duration: 0.45 }}
                    >
                      <h2
                        className="text-3xl sm:text-5xl font-light leading-[1.08] tracking-[-0.03em]"
                        style={{ fontFamily: "var(--ama-font-display)", color: "#1b2978" }}
                      >
                        One Living
                        <br />
                        Operating Blueprint
                      </h2>
                      <p
                        className="mt-5 text-base font-light leading-relaxed"
                        style={{ color: "rgba(27, 41, 120, 0.84)" }}
                      >
                        {BUSINESS_GROWTH_COPY.approachDesc} We map your customer, workflow, and team
                        into a repeatable system ready for AI speed.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            CHAPTER 4 — CONNECTED OPERATING SYSTEM (Dark Polarity + 3D Z-Tunnel)
           ==================================================================== */}
        <section
          ref={twinRef}
          className="jrn-twin-track"
          aria-label="Connected Operating System"
        >
          <div className="jrn-twin-sticky px-6 sm:px-10">
            <DigitalTwinTunnelCanvas progress={twinProgress} />

            {/* Centered Blur-In Editorial Beats Inside Concentric Z-Tunnel */}
            <div
              className="relative z-20 max-w-2xl mx-auto text-center"
              style={{
                opacity: twinContentOpacity,
                filter: twinContentBlur > 0.2 ? `blur(${twinContentBlur.toFixed(1)}px)` : "none",
                transform: `scale(${twinContentScale.toFixed(3)})`,
              }}
            >
              <AnimatePresence mode="wait">
                {twinBeat === 0 && (
                  <motion.div
                    key="twin-0"
                    initial={{ opacity: 0, scale: 0.96, filter: "blur(10px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 1.04, filter: "blur(10px)" }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col items-center gap-5"
                  >
                    <span className="ama-eyebrow text-[#75cdd6]">
                      <i />
                      <span>MARKETING FIRST · SYSTEMS SECOND</span>
                    </span>
                    <p
                      className="text-2xl sm:text-3xl font-light leading-[1.42] tracking-[-0.015em]"
                      style={{ fontFamily: "var(--ama-font-display)", color: "#ffffff" }}
                    >
                      {SOLUTIONS_COPY.philosophyText}
                    </p>
                  </motion.div>
                )}

                {twinBeat === 1 && (
                  <motion.div
                    key="twin-1"
                    initial={{ opacity: 0, scale: 0.96, filter: "blur(10px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 1.04, filter: "blur(10px)" }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col items-center gap-5"
                  >
                    <span className="ama-eyebrow text-[#75cdd6]">
                      <i />
                      <span>END-TO-END WORKFLOW SYNTHESIS</span>
                    </span>
                    <p
                      className="text-2xl sm:text-3xl font-light leading-[1.42] tracking-[-0.015em]"
                      style={{ fontFamily: "var(--ama-font-display)", color: "#ffffff" }}
                    >
                      We connect WhatsApp enquiries, AI voice &amp; chat agents, CRM records, and
                      on-time follow-ups into one calm operating system around your customers.
                    </p>
                  </motion.div>
                )}

                {twinBeat === 2 && (
                  <motion.div
                    key="twin-2"
                    initial={{ opacity: 0, scale: 0.95, filter: "blur(12px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
                    transition={{ duration: 0.55 }}
                    className="flex flex-col items-center gap-4"
                  >
                    <p
                      className="text-lg sm:text-2xl font-light tracking-[-0.015em] text-white/90"
                      style={{ fontFamily: "var(--ama-font-display)" }}
                    >
                      Predictable growth at AI speed
                    </p>
                    <div
                      className="text-6xl sm:text-8xl lg:text-[108px] font-light leading-none tracking-[-0.04em] text-white"
                      style={{ fontFamily: "var(--ama-font-display)" }}
                    >
                      99.9%
                    </div>
                    <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#75cdd6]">
                      CONNECTED SYSTEM UPTIME &amp; INSTANT RESPONSE
                    </span>
                    <p className="text-sm sm:text-base text-white/70 font-light max-w-md mt-1">
                      {BELIEF_COPY.beliefs[1].title} {BELIEF_COPY.beliefs[1].subtitle}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* ====================================================================
            CHAPTER 5 — QUANTUM CIRCUIT LATTICE + ROLLING ODOMETER (8760 HRS/YR)
           ==================================================================== */}
        <section
          ref={circuitRef}
          className="jrn-circuit-track"
          aria-label="Continuous AI Velocity"
        >
          <div className="jrn-circuit-sticky px-6 sm:px-10">
            <QuantumCircuitCanvas progress={circuitProgress} />

            {/* Centered Stat Narrative & Rolling Odometer */}
            <div
              className="relative z-20 max-w-2xl mx-auto text-center"
              style={{
                opacity: circuitContentOpacity,
                filter: circuitContentBlur > 0.2 ? `blur(${circuitContentBlur.toFixed(1)}px)` : "none",
                transform: `scale(${(1 + circuitExitT * 0.05).toFixed(3)})`,
              }}
            >
              <AnimatePresence mode="wait">
                {circuitBeat === 0 ? (
                  <motion.div
                    key="circ-0"
                    initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -14, filter: "blur(8px)" }}
                    transition={{ duration: 0.45 }}
                    className="flex flex-col items-center gap-5"
                  >
                    <span className="ama-eyebrow text-[#75cdd6]">
                      <i />
                      <span>ZERO MISSED ENQUIRIES</span>
                    </span>
                    <p
                      className="text-xl sm:text-3xl font-light leading-[1.45]"
                      style={{ fontFamily: "var(--ama-font-display)", color: "#ffffff" }}
                    >
                      Manual follow-ups stall after office hours and high-intent leads go cold in
                      minutes. BrandMint AI keeps your growth system awake around the clock.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="circ-1"
                    initial={{ opacity: 0, scale: 0.96, filter: "blur(10px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 1.04, filter: "blur(10px)" }}
                    transition={{ duration: 0.45 }}
                    className="flex flex-col items-center gap-4"
                  >
                    <ScrollOdometer value={odometerValue} />
                    <p className="text-base sm:text-xl font-light text-white/90 max-w-md leading-relaxed">
                      BrandMint AI systems run{" "}
                      <span className="text-[#75cdd6] font-normal">8,760 hours every year</span>{" "}
                      — instant replies, automatic CRM updates, and 99.9% uptime.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* ====================================================================
            CHAPTER 6 — YOUR GROWTH BLUEPRINT FOUND (Pure Luminous White Calm + Plumes)
           ==================================================================== */}
        <section
          ref={optimalRef}
          className="jrn-optimal-section py-20 sm:py-44 px-5 sm:px-10"
          aria-label="Your Growth Blueprint Found"
        >
          <LuminousPlumesCanvas />
          <SCurveDivider light />

          <div className="relative z-10 max-w-6xl mx-auto">
            {/* Line-by-Line Scroll-Scrubbed Blur-to-Sharp 3-Line Display Heading (amaterasu.ai/aleph) */}
            <div className="text-center max-w-3xl mx-auto mb-24">
              <h2
                className="text-4xl sm:text-6xl lg:text-[74px] font-light leading-[1.04] tracking-[-0.03em]"
                style={{ fontFamily: "var(--ama-font-display)", color: "#1b2978" }}
              >
                <span className="block" style={getBlurLineStyle(optimalProgress, 0.04, 0.34)}>
                  Your Growth
                </span>
                <span className="block" style={getBlurLineStyle(optimalProgress, 0.18, 0.48)}>
                  Blueprint
                </span>
                <span className="block" style={getBlurLineStyle(optimalProgress, 0.32, 0.62)}>
                  Found
                </span>
              </h2>
            </div>

            {/* Right-of-Center Editorial Block (fades up from blur after heading locks sharp) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 mb-20">
              <div
                className="lg:col-span-5 lg:col-start-7 flex flex-col gap-4"
                style={getBlurLineStyle(optimalProgress, 0.44, 0.78)}
              >
                <span className="ama-eyebrow" style={{ color: "#1b2978" }}>
                  <i />
                  <span>CASH FLOW NOW → SCALE LATER</span>
                </span>
                <p
                  className="text-base sm:text-lg font-light leading-[1.75]"
                  style={{ color: "rgba(27, 41, 120, 0.82)" }}
                >
                  {WHY_BRANDMINT_COPY.promise}
                </p>
              </div>
            </div>

            {/* Interactive 6-Stage BrandMint Growth Journey Strip (uniform responsive grid) */}
            <div className="max-w-5xl mx-auto pt-10 border-t border-[#1b2978]/10">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {BUSINESS_GROWTH_COPY.journeySteps.map((stepName, idx) => {
                  const isActive = idx === activeStageIdx;
                  return (
                    <button
                      key={stepName}
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      className={`w-full px-4 py-3 rounded-2xl sm:rounded-full text-xs sm:text-[13px] font-medium transition-all cursor-pointer border text-left sm:text-center ${
                        isActive
                          ? "bg-[#1b2978] text-white border-[#1b2978] shadow-[0_12px_28px_-12px_rgba(27,41,120,0.6)]"
                          : "bg-[#f1f6f8] text-[#1b2978]/85 border-[#1b2978]/12 hover:border-[#0abc8d]"
                      }`}
                    >
                      <span className="font-mono text-[10px] opacity-70 mr-1.5">0{idx + 1}</span>
                      {stepName}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStageIdx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28 }}
                  className="mt-7 text-center max-w-xl mx-auto"
                >
                  <p
                    className="text-base sm:text-lg font-light leading-relaxed"
                    style={{ color: "rgba(27, 41, 120, 0.84)" }}
                  >
                    {JOURNEY_STAGE_NOTES[activeStageIdx]}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* ====================================================================
            CHAPTER 7 — GET YOUR QUANTUM GROWTH SCAN (Sky Aura + Ribbon Arcs + Pill)
           ==================================================================== */}
        <section
          ref={waitlistRef}
          className="jrn-waitlist-section py-20 sm:py-40 px-5 sm:px-10"
          aria-label="Start Your Quantum Growth Scan"
        >
          {/* Giant Translucent Intersecting Geometric Light-Beams with Scroll Parallax */}
          <svg
            viewBox="0 0 1440 760"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-60"
            style={{
              transform: `scale(${(1.06 - waitlistProgress * 0.06).toFixed(3)}) rotate(${(
                (waitlistProgress - 0.5) *
                5
              ).toFixed(2)}deg)`,
              willChange: "transform",
            }}
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="jrnRibbonA" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#9cdcf4" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.08" />
              </linearGradient>
              <linearGradient id="jrnRibbonB" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.78" />
                <stop offset="60%" stopColor="#75cdd6" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.04" />
              </linearGradient>
            </defs>
            <path
              d="M-120 680 C240 200, 620 40, 1560 320"
              stroke="url(#jrnRibbonA)"
              strokeWidth="120"
              strokeLinecap="round"
            />
            <path
              d="M1520 680 C1120 180, 680 90, -120 340"
              stroke="url(#jrnRibbonB)"
              strokeWidth="96"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <h2
              className="text-4xl sm:text-6xl lg:text-[66px] font-light leading-[1.06] tracking-[-0.03em]"
              style={{ fontFamily: "var(--ama-font-display)", color: "#1b2978" }}
            >
              <span className="block" style={getBlurLineStyle(waitlistProgress, 0.08, 0.42)}>
                Start your
              </span>
              <span className="block" style={getBlurLineStyle(waitlistProgress, 0.2, 0.54)}>
                Quantum Growth Scan™
              </span>
            </h2>

            <p
              className="mt-6 text-base sm:text-lg font-light leading-[1.7] max-w-xl mx-auto"
              style={{
                color: "rgba(27, 41, 120, 0.82)",
                ...getBlurLineStyle(waitlistProgress, 0.28, 0.62),
              }}
            >
              {CONTACT_COPY.subtitle}
            </p>

            {/* Amaterasu-Style Unified Pill Input Bar */}
            <div className="mt-10 max-w-xl mx-auto">
              {!submitted ? (
                <form onSubmit={handleScanSubmit} className="jrn-waitlist-pill">
                  <input
                    type="text"
                    name="contact"
                    value={contactInput}
                    onChange={(e) => setContactInput(e.target.value)}
                    placeholder="Work email or WhatsApp number"
                    required
                    aria-label="Work email or WhatsApp number"
                    className="flex-1 bg-transparent border-0 outline-none text-sm sm:text-base font-light text-[#1b2978] placeholder:text-[#1b2978]/45 py-2.5"
                  />
                  <button type="submit" className="ama-pill-btn shrink-0 justify-center">
                    <span className="ama-dot" />
                    <span>GET GROWTH SCAN</span>
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 rounded-3xl bg-white/85 backdrop-blur-md border border-[#1b2978]/15 shadow-xl flex flex-col items-center gap-4"
                >
                  <div className="inline-flex items-center gap-2 text-[#0abc8d] font-mono text-xs uppercase tracking-[0.16em] font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Growth Scan Request Ready</span>
                  </div>
                  <p className="text-sm sm:text-base font-light text-[#1b2978]/85">
                    We&apos;ve captured <strong className="font-medium">{contactInput}</strong>.
                    Continue directly on WhatsApp for an instant response or schedule a full call.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <a
                      href={whatsappScanUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ama-pill-btn"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#75cdd6]" />
                      <span>CONFIRM ON WHATSAPP</span>
                    </a>
                    <Link to="/contact" className="ama-pill-outline is-light">
                      <span>BOOK DISCOVERY CALL</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              )}

              <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#1b2978]/60">
                Complimentary Diagnostic · Or start with a ₹999 1-on-1 Growth Consultation
              </p>

              {/* Signature Amaterasu Circular Target Reticle anchoring into Footer */}
              <div
                aria-hidden="true"
                className="mt-12 mx-auto w-7 h-7 rounded-full border border-[#1b2978]/20 flex items-center justify-center"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#1b2978]/70" />
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            CHAPTER 8 — SHARED RADIANT CLOSING FOOTER (Dark Polarity)
           ==================================================================== */}
        <footer
          ref={footerRef}
          className="ama-footer-section px-6 sm:px-10 pt-28 pb-24"
        >
          <SCurveDivider />

          <div className="relative z-10 max-w-6xl mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            <div className="lg:col-span-6 flex flex-col gap-8">
              <h2
                className="text-4xl sm:text-5xl lg:text-[66px] font-light leading-[1.04] tracking-[-0.03em]"
                style={{ fontFamily: "var(--ama-font-display)", color: "#ffffff" }}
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
                  onClick={() => navigateWithBloom("/")}
                  className="ama-pill-outline"
                >
                  <span>BACK TO VISION</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 lg:col-start-9 flex flex-col gap-8">
              <nav className="flex flex-col gap-2" aria-label="Footer navigation">
                <button
                  type="button"
                  onClick={() => navigateWithBloom("/")}
                  className="text-left text-2xl sm:text-3xl font-light text-white/55 hover:text-white transition-colors bg-transparent border-0 p-0 cursor-pointer"
                  style={{ fontFamily: "var(--ama-font-display)" }}
                >
                  Vision
                </button>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="text-left text-2xl sm:text-3xl font-light text-white transition-colors bg-transparent border-0 p-0 cursor-pointer"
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
                    className="text-2xl sm:text-3xl font-light text-white/55 hover:text-white transition-colors"
                    style={{ fontFamily: "var(--ama-font-display)" }}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="flex flex-col gap-2 font-mono text-[10.5px] tracking-[0.18em] uppercase text-white/75">
                <a
                  href="https://www.linkedin.com/in/brandmint-ai-b04477424/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#75cdd6] transition-colors"
                >
                  LINKEDIN
                </a>
                <a
                  href="https://www.instagram.com/team.brandmint/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#75cdd6] transition-colors"
                >
                  INSTAGRAM
                </a>
                <a
                  href="https://www.youtube.com/@BrandmintAi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#75cdd6] transition-colors"
                >
                  YOUTUBE
                </a>
                <a
                  href="mailto:connect@brandmintai.io"
                  className="hover:text-[#75cdd6] transition-colors"
                >
                  CONNECT@BRANDMINTAI.IO
                </a>
              </div>
            </div>
          </div>

          <div className="relative z-10 max-w-6xl mx-auto w-full mt-14 sm:mt-20 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] font-mono text-white/65 sm:pr-16">
            <span>
              © {new Date().getFullYear()} {CONTACT_COPY.companyName} · {CONTACT_COPY.closingLine}
            </span>
            <div className="flex flex-wrap gap-4">
              <a href="/privacy-policy/" className="hover:text-white">
                Privacy
              </a>
              <a href="/terms-and-conditions/" className="hover:text-white">
                Terms
              </a>
              <a href="/cookie-policy/" className="hover:text-white">
                Cookies
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
