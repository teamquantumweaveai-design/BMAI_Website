import React, { useEffect, useRef } from "react";

/**
 * Signature Amaterasu-style dual-stroke S-curve vertical hairline divider
 * (soft cyan glow + crisp translucent white/indigo core stroke).
 */
export function SCurveDivider({ light = false }: { light?: boolean }) {
  return (
    <div className="ama-scurve-wrap" aria-hidden="true">
      <svg
        viewBox="0 0 140 900"
        preserveAspectRatio="none"
        className="w-full h-full"
        fill="none"
      >
        <defs>
          <filter id={light ? "amaGlowLight" : "amaGlowDark"} x="-40%" y="0%" width="180%" height="100%">
            <feGaussianBlur stdDeviation="3.5" />
          </filter>
        </defs>
        <path
          d="M 70 0 C 70 210, 42 320, 70 460 C 98 600, 70 720, 70 900"
          stroke={light ? "rgba(10, 188, 141, 0.45)" : "#78d7e1"}
          strokeWidth="2.5"
          filter={`url(#${light ? "amaGlowLight" : "amaGlowDark"})`}
          opacity="0.7"
        />
        <path
          d="M 70 0 C 70 210, 42 320, 70 460 C 98 600, 70 720, 70 900"
          stroke={light ? "rgba(27, 41, 120, 0.22)" : "rgba(255, 255, 255, 0.32)"}
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

/**
 * Living atmospheric Hero Centerpiece:
 * Futuristic BrandMint AI muse portrait backlit by a pointer-reactive cyan aura,
 * rotating sacred-geometry wireframe rings, drifting energy particles,
 * smooth 3D pointer parallax tilt, and organic breathing float.
 */
export function HeroSculptureCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let w = 0;
    let h = 0;
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    const particles = Array.from({ length: 42 }, (_, i) => ({
      angle: (i / 42) * Math.PI * 2,
      radius: 0.16 + (i % 5) * 0.055,
      speed: (i % 2 === 0 ? 1 : -1) * (0.08 + (i % 4) * 0.035),
      size: 1.2 + (i % 3) * 0.9,
      phase: i * 0.7,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      pointer.tx = e.clientX / Math.max(1, window.innerWidth);
      pointer.ty = e.clientY / Math.max(1, window.innerHeight);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    const start = performance.now();
    const render = (now: number) => {
      const t = (now - start) / 1000;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      const dx = pointer.x - 0.5;
      const dy = pointer.y - 0.5;

      // Apply smooth 3D pointer parallax + organic breathing float + subtle left-facing poise
      if (portraitWrapRef.current) {
        if (prefersReduced) {
          portraitWrapRef.current.style.transform =
            "translate3d(-50%, 0, 0) perspective(1200px) rotateY(-12deg)";
        } else {
          const floatY = Math.sin(t * 1.15) * 9;
          const swayZ = Math.sin(t * 0.65) * 0.8;
          const breathScale = 1.008 + Math.sin(t * 0.95) * 0.012;
          const tiltY = -12 + dx * 9;
          const tiltX = -dy * 6;
          const shiftX = dx * 22;
          const shiftY = dy * 14 + floatY;
          portraitWrapRef.current.style.transform = `translate3d(calc(-50% + ${shiftX.toFixed(1)}px), ${shiftY.toFixed(1)}px, 0) perspective(1200px) rotateY(${tiltY.toFixed(2)}deg) rotateX(${tiltX.toFixed(2)}deg) rotateZ(${swayZ.toFixed(2)}deg) scale(${breathScale.toFixed(4)})`;
        }
      }

      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.55 + dx * 32;
      const cy = h * 0.48 + dy * 22;
      const baseR = Math.min(w, h) * 0.34;

      // Soft luminous cyan-mint atmospheric backlight aura behind portrait
      const pulse = 0.92 + 0.08 * Math.sin(t * 1.4);
      const aura = ctx.createRadialGradient(
        cx + baseR * 0.14,
        cy - baseR * 0.12,
        baseR * 0.06,
        cx,
        cy,
        baseR * 1.55 * pulse
      );
      aura.addColorStop(0, "rgba(135, 236, 240, 0.62)");
      aura.addColorStop(0.36, "rgba(10, 188, 141, 0.25)");
      aura.addColorStop(0.68, "rgba(24, 57, 105, 0.12)");
      aura.addColorStop(1, "rgba(2, 11, 76, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.55 * pulse, 0, Math.PI * 2);
      ctx.fill();

      // Sacred-geometry overlapping orbital wireframe rings behind portrait
      const ringCount = 6;
      for (let i = 0; i < ringCount; i++) {
        const a = (i / ringCount) * Math.PI * 2 + (prefersReduced ? 0 : t * 0.08);
        const ox = cx + Math.cos(a) * baseR * 0.26;
        const oy = cy + Math.sin(a) * baseR * 0.26;
        ctx.beginPath();
        ctx.arc(ox, oy, baseR * 0.78, 0, Math.PI * 2);
        ctx.strokeStyle = i % 2 === 0 ? "rgba(255, 255, 255, 0.14)" : "rgba(117, 205, 214, 0.22)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Subtle luminous energy particles drifting along orbital paths
      particles.forEach((p) => {
        const ang = p.angle + (prefersReduced ? 0 : t * p.speed);
        const rx = w * p.radius;
        const ry = h * p.radius * 0.8;
        const px = cx + Math.cos(ang) * rx;
        const py = cy + Math.sin(ang) * ry;
        const alpha = 0.24 + 0.46 * (0.5 + 0.5 * Math.sin(t * 2 + p.phase));
        ctx.fillStyle = `rgba(145, 232, 238, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full z-[1]"
      />
      {/* Animated Hero AI Muse Portrait */}
      <div
        ref={portraitWrapRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-[-2%] left-[56%] lg:left-[57.5%] z-[2] will-change-transform"
        style={{
          transform: "translate3d(-50%, 0, 0)",
          height: "min(86vh, 800px)",
          width: "auto",
          WebkitMaskImage: "linear-gradient(180deg, #000 0%, #000 76%, transparent 100%)",
          maskImage: "linear-gradient(180deg, #000 0%, #000 76%, transparent 100%)",
        }}
      >
        <img
          src="/hero-ai-muse.png?v=3"
          alt=""
          className="h-full w-auto max-w-none object-contain"
          style={{
            filter:
              "drop-shadow(0 0 38px rgba(117, 205, 214, 0.36)) drop-shadow(0 28px 58px rgba(2, 11, 76, 0.65)) contrast(1.03) saturate(0.96)",
          }}
        />
      </div>
    </>
  );
}
