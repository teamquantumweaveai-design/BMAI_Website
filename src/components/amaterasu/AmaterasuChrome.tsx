import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, X } from "lucide-react";
import { useAmaterasuTransition } from "./AmaterasuTransition";

interface AmaterasuChromeProps {
  chapterLabel: string;
  isLightHeader: boolean;
  scrollProgress: number;
  onOpen3DMachine?: () => void;
}

const SECONDARY_LINKS = [
  { label: "Solutions", href: "/solutions" },
  { label: "Business Growth", href: "/business-growth" },
  { label: "Quantum Weave", href: "/quantum-weave" },
  { label: "Academy", href: "/academy" },
  { label: "Ventures", href: "/ventures" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];

const EXTERNAL_LINKS = [
  { label: "OUR WORK", href: "/our-works/" },
  { label: "META GROWTH", href: "/meta-growth/" },
  { label: "AI WORKFORCE", href: "/ai-workforce/" },
  { label: "WHATSAPP BANGALORE", href: "/whatsapp-automation-bangalore", internal: true },
  { label: "AI AGENTS BANGALORE", href: "/ai-agents-bangalore", internal: true },
];

export default function AmaterasuChrome({
  chapterLabel,
  isLightHeader,
  scrollProgress,
  onOpen3DMachine,
}: AmaterasuChromeProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const location = useLocation();
  const { navigateWithBloom } = useAmaterasuTransition();
  const currentPath = location.pathname.replace(/\/+$/, "") || "/";

  const toggleAmbientSound = () => {
    try {
      if (!soundOn) {
        const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!audioCtxRef.current) {
          const ctx = new Ctx();
          const master = ctx.createGain();
          master.gain.setValueAtTime(0.0001, ctx.currentTime);
          master.connect(ctx.destination);

          // Soft calm harmonic drone (A2 + E3 + C#4) inspired by spatial cognition labs
          [110, 164.81, 220, 277.18].forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const oscGain = ctx.createGain();
            osc.type = idx % 2 === 0 ? "sine" : "triangle";
            osc.frequency.setValueAtTime(freq, ctx.currentTime);
            oscGain.gain.setValueAtTime(idx === 0 ? 0.04 : 0.015, ctx.currentTime);
            osc.connect(oscGain);
            oscGain.connect(master);
            osc.start();
          });

          audioCtxRef.current = ctx;
          gainRef.current = master;
        }
        if (audioCtxRef.current.state === "suspended") {
          audioCtxRef.current.resume();
        }
        gainRef.current?.gain.exponentialRampToValueAtTime(0.35, audioCtxRef.current.currentTime + 0.8);
        setSoundOn(true);
      } else {
        if (audioCtxRef.current && gainRef.current) {
          gainRef.current.gain.exponentialRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 0.5);
        }
        setSoundOn(false);
      }
    } catch {
      setSoundOn(false);
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Persistent Minimal Top HUD */}
      <header className={`ama-header ${isLightHeader ? "is-light" : ""}`}>
        <button
          type="button"
          onClick={() => navigateWithBloom("/")}
          className="ama-header-brand bg-transparent border-0 cursor-pointer p-0"
          aria-label="BrandMint AI Home"
        >
          <img src="/brandmint-symbol.png" alt="" aria-hidden="true" />
          <span className="ama-header-wordmark">BRANDMINT AI</span>
        </button>

        <div className="ama-header-right">
          <div className="ama-progress-track" aria-hidden="true">
            <div className="ama-progress-fill" />
          </div>
          <button
            type="button"
            className="ama-menu-trigger"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
          >
            <span className="ama-chapter-label">
              <AnimatePresence mode="wait">
                <motion.span
                  key={chapterLabel}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {chapterLabel}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="ama-burger-dots" aria-hidden="true">
              {Array.from({ length: 9 }).map((_, i) => (
                <i key={i} />
              ))}
            </span>
          </button>
        </div>
      </header>

                {/* Bottom-Left Scroll Cue (fades out once visitor begins scrolling) */}
      <div
        className={`ama-scroll-cue ${scrollProgress > 0.03 ? "is-hidden" : ""} ${
          isLightHeader ? "is-light" : ""
        }`}
      >
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown className="w-3.5 h-3.5" />
      </div>

      {/* Bottom-Right Ambient Audio Wave Button */}
      <button
        type="button"
        onClick={toggleAmbientSound}
        className={`ama-sound-btn ${isLightHeader ? "is-light" : ""}`}
        aria-label={soundOn ? "Mute ambient sound" : "Enable calm ambient sound"}
        aria-pressed={soundOn}
        title={soundOn ? "Ambient audio: ON" : "Ambient audio: OFF"}
      >
        <svg width="20" height="14" viewBox="0 0 24 16" fill="none" aria-hidden="true">
          {soundOn ? (
            <path
              d="M2 8 C5 2, 7 14, 10 8 C13 2, 15 14, 18 8 C20 4, 21 10, 22 8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <animate
                attributeName="d"
                dur="1.8s"
                repeatCount="indefinite"
                values="
                  M2 8 C5 2, 7 14, 10 8 C13 2, 15 14, 18 8 C20 4, 21 10, 22 8;
                  M2 8 C5 14, 7 2, 10 8 C13 14, 15 2, 18 8 C20 12, 21 6, 22 8;
                  M2 8 C5 2, 7 14, 10 8 C13 2, 15 14, 18 8 C20 4, 21 10, 22 8
                "
              />
            </path>
          ) : (
            <path
              d="M3 8 L9 8 L12 5 L15 11 L18 8 L21 8"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.75"
            />
          )}
        </svg>
      </button>

      {/* Floating Ice-White Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className="ama-nav-backdrop"
            />
            <motion.aside
              initial={{ x: "105%", opacity: 0.6 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "105%", opacity: 0.6 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              role="dialog"
              aria-modal="true"
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              className="ama-nav-drawer overscroll-contain"
              aria-label="Site navigation"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#1b2978]/10">
                  <div className="inline-flex items-center gap-2.5">
                    <img src="/brandmint-symbol.png" alt="" className="w-6 h-6 object-contain" />
                    <span className="font-mono text-[11px] font-bold tracking-[0.22em] text-[#1b2978]">
                      BRANDMINT AI
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#1b2978] hover:text-[#0abc8d] transition-colors"
                  >
                    <span>CLOSE</span>
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Flagship Atmospheric Experiences (Amaterasu Vision / Journey pair) */}
                <nav className="mt-7 flex flex-col gap-1" aria-label="Primary experiences">
                  {[
                    { label: "Vision", href: "/" },
                    { label: "Journey", href: "/journey" },
                  ].map((item) => {
                    const isActive = currentPath === item.href;
                    return (
                      <button
                        key={item.href}
                        type="button"
                        onClick={() => {
                          setMenuOpen(false);
                          navigateWithBloom(item.href);
                        }}
                        aria-current={isActive ? "page" : undefined}
                        className={`group flex items-center justify-between py-1.5 text-left text-3xl font-light transition-colors bg-transparent border-0 cursor-pointer ${
                          isActive
                            ? "text-[#1b2978]"
                            : "text-[#1b2978]/45 hover:text-[#1b2978]"
                        }`}
                        style={{ fontFamily: "var(--ama-font-display)" }}
                      >
                        <span>{item.label}</span>
                        <ArrowRight
                          className={`w-4 h-4 transition-all text-[#0abc8d] ${
                            isActive
                              ? "opacity-100 translate-x-0"
                              : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                          }`}
                        />
                      </button>
                    );
                  })}
                </nav>

                {/* BrandMint Site Pages */}
                <nav className="mt-5 pt-5 border-t border-[#1b2978]/10 flex flex-col gap-1.5" aria-label="BrandMint pages">
                  {SECONDARY_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center justify-between py-1 text-lg font-light text-[#1b2978]/80 hover:text-[#0abc8d] transition-colors"
                      style={{ fontFamily: "var(--ama-font-display)" }}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#0abc8d]" />
                    </Link>
                  ))}
                </nav>

                {/* Secondary Uppercase Links */}
                <div className="mt-7 pt-5 border-t border-[#1b2978]/10 flex flex-col gap-2.5">
                  {EXTERNAL_LINKS.map((item) =>
                    item.internal ? (
                      <Link
                        key={item.href}
                        to={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[#1b2978]/75 hover:text-[#0abc8d] transition-colors"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <a
                        key={item.href}
                        href={item.href}
                        className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[#1b2978]/75 hover:text-[#0abc8d] transition-colors"
                      >
                        {item.label} ↗
                      </a>
                    )
                  )}
                </div>
              </div>

              {/* Drawer Actions */}
              <div className="mt-8 pt-5 border-t border-[#1b2978]/10 flex flex-col gap-2.5">
                <Link
                  to="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="ama-pill-btn justify-center w-full"
                >
                  <span className="ama-dot" />
                  <span>Book Discovery Call</span>
                </Link>
                {onOpen3DMachine && (
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpen3DMachine();
                    }}
                    className="ama-pill-outline is-light justify-center w-full"
                  >
                    <span>⚡ Launch 3D Pipeline Machine</span>
                  </button>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
