import React, { useEffect, useRef } from "react";

/* ============================================================================
   1. CHAOS-TO-ORDER CANVAS (Chapter 3)
      - Phase 1 (0.00–0.32): Scattered particle cloud drifting softly
      - Phase 2 (0.32–0.76): Particles align directly into an ordered 3D hexagonal dot-matrix sphere
      - Phase 3 (0.76–1.00): Ordered lattice shatters & expands into dark obsidian/cyan
                             bokeh cloud washing seamlessly into Chapter 4 dark polarity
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

    // Deterministic hexagonal 3D dot-matrix sphere + chaotic initial coordinates
    const latticePts: {
      hx: number;
      hy: number;
      hz: number;
      chaosX: number;
      chaosY: number;
      strand: number;
      t: number;
      r: number;
      phase: number;
      shatterAngle: number;
      shatterSpeed: number;
    }[] = [];

    let idx = 0;
    for (let row = -8; row <= 8; row++) {
      const rowOffset = Math.abs(row) % 2 === 1 ? 0.5 : 0;
      for (let col = -8; col <= 8; col++) {
        const nx = (col + rowOffset) / 7.2;
        const ny = (row * 0.866) / 7.2;
        const d2 = nx * nx + ny * ny;
        if (d2 <= 1.0) {
          const hz = Math.sqrt(Math.max(0, 1 - d2));
          const seedA = Math.sin(idx * 12.9898 + 1.7) * 43758.5453;
          const seedB = Math.cos(idx * 78.233 + 3.1) * 24634.6345;
          const randA = (seedA - Math.floor(seedA)) * 2 - 1;
          const randB = (seedB - Math.floor(seedB)) * 2 - 1;
          latticePts.push({
            hx: nx,
            hy: ny,
            hz,
            chaosX: randA * 1.45,
            chaosY: randB * 1.15,
            strand: idx % 5,
            t: (nx + 1) * 0.5,
            r: 1.35 + hz * 1.65,
            phase: (idx * 0.43) % (Math.PI * 2),
            shatterAngle: Math.atan2(ny, nx) + randA * 0.45,
            shatterSpeed: 0.65 + (Math.abs(randB) * 1.1),
          });
          idx++;
        }
      }
    }

    // Giant bokeh exit spheres (midnight navy, deep indigo, cyan glow)
    const bokehPalette = [
      "rgba(2, 11, 76, 0.97)",
      "rgba(7, 20, 88, 0.95)",
      "rgba(19, 32, 102, 0.92)",
      "rgba(10, 32, 86, 0.93)",
      "rgba(32, 106, 146, 0.76)",
      "rgba(117, 205, 214, 0.52)",
    ];
    const bokehSpheres = Array.from({ length: 30 }, (_, i) => {
      const angle = (i / 30) * Math.PI * 2 + (i % 3) * 0.35;
      const dist = 0.08 + (i % 5) * 0.19;
      return {
        x: 0.5 + Math.cos(angle) * dist * 1.2,
        y: 0.5 + Math.sin(angle) * dist * 0.95,
        maxR: 185 + (i % 5) * 90,
        delay: (i % 6) * 0.04,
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

    const smoothstep = (edge0: number, edge1: number, x: number) => {
      const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
      return t * t * (3 - 2 * t);
    };

    const render = (now: number) => {
      const elapsed = (now - start) * 0.001;
      const p = progressRef.current;

      ctx.clearRect(0, 0, width, height);

      const isNarrow = width < 900;
      const cx = isNarrow ? width * 0.72 : width * 0.68;
      const cy = height * 0.5;
      const scale = Math.min(width, height);
      const sphereR = scale * (isNarrow ? 0.24 : 0.30);

      // Phase blends (no wave/DNA strands — direct Chaos -> Ordered Hex Sphere -> Bokeh Shatter):
      // 0.00 -> 0.28: scattered chaotic particles
      // 0.26 -> 0.66: smoothly align into crisp 3D hexagonal dot-matrix sphere
      // 0.76 -> 0.98: shatter outward into expanding glowing bokeh cloud
      const hexBlend = smoothstep(0.24, 0.66, p);
      const shatterT = smoothstep(0.76, 0.98, p);
      const particleFade = Math.max(0, 1 - smoothstep(0.88, 1.0, p)) * (isNarrow ? 0.55 : 1);

      // Soft ambient cyan core aura behind the morphing lattice
      if (particleFade > 0.01) {
        const auraR = sphereR * (1.28 + shatterT * 0.9);
        const aura = ctx.createRadialGradient(cx, cy, sphereR * 0.08, cx, cy, auraR);
        aura.addColorStop(0, `rgba(117, 205, 214, ${0.20 * particleFade})`);
        aura.addColorStop(0.55, `rgba(132, 205, 238, ${0.08 * particleFade})`);
        aura.addColorStop(1, "rgba(132, 205, 238, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(cx, cy, auraR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render morphing particles across Chaos -> Ordered Hex Sphere -> Bokeh Shatter
      if (particleFade > 0.01) {
        ctx.save();
        const rotY = elapsed * 0.2 + hexBlend * 0.35;
        const cosR = Math.cos(rotY);
        const sinR = Math.sin(rotY);

        const projected: { x: number; y: number; z: number; r: number; cyan: boolean }[] = [];

        for (let i = 0; i < latticePts.length; i++) {
          const pt = latticePts[i];

          // 1. Chaotic scattered position
          const cX = cx + pt.chaosX * sphereR * 1.15 + Math.sin(elapsed * 1.3 + pt.phase) * 20;
          const cY = cy + pt.chaosY * sphereR * 0.95 + Math.cos(elapsed * 1.1 + pt.phase) * 20;

          // 2. Ordered 3D hexagonal sphere position (gentle 3D rotation)
          const rx3d = pt.hx * cosR + pt.hz * 0.25 * sinR;
          const hX = cx + rx3d * sphereR;
          const hY = cy + pt.hy * sphereR;

          // Direct smooth interpolation: Chaos -> Ordered Hex Lattice
          let x = cX + (hX - cX) * hexBlend;
          let y = cY + (hY - cY) * hexBlend;

          // 3. Shatter explosion outward into bokeh particles at exit
          if (shatterT > 0.001) {
            const burstDist = shatterT * shatterT * Math.max(width, height) * 0.65 * pt.shatterSpeed;
            x += Math.cos(pt.shatterAngle) * burstDist;
            y += Math.sin(pt.shatterAngle) * burstDist;
          }

          const pulse = Math.sin(elapsed * 2.0 + pt.hx * 4 + pt.hy * 3) * 0.5 + 0.5;
          const radius = pt.r * (0.85 + hexBlend * 0.25 + shatterT * 2.8) * (0.85 + pulse * 0.3);
          const isCyan = pt.strand % 2 === 0 || (hexBlend > 0.5 && pulse > 0.62);

          projected.push({ x, y, z: pt.hz, r: radius, cyan: isCyan });

          if (shatterT > 0.15) {
            const g = ctx.createRadialGradient(x, y, 0, x, y, radius * 2.2);
            g.addColorStop(
              0,
              isCyan
                ? `rgba(117, 205, 214, ${0.82 * particleFade})`
                : `rgba(52, 74, 198, ${0.72 * particleFade})`
            );
            g.addColorStop(1, "rgba(117, 205, 214, 0)");
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(x, y, radius * 2.2, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fillStyle = isCyan
              ? `rgba(16, 178, 166, ${(0.52 + hexBlend * 0.35) * particleFade})`
              : `rgba(27, 41, 120, ${(0.36 + hexBlend * 0.42) * particleFade})`;
            ctx.fill();
          }
        }

        // Crisp hexagonal lattice connections once particles organize into order
        const gridLineAlpha = hexBlend * (1 - shatterT) * 0.2 * (isNarrow ? 0.6 : 1);
        if (gridLineAlpha > 0.02) {
          ctx.strokeStyle = `rgba(16, 178, 166, ${gridLineAlpha})`;
          ctx.lineWidth = 0.85;
          const maxNeighborDist = (sphereR / 7.2) * 1.35;
          const maxD2 = maxNeighborDist * maxNeighborDist;
          ctx.beginPath();
          for (let i = 0; i < projected.length; i++) {
            const a = projected[i];
            for (let j = i + 1; j < Math.min(projected.length, i + 22); j++) {
              const b = projected[j];
              const dx = a.x - b.x;
              const dy = a.y - b.y;
              if (dx * dx + dy * dy <= maxD2) {
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
              }
            }
          }
          ctx.stroke();
        }

        ctx.restore();
      }

      // Phase 4: Dark Obsidian & Cyan Bokeh Burst Bridge into Chapter 4 (0.76 -> 1.00)
      const bokehT = smoothstep(0.76, 1.0, p);
      if (bokehT > 0.005) {
        ctx.save();
        if (bokehT > 0.42) {
          const veil = (bokehT - 0.42) / 0.58;
          ctx.fillStyle = `rgba(5, 15, 75, ${veil * 0.96})`;
          ctx.fillRect(0, 0, width, height);
        }

        for (let i = 0; i < bokehSpheres.length; i++) {
          const b = bokehSpheres[i];
          const local = Math.max(0, Math.min(1, (bokehT - b.delay * 0.5) / (1 - b.delay * 0.5)));
          const eased = 1 - Math.pow(1 - local, 3);
          const radius = b.maxR * eased * (width / 1080);
          if (radius <= 1) continue;

          const bx = b.x * width + Math.sin(elapsed + i) * 14 * (1 - eased);
          const by = b.y * height + Math.cos(elapsed * 0.8 + i) * 14 * (1 - eased);

          const grad = ctx.createRadialGradient(bx, by, radius * 0.1, bx, by, radius);
          grad.addColorStop(0, b.color);
          grad.addColorStop(0.7, b.color);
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
      Replicates amaterasu.ai/aleph Digital Twin transitions:
      - Nested concentric dotted rings receding in Z-depth (superposition)
      - Rising cyan-white bokeh spheres from luminous cyan bottom horizon
      - Exit (0.78 -> 1.00): Concentric rings EXPAND RAPIDLY OUTWARD past the
        camera edges (fly-through clearance into Quantum Circuit Chapter 5)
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

    const bokehOrbs = Array.from({ length: 38 }, (_, i) => ({
      x: ((i * 37.3) % 100) / 100,
      yOffset: ((i * 53.7) % 100) / 100,
      speed: 0.04 + (i % 5) * 0.015,
      r: 3 + (i % 6) * 3.8,
      alpha: 0.15 + (i % 4) * 0.12,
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

      // Exit outward expansion (0.76 -> 1.00): rings fly past the camera edges!
      const exitRaw = Math.max(0, Math.min(1, (p - 0.76) / 0.24));
      const exitExpand = exitRaw * exitRaw * 2.15;
      const exitFade = 1 - Math.max(0, (exitRaw - 0.55) / 0.45);

      const rings = 10;
      const dotsPerRing = 68;

      for (let r = 0; r < rings; r++) {
        const rawZ = (r / rings + p * 1.45 + t * 0.038) % 1;
        const depth = (0.2 + rawZ * 0.96) * (1 + exitExpand);
        const rx = baseScale * 0.4 * depth;
        const ry = baseScale * 0.47 * depth;
        const ringAlpha = Math.sin(rawZ * Math.PI) * 0.76 * exitFade;
        if (ringAlpha <= 0.01) continue;

        for (let d = 0; d < dotsPerRing; d++) {
          const angle = (d / dotsPerRing) * Math.PI * 2 + t * 0.11 * (r % 2 === 0 ? 1 : -1);
          const harmonic =
            1 +
            0.09 * Math.cos(angle * 2 - 0.5) +
            0.05 * Math.sin(angle * 3 + p * 4) +
            0.03 * Math.cos(angle * 5 - t);
          const x = cx + Math.cos(angle) * rx * harmonic;
          const y = cy + Math.sin(angle) * ry * harmonic;

          if (x < -12 || x > width + 12 || y < -12 || y > height + 12) continue;

          const dotR = (0.95 + Math.min(2.4, depth) * 1.35) * (d % 4 === 0 ? 1.35 : 1);
          ctx.beginPath();
          ctx.arc(x, y, dotR, 0, Math.PI * 2);
          ctx.fillStyle =
            d % 5 === 0
              ? `rgba(117, 205, 214, ${ringAlpha})`
              : `rgba(255, 255, 255, ${ringAlpha * 0.75})`;
          ctx.fill();
        }
      }

      // Luminous cyan-white bokeh spheres drifting up from the bottom horizon
      for (let i = 0; i < bokehOrbs.length; i++) {
        const orb = bokehOrbs[i];
        const yNorm = 1.08 - ((orb.yOffset + t * orb.speed + p * 0.65) % 1.18);
        const xPos = orb.x * width + Math.sin(t * 0.7 + i) * 16;
        const yPos = yNorm * height;
        const edgeFade =
          Math.max(0, Math.min(1, (yNorm + 0.05) * 1.6)) *
          Math.max(0, Math.min(1, (1.05 - yNorm) * 2.5)) *
          (0.35 + 0.65 * exitFade);

        const grad = ctx.createRadialGradient(xPos, yPos, 0, xPos, yPos, orb.r * 2.3);
        grad.addColorStop(0, `rgba(220, 252, 255, ${orb.alpha * edgeFade * 1.35})`);
        grad.addColorStop(0.5, `rgba(117, 205, 214, ${orb.alpha * edgeFade * 0.8})`);
        grad.addColorStop(1, "rgba(117, 205, 214, 0)");

        ctx.beginPath();
        ctx.arc(xPos, yPos, orb.r * 2.3, 0, Math.PI * 2);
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
   3. QUANTUM CIRCUIT 3D LATTICE, WARP-BLUR STREAKS & DAWN BLOOM EXIT (Chapter 5)
      Replicates amaterasu.ai/aleph Quantum Circuit transitions:
      - 4 bright corner anchor orbs + converging 3D dot lattice + cyan photon comets
      - Warp-Blur Acceleration: as odometer accelerates (0.36 -> 0.74), every 3D dot
        stretches vertically into a glowing light-streak, then SNAPS cleanly back into
        crisp spherical orbs the moment the odometer locks onto 8760
      - Exit (0.78 -> 1.00): Bright cyan-white DAWN RADIAL BLOOM erupts from bottom
        center with upward-shooting luminous particle filaments flooding into Chapter 6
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

    const comets = Array.from({ length: 16 }, (_, i) => ({
      col: (i % 7) - 3,
      layer: i % 2 === 0 ? -1 : 1,
      offset: (i * 0.17) % 1,
      speed: 0.36 + (i % 4) * 0.12,
    }));

    const dawnFilaments = Array.from({ length: 44 }, (_, i) => ({
      x: 0.08 + ((i * 23.7) % 84) / 100,
      speed: 0.55 + (i % 5) * 0.22,
      len: 42 + (i % 6) * 28,
      delay: (i % 7) * 0.035,
      w: 1.0 + (i % 3) * 0.65,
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

      // Warp-blur intensity peaks during odometer spin (0.36 -> 0.72), snaps cleanly to 0 at 0.76!
      const warpPhase = Math.max(0, Math.min(1, (p - 0.34) / 0.4));
      const warpBell = warpPhase > 0 && warpPhase < 1 ? Math.sin(warpPhase * Math.PI) : 0;
      const warpStretch = warpBell * warpBell; // crisp snap back to spheres on lock

      // Dawn radial bloom exit (0.78 -> 1.00)
      const dawnT = Math.max(0, Math.min(1, (p - 0.78) / 0.22));
      const dawnEase = dawnT * dawnT * (3 - 2 * dawnT);

      const zScroll = (t * (0.55 + warpStretch * 2.2) + p * 5.8) % 1;

      ctx.save();
      // Subtle receding rail lines
      for (const planeY of [-1.05, 1.05]) {
        for (let col = -4; col <= 4; col++) {
          const x = col * 0.72;
          const pFar = project(x, planeY, 8.5);
          const pNear = project(x, planeY, 0.8);
          ctx.beginPath();
          ctx.moveTo(pFar.sx, pFar.sy);
          ctx.lineTo(pNear.sx, pNear.sy);
          ctx.strokeStyle = `rgba(117, 205, 214, ${(0.1 + warpStretch * 0.08) * (1 - dawnEase * 0.7)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // 4 signature glowing corner anchor orbs (matching amaterasu.ai/aleph circuit framing)
      const cornerCoords: [number, number][] = [
        [width * 0.14, height * 0.2],
        [width * 0.86, height * 0.2],
        [width * 0.14, height * 0.82],
        [width * 0.86, height * 0.82],
      ];
      for (let c = 0; c < cornerCoords.length; c++) {
        const [ox, oy] = cornerCoords[c];
        const orbR = 16 + Math.sin(t * 2 + c) * 3;
        const g = ctx.createRadialGradient(ox, oy, 1, ox, oy, orbR);
        g.addColorStop(0, `rgba(255, 255, 255, ${0.95 * (1 - dawnEase * 0.85)})`);
        g.addColorStop(0.35, `rgba(117, 205, 214, ${0.55 * (1 - dawnEase * 0.85)})`);
        g.addColorStop(1, "rgba(117, 205, 214, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(ox, oy, orbR, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3D Lattice Nodes (stretch vertically into glowing light-streaks during odometer warp!)
      for (const planeY of [-1.05, 1.05]) {
        for (let row = 0; row < 12; row++) {
          const z = 8.4 - ((row + zScroll) / 12) * 7.6;
          if (z < 0.65) continue;
          const depthAlpha =
            Math.max(0, Math.min(1, (8.4 - z) / 5.5)) *
            Math.max(0, Math.min(1, (z - 0.65) / 1.1)) *
            (1 - dawnEase * 0.85);

          for (let col = -4; col <= 4; col++) {
            const x = col * 0.72;
            const { sx, sy, s } = project(x, planeY, z);
            if (sx < -24 || sx > width + 24 || sy < -40 || sy > height + 40) continue;

            const r = Math.max(1.15, Math.min(3.5, s * 0.0115));

            if (warpStretch > 0.05) {
              // Vertical motion-blur warp streak
              const streakH = r * 2 + warpStretch * Math.min(54, s * 0.11);
              const g = ctx.createLinearGradient(sx, sy - streakH * 0.5, sx, sy + streakH * 0.5);
              g.addColorStop(0, "rgba(117, 205, 214, 0)");
              g.addColorStop(0.5, `rgba(235, 252, 255, ${depthAlpha * 0.92})`);
              g.addColorStop(1, "rgba(117, 205, 214, 0)");
              ctx.strokeStyle = g;
              ctx.lineWidth = Math.max(1.2, r * 0.95);
              ctx.lineCap = "round";
              ctx.beginPath();
              ctx.moveTo(sx, sy - streakH * 0.5);
              ctx.lineTo(sx, sy + streakH * 0.5);
              ctx.stroke();
            } else {
              ctx.beginPath();
              ctx.arc(sx, sy, r, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(255, 255, 255, ${depthAlpha * 0.88})`;
              ctx.fill();
            }
          }
        }
      }

      // Cyan Comet / Photon Streaks zipping along lattice rails
      for (let i = 0; i < comets.length; i++) {
        const c = comets[i];
        const phase = (c.offset + t * (c.speed + warpStretch * 0.65) + p * 1.8) % 1;
        const zHead = 8.2 - phase * 7.4;
        const zTail = Math.min(8.5, zHead + 1.15 + warpStretch * 0.8);
        const x = c.col * 0.72;
        const y = c.layer * 1.05;

        const head = project(x, y, zHead);
        const tail = project(x, y, zTail);

        const grad = ctx.createLinearGradient(tail.sx, tail.sy, head.sx, head.sy);
        grad.addColorStop(0, "rgba(117, 205, 214, 0)");
        grad.addColorStop(0.7, `rgba(117, 205, 214, ${0.78 * (1 - dawnEase * 0.6)})`);
        grad.addColorStop(1, `rgba(255, 255, 255, ${0.98 * (1 - dawnEase * 0.6)})`);

        ctx.beginPath();
        ctx.moveTo(tail.sx, tail.sy);
        ctx.lineTo(head.sx, head.sy);
        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.max(1.4, Math.min(3.2, head.s * 0.01));
        ctx.lineCap = "round";
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(head.sx, head.sy, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${1 - dawnEase * 0.6})`;
        ctx.fill();
      }

      // Dawn Radial Bloom erupting from bottom-center + upward luminous filaments (0.78 -> 1.00)
      if (dawnEase > 0.005) {
        // 1. Upward luminous particle filaments bursting across the upper viewport
        for (let i = 0; i < dawnFilaments.length; i++) {
          const f = dawnFilaments[i];
          const local = Math.max(0, Math.min(1, (dawnEase - f.delay) / (1 - f.delay)));
          if (local <= 0.01) continue;
          const fx = f.x * width + Math.sin(t * 2 + i) * 10;
          const fy = height * (1.1 - local * (1.25 + f.speed * 0.35));
          const fLen = f.len * (0.6 + local * 0.8);
          const fAlpha = Math.sin(local * Math.PI) * 0.85;

          const fg = ctx.createLinearGradient(fx, fy + fLen, fx, fy);
          fg.addColorStop(0, "rgba(132, 205, 238, 0)");
          fg.addColorStop(0.6, `rgba(190, 242, 255, ${fAlpha})`);
          fg.addColorStop(1, `rgba(255, 255, 255, ${fAlpha})`);
          ctx.strokeStyle = fg;
          ctx.lineWidth = f.w;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(fx, fy + fLen);
          ctx.lineTo(fx, fy);
          ctx.stroke();
        }

        // 2. Expanding bottom-center cyan-white radial dawn bloom flooding to pure white
        const maxBloomR = Math.hypot(width, height) * 1.28;
        const bloomR = maxBloomR * (0.12 + dawnEase * 0.96);
        const bloomGrad = ctx.createRadialGradient(
          width * 0.5,
          height * 1.04,
          bloomR * 0.08,
          width * 0.5,
          height * 1.04,
          bloomR
        );
        bloomGrad.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1, dawnEase * 1.6)})`);
        bloomGrad.addColorStop(0.46, `rgba(232, 249, 255, ${Math.min(1, dawnEase * 1.35)})`);
        bloomGrad.addColorStop(0.75, `rgba(132, 205, 238, ${dawnEase * 0.82})`);
        bloomGrad.addColorStop(1, "rgba(132, 205, 238, 0)");
        ctx.fillStyle = bloomGrad;
        ctx.fillRect(0, 0, width, height);

        // Final seamless lock to pure #ffffff at 0.92 -> 1.00
        if (dawnEase > 0.72) {
          const lockWhite = (dawnEase - 0.72) / 0.28;
          ctx.fillStyle = `rgba(255, 255, 255, ${lockWhite})`;
          ctx.fillRect(0, 0, width, height);
        }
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
   4. LUMINOUS PARTICLE PLUMES CANVAS (Chapter 6 — Blueprint Found)
      Delicate pale-cyan & pearl particles sweeping gently upward behind typography
   ============================================================================ */

export function LuminousPlumesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (prefersReduced) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const plumes = Array.from({ length: 34 }, (_, i) => ({
      x: 0.08 + ((i * 29.3) % 84) / 100,
      yOffset: ((i * 41.7) % 100) / 100,
      speed: 0.025 + (i % 5) * 0.012,
      r: 2.2 + (i % 5) * 2.4,
      drift: 14 + (i % 4) * 10,
      alpha: 0.16 + (i % 4) * 0.08,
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
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < plumes.length; i++) {
        const pt = plumes[i];
        const yNorm = 1.06 - ((pt.yOffset + t * pt.speed) % 1.12);
        const xPos = pt.x * width + Math.sin(t * 0.55 + i) * pt.drift;
        const yPos = yNorm * height;
        const edge =
          Math.max(0, Math.min(1, yNorm * 2.2)) * Math.max(0, Math.min(1, (1.02 - yNorm) * 2.5));

        const g = ctx.createRadialGradient(xPos, yPos, 0, xPos, yPos, pt.r * 3.5);
        g.addColorStop(0, `rgba(117, 205, 214, ${pt.alpha * edge})`);
        g.addColorStop(0.55, `rgba(162, 215, 240, ${pt.alpha * edge * 0.45})`);
        g.addColorStop(1, "rgba(162, 215, 240, 0)");

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(xPos, yPos, pt.r * 3.5, 0, Math.PI * 2);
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
   5. SCROLL-SCRUBBED VERTICAL ODOMETER COUNTER (Chapter 5)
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
