import React, { useEffect, useRef } from "react";

/* ============================================================================
   1. CHAOS-TO-ORDER CANVAS (Chapter 3)
      - Phase 1 (0.00–0.28): Soft atmospheric cyan energy particles rising
      - Phase 2 (0.28–0.58): Flowing blue-cyan 3D particle neural ribbon inside silhouette
      - Phase 3 (0.58–0.84): Dotted constellation/halftone matrix locking into order
      - Phase 4 (0.84–1.00): Giant dark obsidian, indigo-plum & cyan bokeh burst exit
   ============================================================================ */

interface ChaosOrderCanvasProps {
  progress: number; // 0..1 across Chapter 3
}

export function ChaosOrderCanvas({ progress }: ChaosOrderCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(progress);
  progressRef.current = progress;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    // Pre-generate deterministic neural ribbon particles
    const ribbonCount = 260;
    const ribbonPts = Array.from({ length: ribbonCount }, (_, i) => {
      const t = i / ribbonCount;
      return {
        t,
        strand: i % 5,
        chaosX: (Math.sin(i * 12.9898) * 0.5) * 1.1,
        chaosY: (Math.cos(i * 78.233) * 0.5) * 0.9,
        size: 1.2 + (i % 4) * 0.65,
        phase: (i * 0.37) % (Math.PI * 2),
      };
    });

    // Pre-generate constellation matrix points across oval head/torso region
    const matrixPts: { nx: number; ny: number; r: number }[] = [];
    for (let row = -8; row <= 8; row++) {
      for (let col = -6; col <= 6; col++) {
        const nx = col / 6.5;
        const ny = row / 8.5;
        const dist = (nx * nx) / 0.72 + (ny * ny) / 0.92;
        if (dist <= 1) {
          matrixPts.push({ nx, ny, r: 1.5 + (1 - dist) * 1.4 });
        }
      }
    }

    // Pre-generate giant bokeh exit spheres (dark obsidian, plum-indigo, luminous cyan)
    const bokehPalette = [
      "rgba(2, 11, 76, 0.96)",
      "rgba(8, 22, 92, 0.94)",
      "rgba(27, 32, 98, 0.90)",
      "rgba(12, 34, 88, 0.92)",
      "rgba(35, 110, 148, 0.72)",
      "rgba(117, 205, 214, 0.48)",
    ];
    const bokehSpheres = Array.from({ length: 26 }, (_, i) => {
      const angle = (i / 26) * Math.PI * 2 + (i % 3) * 0.4;
      const dist = (i % 4) * 0.24;
      return {
        x: 0.5 + Math.cos(angle) * dist * 1.15,
        y: 0.5 + Math.sin(angle) * dist * 0.95,
        maxR: 170 + (i % 5) * 85,
        delay: (i % 6) * 0.045,
        color: bokehPalette[i % bokehPalette.length],
      };
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const start = performance.now();

    const render = (now: number) => {
      const elapsed = (now - start) * 0.001;
      const p = progressRef.current;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.56;
      const cy = height * 0.44;
      const scale = Math.min(width, height);

      // Phase 2: Neural Wave Ribbon (0.20 -> 0.68)
      const waveIn = Math.max(0, Math.min(1, (p - 0.16) / 0.18));
      const waveOut = Math.max(0, Math.min(1, 1 - (p - 0.62) / 0.16));
      const waveAlpha = waveIn * waveOut;
      const orderBlend = Math.max(0, Math.min(1, (p - 0.28) / 0.24));

      if (waveAlpha > 0.01) {
        ctx.save();
        for (let i = 0; i < ribbonPts.length; i++) {
          const pt = ribbonPts[i];
          // Ordered flowing neural ribbon coordinates inside cranium/core
          const ribbonX =
            cx + (pt.t - 0.5) * scale * 0.44 + Math.cos(elapsed * 1.3 + pt.strand + pt.t * 5) * 18;
          const ribbonY =
            cy -
            scale * 0.04 +
            Math.sin(pt.t * Math.PI * 3.5 + elapsed * 1.6 + pt.strand * 0.85) * (scale * 0.095) +
            (pt.strand - 2) * 9;

          // Chaotic scattered coordinates before order kicks in
          const chaosX = cx + pt.chaosX * scale * 0.58 + Math.sin(elapsed * 1.8 + pt.phase) * 26;
          const chaosY = cy + pt.chaosY * scale * 0.42 + Math.cos(elapsed * 1.4 + pt.phase) * 26;

          const x = chaosX + (ribbonX - chaosX) * orderBlend;
          const y = chaosY + (ribbonY - chaosY) * orderBlend;

          const isCyan = pt.strand % 2 === 0;
          ctx.beginPath();
          ctx.arc(x, y, pt.size * (0.85 + orderBlend * 0.35), 0, Math.PI * 2);
          ctx.fillStyle = isCyan
            ? `rgba(72, 198, 224, ${waveAlpha * 0.85})`
            : `rgba(52, 68, 198, ${waveAlpha * 0.65})`;
          ctx.fill();
        }

        // Soft glowing ribbon curves once order locks in
        if (orderBlend > 0.25) {
          for (let s = 0; s < 3; s++) {
            ctx.beginPath();
            for (let k = 0; k <= 40; k++) {
              const t = k / 40;
              const rx = cx + (t - 0.5) * scale * 0.44;
              const ry =
                cy -
                scale * 0.04 +
                Math.sin(t * Math.PI * 3.5 + elapsed * 1.6 + s * 1.1) * (scale * 0.09) +
                (s - 1) * 14;
              if (k === 0) ctx.moveTo(rx, ry);
              else ctx.lineTo(rx, ry);
            }
            ctx.strokeStyle = `rgba(117, 205, 214, ${waveAlpha * orderBlend * 0.36})`;
            ctx.lineWidth = 1.4;
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      // Phase 3: Halftone / Constellation Face Matrix (0.54 -> 0.88)
      const matIn = Math.max(0, Math.min(1, (p - 0.52) / 0.14));
      const matOut = Math.max(0, Math.min(1, 1 - (p - 0.82) / 0.12));
      const matAlpha = matIn * matOut;

      if (matAlpha > 0.01) {
        ctx.save();
        const rx = scale * 0.18;
        const ry = scale * 0.27;
        for (let i = 0; i < matrixPts.length; i++) {
          const m = matrixPts[i];
          const pulse = Math.sin(elapsed * 2.2 + m.nx * 4 + m.ny * 3) * 0.5 + 0.5;
          const x = cx + m.nx * rx;
          const y = cy + m.ny * ry;

          ctx.beginPath();
          ctx.arc(x, y, m.r * (0.75 + pulse * 0.45), 0, Math.PI * 2);
          ctx.fillStyle =
            pulse > 0.65
              ? `rgba(117, 205, 214, ${matAlpha * 0.92})`
              : `rgba(27, 41, 120, ${matAlpha * 0.55})`;
          ctx.fill();

          // Connect horizontal neighbor lightly for structured digital-blueprint feel
          if (i + 1 < matrixPts.length) {
            const next = matrixPts[i + 1];
            if (Math.abs(next.ny - m.ny) < 0.01 && Math.abs(next.nx - m.nx) < 0.22) {
              ctx.beginPath();
              ctx.moveTo(x, y);
              ctx.lineTo(cx + next.nx * rx, cy + next.ny * ry);
              ctx.strokeStyle = `rgba(117, 205, 214, ${matAlpha * 0.22})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }
        ctx.restore();
      }

      // Phase 4: Dark Obsidian & Cyan Bokeh Burst Bridge (0.80 -> 1.00)
      const bokehT = Math.max(0, Math.min(1, (p - 0.78) / 0.22));
      if (bokehT > 0.005) {
        ctx.save();
        // Smooth radial indigo base veil
        if (bokehT > 0.45) {
          const veil = (bokehT - 0.45) / 0.55;
          ctx.fillStyle = `rgba(5, 16, 68, ${veil * 0.94})`;
          ctx.fillRect(0, 0, width, height);
        }

        for (let i = 0; i < bokehSpheres.length; i++) {
          const b = bokehSpheres[i];
          const local = Math.max(0, Math.min(1, (bokehT - b.delay * 0.5) / (1 - b.delay * 0.5)));
          const eased = 1 - Math.pow(1 - local, 3);
          const radius = b.maxR * eased * (width / 1100);
          if (radius <= 1) continue;

          const bx = b.x * width + Math.sin(elapsed + i) * 14 * (1 - eased);
          const by = b.y * height + Math.cos(elapsed * 0.8 + i) * 14 * (1 - eased);

          const grad = ctx.createRadialGradient(bx, by, radius * 0.12, bx, by, radius);
          grad.addColorStop(0, b.color);
          grad.addColorStop(0.72, b.color);
          grad.addColorStop(1, "rgba(2, 11, 76, 0)");

          ctx.beginPath();
          ctx.arc(bx, by, radius, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-20"
    />
  );
}

/* ============================================================================
   2. DIGITAL TWIN Z-TUNNEL CANVAS (Chapter 4)
      - Concentric dotted particle rings receding into a 3D Z-tunnel at center
      - Upward-drifting luminous cyan-white bokeh spheres from horizon glow
   ============================================================================ */

export function DigitalTwinTunnelCanvas({ progress }: { progress: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(progress);
  progressRef.current = progress;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const bokehOrbs = Array.from({ length: 34 }, (_, i) => ({
      x: ((i * 37.3) % 100) / 100,
      yOffset: ((i * 53.7) % 100) / 100,
      speed: 0.04 + (i % 5) * 0.015,
      r: 3 + (i % 6) * 3.8,
      alpha: 0.14 + (i % 4) * 0.12,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);
    const start = performance.now();

    const render = (now: number) => {
      const t = (now - start) * 0.001;
      const p = progressRef.current;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const baseScale = Math.min(width, height);

      // Concentric dotted organic rings receding in Z-depth
      const rings = 9;
      const dotsPerRing = 64;

      for (let r = 0; r < rings; r++) {
        // Z flows continuously forward with scroll + gentle time drift
        const rawZ = ((r / rings) + p * 1.45 + t * 0.04) % 1;
        const depth = 0.22 + rawZ * 0.95; // 0.22 (far) -> 1.17 (near)
        const rx = baseScale * 0.39 * depth;
        const ry = baseScale * 0.46 * depth;
        const ringAlpha = Math.sin(rawZ * Math.PI) * 0.72;

        for (let d = 0; d < dotsPerRing; d++) {
          const angle = (d / dotsPerRing) * Math.PI * 2 + t * 0.12 * (r % 2 === 0 ? 1 : -1);
          // Organic portrait-silhouette harmonic modulation
          const harmonic =
            1 +
            0.09 * Math.cos(angle * 2 - 0.5) +
            0.05 * Math.sin(angle * 3 + p * 4) +
            0.03 * Math.cos(angle * 5 - t);
          const x = cx + Math.cos(angle) * rx * harmonic;
          const y = cy + Math.sin(angle) * ry * harmonic;

          const dotR = (0.9 + depth * 1.35) * (d % 4 === 0 ? 1.35 : 1);
          ctx.beginPath();
          ctx.arc(x, y, dotR, 0, Math.PI * 2);
          ctx.fillStyle =
            d % 5 === 0
              ? `rgba(117, 205, 214, ${ringAlpha})`
              : `rgba(255, 255, 255, ${ringAlpha * 0.72})`;
          ctx.fill();
        }
      }

      // Luminous cyan-white bokeh spheres drifting up from the cyan bottom horizon
      for (let i = 0; i < bokehOrbs.length; i++) {
        const orb = bokehOrbs[i];
        const yNorm = 1.08 - ((orb.yOffset + t * orb.speed + p * 0.6) % 1.18);
        const xPos = orb.x * width + Math.sin(t * 0.7 + i) * 16;
        const yPos = yNorm * height;
        const edgeFade = Math.max(0, Math.min(1, (yNorm + 0.05) * 1.6)) * Math.max(0, Math.min(1, (1.05 - yNorm) * 2.5));

        const grad = ctx.createRadialGradient(xPos, yPos, 0, xPos, yPos, orb.r * 2.2);
        grad.addColorStop(0, `rgba(220, 252, 255, ${orb.alpha * edgeFade * 1.3})`);
        grad.addColorStop(0.5, `rgba(117, 205, 214, ${orb.alpha * edgeFade * 0.8})`);
        grad.addColorStop(1, "rgba(117, 205, 214, 0)");

        ctx.beginPath();
        ctx.arc(xPos, yPos, orb.r * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
}

/* ============================================================================
   3. QUANTUM CIRCUIT 3D PERSPECTIVE DOT LATTICE & COMETS (Chapter 5)
      - Receding 3D perspective rails of crisp white nodes
      - Fast cyan comet light streaks zipping across nodes
      - Upward spiraling cyan spark trails at exit into pure white
   ============================================================================ */

export function QuantumCircuitCanvas({ progress }: { progress: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(progress);
  progressRef.current = progress;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const comets = Array.from({ length: 14 }, (_, i) => ({
      col: (i % 7) - 3,
      layer: i % 2 === 0 ? -1 : 1,
      offset: (i * 0.19) % 1,
      speed: 0.36 + (i % 4) * 0.12,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);
    const start = performance.now();

    const render = (now: number) => {
      const t = (now - start) * 0.001;
      const p = progressRef.current;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.52;
      const fov = Math.min(width, height) * 0.72;

      const project = (x: number, y: number, z: number) => {
        const s = fov / Math.max(0.35, z);
        return {
          sx: cx + x * s,
          sy: cy + y * s,
          s,
        };
      };

      const zScroll = (t * 0.55 + p * 5.2) % 1;

      // Subtle receding rail lines (top & bottom planes)
      ctx.save();
      for (const planeY of [-1.05, 1.05]) {
        for (let col = -4; col <= 4; col++) {
          const x = col * 0.72;
          const pFar = project(x, planeY, 8.5);
          const pNear = project(x, planeY, 0.8);
          ctx.beginPath();
          ctx.moveTo(pFar.sx, pFar.sy);
          ctx.lineTo(pNear.sx, pNear.sy);
          ctx.strokeStyle = "rgba(117, 205, 214, 0.10)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // 3D Lattice Nodes
      for (const planeY of [-1.05, 1.05]) {
        for (let row = 0; row < 12; row++) {
          const z = 8.4 - ((row + zScroll) / 12) * 7.6;
          if (z < 0.65) continue;
          const depthAlpha = Math.max(0, Math.min(1, (8.4 - z) / 5.5)) * Math.max(0, Math.min(1, (z - 0.65) / 1.1));

          for (let col = -4; col <= 4; col++) {
            const x = col * 0.72;
            const { sx, sy, s } = project(x, planeY, z);
            if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) continue;

            const r = Math.max(1.1, Math.min(3.4, s * 0.011));
            ctx.beginPath();
            ctx.arc(sx, sy, r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${depthAlpha * 0.85})`;
            ctx.fill();
          }
        }
      }

      // Cyan Comet / Shooting-Star Light Streaks zipping along lattice rails
      for (let i = 0; i < comets.length; i++) {
        const c = comets[i];
        const phase = (c.offset + t * c.speed + p * 1.6) % 1;
        const zHead = 8.2 - phase * 7.4;
        const zTail = Math.min(8.5, zHead + 1.15);
        const x = c.col * 0.72;
        const y = c.layer * 1.05;

        const head = project(x, y, zHead);
        const tail = project(x, y, zTail);

        const grad = ctx.createLinearGradient(tail.sx, tail.sy, head.sx, head.sy);
        grad.addColorStop(0, "rgba(117, 205, 214, 0)");
        grad.addColorStop(0.7, "rgba(117, 205, 214, 0.75)");
        grad.addColorStop(1, "rgba(255, 255, 255, 0.98)");

        ctx.beginPath();
        ctx.moveTo(tail.sx, tail.sy);
        ctx.lineTo(head.sx, head.sy);
        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.max(1.4, Math.min(3.2, head.s * 0.01));
        ctx.lineCap = "round";
        ctx.stroke();

        // Bright comet head spark
        ctx.beginPath();
        ctx.arc(head.sx, head.sy, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
      }
      ctx.restore();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
}

/* ============================================================================
   4. SCROLL-SCRUBBED VERTICAL ODOMETER COUNTER (Chapter 5)
      - Vertical 0..9 digit strips inside overflow:hidden mask (exact Amaterasu mechanic)
   ============================================================================ */

export function ScrollOdometer({ value }: { value: number }) {
  const clamped = Math.max(0, Math.min(9999, Math.round(value)));
  const digits = String(clamped).padStart(4, "0").split("").map(Number);

  return (
    <div
      className="inline-flex items-center justify-center font-light tracking-[-0.04em] text-white select-none"
      style={{
        fontFamily: "var(--ama-font-display)",
        fontSize: "clamp(72px, 13vw, 172px)",
        lineHeight: 1,
      }}
      aria-label={String(clamped)}
    >
      {digits.map((digit, idx) => (
        <span
          key={idx}
          className="relative inline-block overflow-hidden"
          style={{ height: "1.02em", width: "0.64em" }}
        >
          <span
            className="flex flex-col items-center transition-transform duration-150 ease-out"
            style={{
              transform: `translateY(-${digit * 10}%)`,
            }}
          >
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
              <span
                key={n}
                className="flex items-center justify-center"
                style={{ height: "1.02em" }}
              >
                {n}
              </span>
            ))}
          </span>
        </span>
      ))}
    </div>
  );
}
