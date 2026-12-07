/**
 * BrandMintHero3D.tsx — Self-Contained Drop-In 3D Kinetic Hero Animation
 * =========================================================================
 * Dependencies (React 18+ / 19+):
 *   three @react-three/fiber @react-three/drei @react-three/postprocessing postprocessing
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Environment,
  Lightformer,
  Line,
  MeshReflectorMaterial,
  RoundedBox,
} from '@react-three/drei';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

/* ============================================================================
   1. TYPES & UTILITIES
   ============================================================================ */

export interface BrandMintHero3DProps {
  /** Enables the 5-chapter sticky scroll camera crane (default: true) */
  scrollChoreography?: boolean;
  /** Container height when scrollChoreography is false (default: '100vh') */
  height?: string;
  /** Shows the bottom interactive chapter switcher & Simulate button (default: true) */
  showControls?: boolean;
  /** Visual studio theme ('light' pearl studio or 'dark' obsidian) */
  theme?: 'light' | 'dark';
  /** Optional externally driven scroll progress (0..1) when embedded inside a custom sticky track */
  externalProgress?: number;
  /** Optional callback fired when a chapter button is clicked while using externalProgress */
  onJumpChapter?: (chapterIndex: number) => void;
  /** Optional callback fired whenever active chapter index (0..4) changes */
  onChapterChange?: (chapterIndex: number) => void;
  /** Primary luminous accent color (default: '#0ABC8D' in light, '#2AF5B8' in dark) */
  accentColor?: string;
  /** Secondary luminous accent color (default: '#3423B8' in light, '#818CF8' in dark) */
  secondaryColor?: string;
  /** Optional custom hero headline/CTA overlay rendered in the upper hero region */
  heroOverlay?: React.ReactNode;
}

const CHAPTERS = [
  { index: '00', label: 'Full System' },
  { index: '01', label: 'WhatsApp Enquiry' },
  { index: '02', label: 'AI Agent & CRM' },
  { index: '03', label: 'Follow-Ups & Booking' },
  { index: '04', label: 'Owner Clarity' },
];

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - clamp01(t), 3);
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutBack(t: number) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function hexToRgba(hex: string, alpha: number) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16) || 42;
  const g = parseInt(clean.substring(2, 4), 16) || 245;
  const b = parseInt(clean.substring(4, 6), 16) || 184;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/* ============================================================================
   2. WEBGL ERROR BOUNDARY
   ============================================================================ */

class SceneErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback?: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback?: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

/* ============================================================================
   3. HIGH-DPI LIVE ANIMATED CANVAS SCREEN RENDERERS
   ============================================================================ */

function drawRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function createDynamicCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return { canvas, ctx, texture };
}

class LiveWhatsAppScreen {
  readonly texture: THREE.CanvasTexture;
  private ctx: CanvasRenderingContext2D;

  constructor() {
    const { ctx, texture } = createDynamicCanvas(512, 920);
    this.ctx = ctx;
    this.texture = texture;
  }

  update(time: number, phase: number, accent: string, secondary: string) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, 512, 920);

    const bg = ctx.createLinearGradient(0, 0, 0, 920);
    bg.addColorStop(0, '#091118');
    bg.addColorStop(1, '#05080E');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 920);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 20px system-ui, -apple-system, sans-serif';
    ctx.fillText('11:24', 36, 46);

    const pulse = 0.65 + 0.35 * Math.sin(time * 5);
    ctx.fillStyle = hexToRgba(accent, pulse);
    ctx.beginPath();
    ctx.arc(466, 38, 7, 0, Math.PI * 2);
    ctx.fill();

    // Header
    ctx.fillStyle = '#0F1A24';
    ctx.fillRect(0, 68, 512, 108);
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(0, 175, 512, 2);

    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(62, 122, 29, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#041114';
    ctx.font = '700 24px system-ui, sans-serif';
    ctx.fillText('BM', 43, 130);

    ctx.fillStyle = '#F8FAFC';
    ctx.font = '700 25px system-ui, sans-serif';
    ctx.fillText('BrandMint AI', 110, 118);
    ctx.fillStyle = accent;
    ctx.font = '600 17px ui-monospace, monospace';
    ctx.fillText(phase < 0.22 ? '● INBOUND ENQUIRY...' : '● AI AGENT ACTIVE', 110, 148);

    // Bubble 1: Incoming Message
    const b1 = easeOutCubic(phase / 0.14);
    const b1Y = 210 + (1 - b1) * 34;
    ctx.save();
    ctx.globalAlpha = 0.35 + 0.65 * b1;
    drawRoundRect(ctx, 28, b1Y, 404, 144, 22);
    ctx.fillStyle = '#162432';
    ctx.fill();
    ctx.strokeStyle = phase < 0.22 ? hexToRgba(accent, 0.72) : 'rgba(255,255,255,0.09)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = secondary;
    ctx.font = '600 16px ui-monospace, monospace';
    ctx.fillText('WHATSAPP · WEB · ADS', 50, b1Y + 34);
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '500 22px system-ui, sans-serif';
    ctx.fillText('Customer enquires on WhatsApp,', 50, b1Y + 74);
    ctx.fillText('website or Meta Ads in 1 place.', 50, b1Y + 106);
    ctx.restore();

    // Typing Indicator -> Instant AI Reply
    if (phase >= 0.1 && phase < 0.22) {
      drawRoundRect(ctx, 300, 384, 180, 66, 22);
      ctx.fillStyle = hexToRgba(accent, 0.14);
      ctx.fill();
      ctx.strokeStyle = hexToRgba(accent, 0.55);
      ctx.lineWidth = 2;
      ctx.stroke();
      for (let i = 0; i < 3; i++) {
        const dotBounce = Math.sin(time * 10 - i * 1.1) * 5;
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(356 + i * 32, 417 + dotBounce, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (phase >= 0.22) {
      const b2 = easeOutCubic((phase - 0.22) / 0.12);
      const b2Y = 384 + (1 - b2) * 32;
      ctx.save();
      ctx.globalAlpha = b2;
      drawRoundRect(ctx, 78, b2Y, 406, 174, 22);
      ctx.fillStyle = hexToRgba(accent, 0.14);
      ctx.fill();
      ctx.strokeStyle = hexToRgba(accent, 0.65);
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.font = '600 16px ui-monospace, monospace';
      ctx.fillText('AI AGENT REPLIES INSTANTLY', 102, b2Y + 36);
      ctx.fillStyle = '#F8FAFC';
      ctx.font = '500 22px system-ui, sans-serif';
      ctx.fillText('Accurate answers sent. Details', 102, b2Y + 78);
      ctx.fillText('saved & your team notified.', 102, b2Y + 112);
      ctx.fillStyle = accent;
      ctx.font = '700 16px ui-monospace, monospace';
      ctx.fillText('VERIFIED ✓✓', 345, b2Y + 150);
      ctx.restore();
    }

    // Confirmation Card
    const b3 = phase >= 0.56 ? easeOutCubic((phase - 0.56) / 0.14) : 0.3;
    ctx.save();
    ctx.globalAlpha = b3;
    drawRoundRect(ctx, 28, 600, 456, 152, 22);
    ctx.fillStyle = phase >= 0.62 ? hexToRgba(accent, 0.12) : '#101725';
    ctx.fill();
    ctx.strokeStyle = phase >= 0.62 ? hexToRgba(accent, 0.8) : 'rgba(255,255,255,0.08)';
    ctx.lineWidth = phase >= 0.62 ? 3 : 1.5;
    ctx.stroke();

    ctx.fillStyle = phase >= 0.62 ? accent : '#64748B';
    ctx.font = '700 17px ui-monospace, monospace';
    ctx.fillText(phase >= 0.62 ? '● PIPELINE CONFIRMED ✓' : '○ SYNCING WORKFLOW...', 54, 640);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 26px system-ui, sans-serif';
    ctx.fillText('Enquiry Captured', 54, 682);
    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 20px system-ui, sans-serif';
    ctx.fillText('Zero lost leads · Connected flow', 54, 722);
    ctx.restore();

    // Bottom live activity scan bar
    drawRoundRect(ctx, 28, 810, 456, 70, 35);
    ctx.fillStyle = '#131C2A';
    ctx.fill();
    const scanX = 56 + ((time * 140) % 360);
    const barGrad = ctx.createLinearGradient(scanX - 60, 0, scanX + 60, 0);
    barGrad.addColorStop(0, hexToRgba(accent, 0));
    barGrad.addColorStop(0.5, hexToRgba(accent, 0.55));
    barGrad.addColorStop(1, hexToRgba(accent, 0));
    ctx.fillStyle = barGrad;
    ctx.fillRect(52, 872, 408, 4);

    ctx.fillStyle = '#64748B';
    ctx.font = '500 18px ui-monospace, monospace';
    ctx.fillText('AUTONOMOUS INTAKE ACTIVE', 58, 852);

    this.texture.needsUpdate = true;
  }

  dispose() {
    this.texture.dispose();
  }
}

class LiveAIScannerScreen {
  readonly texture: THREE.CanvasTexture;
  private ctx: CanvasRenderingContext2D;

  constructor() {
    const { ctx, texture } = createDynamicCanvas(640, 440);
    this.ctx = ctx;
    this.texture = texture;
  }

  update(time: number, phase: number, accent: string, secondary: string) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, 640, 440);

    const bg = ctx.createLinearGradient(0, 0, 640, 440);
    bg.addColorStop(0, '#080D1B');
    bg.addColorStop(1, '#071B1E');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 640, 440);

    const isScanning = phase >= 0.22 && phase <= 0.54;
    const scanPct = isScanning ? clamp01((phase - 0.22) / 0.28) : phase > 0.54 ? 1 : 0.18;

    ctx.strokeStyle = isScanning ? hexToRgba(accent, 0.88) : hexToRgba(accent, 0.34);
    ctx.lineWidth = isScanning ? 5 : 3;
    ctx.strokeRect(10, 10, 620, 420);

    ctx.fillStyle = accent;
    ctx.font = '700 18px ui-monospace, monospace';
    ctx.fillText(isScanning ? '⚡ AI AGENT PROCESSING...' : 'AI AGENT · LEAD CAPTURE', 34, 50);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 32px system-ui, sans-serif';
    ctx.fillText('Reply, Qualify & Save CRM', 34, 92);

    // Live Oscilloscope Waveform
    drawRoundRect(ctx, 34, 110, 572, 68, 12);
    ctx.fillStyle = 'rgba(4, 10, 18, 0.88)';
    ctx.fill();
    ctx.strokeStyle = hexToRgba(accent, 0.26);
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.beginPath();
    const amp = isScanning ? 22 : 9;
    for (let x = 44; x <= 596; x += 6) {
      const norm = (x - 44) / 552;
      const env = Math.sin(norm * Math.PI);
      const y =
        144 +
        Math.sin(norm * 22 - time * 9.5) * amp * env +
        Math.cos(norm * 11 + time * 6.0) * (amp * 0.45) * env;
      if (x === 44) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = isScanning ? accent : secondary;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Progress Bar
    drawRoundRect(ctx, 34, 192, 572, 10, 5);
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fill();
    drawRoundRect(ctx, 34, 192, Math.max(24, 572 * scanPct), 10, 5);
    ctx.fillStyle = accent;
    ctx.fill();

    const rows = [
      { label: 'STEP 01', val: 'UNDERSTAND & CAPTURE', threshold: 0.25, color: secondary },
      { label: 'STEP 02', val: 'SAVE RECORD & NOTIFY TEAM', threshold: 0.34, color: accent },
      { label: 'CUSTOMER RECORD', val: 'SAVED ✓', threshold: 0.44, color: '#E2E8F0' },
    ];

    rows.forEach((row, idx) => {
      const y = 220 + idx * 64;
      const active = phase >= row.threshold;
      drawRoundRect(ctx, 34, y, 572, 50, 12);
      ctx.fillStyle = active ? hexToRgba(accent, 0.12) : 'rgba(255,255,255,0.035)';
      ctx.fill();
      if (active) {
        ctx.strokeStyle = hexToRgba(accent, 0.48);
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      ctx.fillStyle = '#94A3B8';
      ctx.font = '600 17px ui-monospace, monospace';
      ctx.fillText(row.label, 52, y + 32);

      ctx.fillStyle = active ? row.color : '#475569';
      ctx.font = '700 19px ui-monospace, monospace';
      ctx.textAlign = 'right';
      ctx.fillText(active ? row.val : 'PENDING...', 588, y + 32);
      ctx.textAlign = 'left';
    });

    this.texture.needsUpdate = true;
  }

  dispose() {
    this.texture.dispose();
  }
}

class LiveOwnerDashboardScreen {
  readonly texture: THREE.CanvasTexture;
  private ctx: CanvasRenderingContext2D;

  constructor() {
    const { ctx, texture } = createDynamicCanvas(1024, 560);
    this.ctx = ctx;
    this.texture = texture;
  }

  update(time: number, phase: number, enquiries: number, bookings: number, accent: string, secondary: string) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, 1024, 560);

    const bg = ctx.createLinearGradient(0, 0, 1024, 560);
    bg.addColorStop(0, '#070C18');
    bg.addColorStop(1, '#09141F');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 560);

    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < 1024; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 560);
      ctx.stroke();
    }
    for (let y = 0; y < 560; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    const surging = phase >= 0.78;
    const dotPulse = 0.55 + 0.45 * Math.sin(time * 6);
    ctx.fillStyle = hexToRgba(accent, dotPulse);
    ctx.beginPath();
    ctx.arc(48, 52, 9, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = accent;
    ctx.font = '700 21px ui-monospace, monospace';
    ctx.fillText(
      surging ? '⚡ NEW BOOKING LOGGED · SYNCED' : 'YOU SEE WHAT IS WORKING · OWNER REPORTS',
      72,
      60
    );

    ctx.fillStyle = '#94A3B8';
    ctx.textAlign = 'right';
    ctx.fillText('BRANDMINT AI', 976, 60);
    ctx.textAlign = 'left';

    const kpis = [
      { label: 'ENQUIRIES CAPTURED', value: `${enquiries}`, sub: 'WhatsApp · Web · Ads', color: '#FFFFFF' },
      { label: 'BOOKINGS & WORK', value: `${bookings}`, sub: 'Completed automatically', color: accent },
      { label: 'SYSTEM UPTIME', value: '99.9%', sub: '100% systems-first', color: secondary },
    ];

    kpis.forEach((k, idx) => {
      const x = 44 + idx * 320;
      drawRoundRect(ctx, x, 102, 296, 166, 20);
      ctx.fillStyle = surging && idx === 1 ? hexToRgba(accent, 0.16) : 'rgba(255,255,255,0.04)';
      ctx.fill();
      ctx.strokeStyle =
        surging && idx === 1
          ? hexToRgba(accent, 0.95)
          : idx === 1
          ? hexToRgba(accent, 0.45)
          : 'rgba(255,255,255,0.09)';
      ctx.lineWidth = surging && idx === 1 ? 3 : 2;
      ctx.stroke();

      ctx.fillStyle = '#94A3B8';
      ctx.font = '600 16px ui-monospace, monospace';
      ctx.fillText(k.label, x + 24, 142);

      ctx.fillStyle = k.color;
      ctx.font = '700 56px system-ui, sans-serif';
      ctx.fillText(k.value, x + 24, 212);

      ctx.fillStyle = '#64748B';
      ctx.font = '500 18px system-ui, sans-serif';
      ctx.fillText(k.sub, x + 24, 248);
    });

    // Live Chart
    drawRoundRect(ctx, 44, 300, 936, 218, 22);
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    ctx.fill();
    ctx.strokeStyle = surging ? hexToRgba(accent, 0.52) : 'rgba(255,255,255,0.09)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 18px ui-monospace, monospace';
    ctx.fillText('ENQUIRIES → BOOKINGS → COMPLETED WORK · IMPROVE & SCALE', 74, 340);

    const pts: [number, number][] = [
      [78, 482],
      [198, 464 + Math.sin(time * 2.2) * 4],
      [322, 444 + Math.cos(time * 2.5) * 5],
      [452, 412 + Math.sin(time * 2.8 + 1) * 5],
      [584, 394 + Math.cos(time * 2.4 + 2) * 4],
      [712, 366 + Math.sin(time * 3.1) * 5],
      [836, 344 + Math.cos(time * 2.9) * 4],
      [944, surging ? 316 : 326],
    ];

    const grad = ctx.createLinearGradient(0, 315, 0, 505);
    grad.addColorStop(0, surging ? hexToRgba(accent, 0.48) : hexToRgba(accent, 0.28));
    grad.addColorStop(1, hexToRgba(accent, 0));
    ctx.beginPath();
    ctx.moveTo(pts[0][0], 504);
    pts.forEach(([px, py]) => ctx.lineTo(px, py));
    ctx.lineTo(pts[pts.length - 1][0], 504);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5;
    ctx.stroke();

    const sweepT = (time * 0.28) % 1;
    const sweepX = 78 + sweepT * (944 - 78);
    ctx.strokeStyle = hexToRgba(accent, 0.35);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sweepX, 350);
    ctx.lineTo(sweepX, 504);
    ctx.stroke();

    const segFloat = sweepT * (pts.length - 1);
    const segIdx = Math.min(pts.length - 2, Math.floor(segFloat));
    const localT = segFloat - segIdx;
    const beadX = pts[segIdx][0] + (pts[segIdx + 1][0] - pts[segIdx][0]) * localT;
    const beadY = pts[segIdx][1] + (pts[segIdx + 1][1] - pts[segIdx][1]) * localT;

    ctx.fillStyle = hexToRgba(accent, 0.4);
    ctx.beginPath();
    ctx.arc(beadX, beadY, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(beadX, beadY, 6, 0, Math.PI * 2);
    ctx.fill();

    this.texture.needsUpdate = true;
  }

  dispose() {
    this.texture.dispose();
  }
}

function createBadgeTexture(tag: string, title: string, sub: string, accent: string) {
  const { ctx, texture } = createDynamicCanvas(512, 256);
  ctx.fillStyle = '#0B101D';
  ctx.fillRect(0, 0, 512, 256);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 512, 12);

  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(44, 66, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = '700 22px ui-monospace, monospace';
  ctx.fillText(tag, 68, 74);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 38px system-ui, sans-serif';
  ctx.fillText(title, 36, 146);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 24px system-ui, sans-serif';
  ctx.fillText(sub, 36, 202);
  texture.needsUpdate = true;
  return texture;
}

function createCRMCardTexture(id: string, company: string, stage: string, accent: string) {
  const { ctx, texture } = createDynamicCanvas(512, 240);
  ctx.fillStyle = '#0E1526';
  ctx.fillRect(0, 0, 512, 240);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 14, 240);

  ctx.fillStyle = accent;
  ctx.font = '700 20px ui-monospace, monospace';
  ctx.fillText(`RECORD · ${id}`, 38, 54);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 33px system-ui, sans-serif';
  ctx.fillText(company, 38, 114);

  drawRoundRect(ctx, 38, 148, 330, 52, 26);
  ctx.fillStyle = hexToRgba(accent, 0.18);
  ctx.fill();
  ctx.fillStyle = accent;
  ctx.font = '700 20px ui-monospace, monospace';
  ctx.fillText(`● ${stage}`, 60, 182);
  texture.needsUpdate = true;
  return texture;
}

function createCalendarHeaderTexture(bookings: number, accent: string) {
  const { ctx, texture } = createDynamicCanvas(640, 200);
  ctx.fillStyle = '#0B111E';
  ctx.fillRect(0, 0, 640, 200);

  ctx.fillStyle = accent;
  ctx.font = '700 19px ui-monospace, monospace';
  ctx.fillText('FOLLOW-UPS & APPOINTMENTS', 34, 52);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 39px system-ui, sans-serif';
  ctx.fillText(`${bookings} On-Time Bookings`, 34, 116);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 20px system-ui, sans-serif';
  ctx.fillText('Reminders go out automatically · Land on calendar', 34, 166);
  texture.needsUpdate = true;
  return texture;
}

/* ============================================================================
   4. CONTINUOUS SCROLL CAMERA CRANE
   ============================================================================ */

function ContinuousCameraCrane({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const { camera } = useThree();
  const introRef = useRef(0);
  const smoothScroll = useRef(0);
  const currentTarget = useRef(new THREE.Vector3(0.1, 0.32, 0));

  const { posCurve, targetCurve } = useMemo(() => {
    const pos = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0.1, 2.25, 13.6),
        new THREE.Vector3(-4.55, 1.38, 6.75),
        new THREE.Vector3(-1.42, 1.48, 6.75),
        new THREE.Vector3(1.68, 1.42, 6.55),
        new THREE.Vector3(4.52, 1.45, 6.95),
      ],
      false,
      'centripetal'
    );
    const tgt = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0.1, 0.32, 0.0),
        new THREE.Vector3(-4.85, 0.42, 0.2),
        new THREE.Vector3(-1.42, 0.45, 0.15),
        new THREE.Vector3(1.7, 0.38, 0.18),
        new THREE.Vector3(4.6, 0.42, -0.05),
      ],
      false,
      'centripetal'
    );
    return { posCurve: pos, targetCurve: tgt };
  }, []);

  const tmpPos = useMemo(() => new THREE.Vector3(), []);
  const tmpTgt = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    introRef.current = Math.min(1, introRef.current + dt * 0.78);
    const introEase = 1 - Math.pow(1 - introRef.current, 3);

    smoothScroll.current = THREE.MathUtils.damp(
      smoothScroll.current,
      clamp01(scrollProgressRef.current),
      4.8,
      dt
    );

    posCurve.getPoint(smoothScroll.current, tmpPos);
    targetCurve.getPoint(smoothScroll.current, tmpTgt);

    const aspect = state.size.width / Math.max(1, state.size.height);
    // Weight: 1 at 00 Full System, smoothly fades to 0 as camera zooms into stations 01..04
    const fullSystemWeight = clamp01(1 - smoothScroll.current * 4);
    const zoomedWeight = 1 - fullSystemWeight;

    // Fit the 13.8-unit monolith cleanly to ~88% of viewport width on every aspect ratio
    const idealFullZ = Math.max(11.4, Math.min(24.0, 2.07 + 23.4 / Math.max(0.55, aspect)));
    const fullZDelta = (idealFullZ - 13.6) * fullSystemWeight;

    const isPhone = state.size.width < 640;
    const isNarrow = state.size.width < 960;
    const narrowZoomPull = (isPhone ? 3.4 : isNarrow ? 1.5 : 0) * zoomedWeight;
    const shortRatio = Math.max(0, Math.min(1, (760 - state.size.height) / 240));
    const shortZPull = shortRatio * 1.25 * zoomedWeight;
    const shortYShift = shortRatio * 0.18 * zoomedWeight;

    const breathY = Math.sin(state.clock.elapsedTime * 0.7) * 0.045;
    const px = state.pointer.x * 0.34;
    const py = state.pointer.y * 0.14;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, tmpPos.x + px, 5.5, dt);
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      tmpPos.y + shortYShift + breathY + py + (1 - introEase) * 1.6,
      5.5,
      dt
    );
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      tmpPos.z + fullZDelta + narrowZoomPull + shortZPull + (1 - introEase) * 2.4,
      5.5,
      dt
    );

    currentTarget.current.x = THREE.MathUtils.damp(currentTarget.current.x, tmpTgt.x, 5.5, dt);
    currentTarget.current.y = THREE.MathUtils.damp(
      currentTarget.current.y,
      tmpTgt.y + shortYShift,
      5.5,
      dt
    );
    currentTarget.current.z = THREE.MathUtils.damp(currentTarget.current.z, tmpTgt.z, 5.5, dt);
    camera.lookAt(currentTarget.current);
  });

  return null;
}

/* ============================================================================
   5. KINETIC 4-STATION 3D PIPELINE MACHINE
   ============================================================================ */

function KineticPipelineMachine({
  enquiries,
  bookings,
  pulseNonce,
  accent,
  secondary,
  isLight,
}: {
  enquiries: number;
  bookings: number;
  pulseNonce: number;
  accent: string;
  secondary: string;
  isLight: boolean;
}) {
  const deckRef = useRef<THREE.Group>(null);
  const introRef = useRef(0);
  const cycleRef = useRef(0.05);
  const lastNonceRef = useRef(pulseNonce);
  const screenTickRef = useRef(0);

  const screen1 = useMemo(() => new LiveWhatsAppScreen(), []);
  const screen2 = useMemo(() => new LiveAIScannerScreen(), []);
  const screen4 = useMemo(() => new LiveOwnerDashboardScreen(), []);

  const metaTex = useMemo(() => createBadgeTexture('META ADS', 'Ad Leads', 'Arrive in one place', secondary), [secondary]);
  const webTex = useMemo(() => createBadgeTexture('WEBSITE', 'Web Forms', 'Unified inbox intake', accent), [accent]);
  const reminderTex = useMemo(() => createBadgeTexture('AUTO REMINDER', 'Sent On Time', 'Zero manual chasing ✓', accent), [accent]);
  const card1Tex = useMemo(() => createCRMCardTexture('01', 'TAG', 'RECORD SAVED', accent), [accent]);
  const card2Tex = useMemo(() => createCRMCardTexture('02', 'Minibé Indiranagar', 'BOOKING SET', secondary), [secondary]);
  const card3Tex = useMemo(() => createCRMCardTexture('03', 'Bluewater Sports', 'FOLLOW-UP ON TIME', accent), [accent]);
  const calHeaderTex = useMemo(() => createCalendarHeaderTexture(bookings, accent), [bookings, accent]);

  useEffect(() => {
    screen1.update(0, 0.08, accent, secondary);
    screen2.update(0, 0.08, accent, secondary);
    screen4.update(0, 0.08, enquiries, bookings, accent, secondary);
  }, [screen1, screen2, screen4, enquiries, bookings, accent, secondary]);

  useEffect(() => {
    return () => {
      screen1.dispose();
      screen2.dispose();
      screen4.dispose();
      metaTex.dispose();
      webTex.dispose();
      reminderTex.dispose();
      card1Tex.dispose();
      card2Tex.dispose();
      card3Tex.dispose();
    };
  }, [screen1, screen2, screen4, metaTex, webTex, reminderTex, card1Tex, card2Tex, card3Tex]);

  useEffect(() => {
    return () => calHeaderTex.dispose();
  }, [calHeaderTex]);

  // Kinetic Mesh Refs
  const phoneRef = useRef<THREE.Group>(null);
  const metaRef = useRef<THREE.Group>(null);
  const webRef = useRef<THREE.Group>(null);
  const shockwaveRef = useRef<THREE.Mesh>(null);
  const shockMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const flyingMsgRef = useRef<THREE.Group>(null);
  const trailRefs = useRef<(THREE.Mesh | null)[]>([]);
  const irisOuterRef = useRef<THREE.Mesh>(null);
  const irisInnerRef = useRef<THREE.Mesh>(null);
  const laserPlaneRef = useRef<THREE.Mesh>(null);
  const laserMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const flyingCrmRef = useRef<THREE.Group>(null);
  const crmSlot1Ref = useRef<THREE.Group>(null);
  const crmSlot2Ref = useRef<THREE.Group>(null);
  const arc23Ref = useRef<THREE.Mesh>(null);
  const arc34Ref = useRef<THREE.Mesh>(null);
  const calTileRefs = useRef<(THREE.Mesh | null)[]>([]);
  const reminderCardRef = useRef<THREE.Group>(null);
  const calShockRef = useRef<THREE.Mesh>(null);
  const calShockMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const pillarCoreRefs = useRef<(THREE.Mesh | null)[]>([]);
  const pillarCapRefs = useRef<(THREE.Mesh | null)[]>([]);
  const sweepLightRef = useRef<THREE.PointLight>(null);
  const intakePacketA = useRef<THREE.Mesh>(null);
  const intakePacketB = useRef<THREE.Mesh>(null);

  const {
    msgArc,
    msgArcPts,
    crmFlipCurve,
    arc23Curve,
    arc23Pts,
    arc34Curve,
    arc34Pts,
    intakeCurveA,
    intakePtsA,
    intakeCurveB,
    intakePtsB,
  } = useMemo(() => {
    const mArc = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.2, 0.25, 0.45),
      new THREE.Vector3(-3.35, 1.35, 0.55),
      new THREE.Vector3(-2.35, 1.15, 0.2),
      new THREE.Vector3(-1.45, 0.25, -0.05),
    ]);
    const cFlip = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.45, 0.12, -0.1),
      new THREE.Vector3(-1.32, 0.95, 0.55),
      new THREE.Vector3(-1.27, -0.46, 1.13),
    ]);
    const a23 = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-1.15, -0.35, 0.95),
      new THREE.Vector3(0.25, 1.25, 0.75),
      new THREE.Vector3(1.88, -0.32, 0.35)
    );
    const a34 = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(2.1, 0.1, 0.2),
      new THREE.Vector3(3.35, 1.2, 0.25),
      new THREE.Vector3(4.45, 0.25, -0.15)
    );
    const inA = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-5.65, 0.72, -0.35),
      new THREE.Vector3(-5.1, 0.3, -0.05),
      new THREE.Vector3(-4.5, 0.05, 0.25)
    );
    const inB = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-5.55, -0.32, 0.95),
      new THREE.Vector3(-5.0, -0.45, 0.6),
      new THREE.Vector3(-4.5, -0.25, 0.32)
    );
    const toPts = (c: THREE.Curve<THREE.Vector3>, n = 44) =>
      c.getPoints(n).map((p) => [p.x, p.y, p.z] as [number, number, number]);

    return {
      msgArc: mArc,
      msgArcPts: toPts(mArc, 48),
      crmFlipCurve: cFlip,
      arc23Curve: a23,
      arc23Pts: toPts(a23, 36),
      arc34Curve: a34,
      arc34Pts: toPts(a34, 36),
      intakeCurveA: inA,
      intakePtsA: toPts(inA, 22),
      intakeCurveB: inB,
      intakePtsB: toPts(inB, 22),
    };
  }, []);

  const calSlots = useMemo(() => {
    const bookedIndices = new Set([1, 4, 6, 9, 10]);
    const list: { x: number; y: number; booked: boolean; isActiveTarget: boolean; distFromTarget: number }[] = [];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 4; c++) {
        const idx = r * 4 + c;
        list.push({
          x: -0.66 + c * 0.44,
          y: 0.06 - r * 0.37,
          booked: bookedIndices.has(idx),
          isActiveTarget: idx === 10,
          distFromTarget: Math.hypot(r - 2, c - 2),
        });
      }
    }
    return list;
  }, []);

  const pillarDefs = useMemo(
    () => [
      { x: -0.96, maxH: 0.42, accent: false },
      { x: -0.48, maxH: 0.62, accent: false },
      { x: 0.0, maxH: 0.85, accent: false },
      { x: 0.48, maxH: 1.12, accent: true },
      { x: 0.96, maxH: 1.42, accent: true },
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const time = state.clock.elapsedTime;

    introRef.current = Math.min(1, introRef.current + dt * 0.95);
    const deckEase = 1 - Math.pow(1 - introRef.current, 3);
    if (deckRef.current) {
      deckRef.current.position.y = -0.05 - (1 - deckEase) * 1.0;
    }

    if (pulseNonce !== lastNonceRef.current) {
      lastNonceRef.current = pulseNonce;
      cycleRef.current = 0.001;
    }

    cycleRef.current = (cycleRef.current + dt * 0.19) % 1;
    const p = cycleRef.current;

    screenTickRef.current += dt;
    if (screenTickRef.current >= 0.042) {
      screenTickRef.current = 0;
      screen1.update(time, p, accent, secondary);
      screen2.update(time, p, accent, secondary);
      screen4.update(time, p, enquiries, bookings, accent, secondary);
    }

    if (sweepLightRef.current) {
      sweepLightRef.current.position.set(THREE.MathUtils.lerp(-4.6, 4.6, easeInOutCubic(p)), 1.85, 2.2);
    }

    // Station 1: Phone recoil + floating intake + shockwave + flying message capsule
    if (phoneRef.current) {
      const recoil = p < 0.16 ? Math.sin((p / 0.16) * Math.PI) * 0.12 : 0;
      phoneRef.current.position.y = 0.1 + Math.sin(time * 1.8) * 0.04 + recoil;
      phoneRef.current.rotation.y = 0.34 + Math.sin(time * 1.1) * 0.05;
    }
    if (metaRef.current) metaRef.current.position.y = 0.8 + Math.sin(time * 2.1) * 0.06;
    if (webRef.current) webRef.current.position.y = -0.32 + Math.cos(time * 1.9) * 0.06;
    if (intakePacketA.current) intakePacketA.current.position.copy(intakeCurveA.getPoint((time * 0.65) % 1));
    if (intakePacketB.current) intakePacketB.current.position.copy(intakeCurveB.getPoint((time * 0.65 + 0.5) % 1));

    if (shockwaveRef.current && shockMatRef.current) {
      if (p < 0.24) {
        const st = p / 0.24;
        shockwaveRef.current.visible = true;
        shockwaveRef.current.scale.setScalar(0.65 + st * 1.45);
        shockMatRef.current.opacity = (1 - st) * 0.9;
      } else {
        shockwaveRef.current.visible = false;
      }
    }

    const msgActive = p >= 0.08 && p <= 0.3;
    if (flyingMsgRef.current) {
      flyingMsgRef.current.visible = msgActive;
      if (msgActive) {
        const mt = easeInOutCubic((p - 0.08) / 0.22);
        flyingMsgRef.current.position.copy(msgArc.getPoint(mt));
        flyingMsgRef.current.rotation.y = mt * Math.PI * 2;
        flyingMsgRef.current.rotation.z = Math.sin(mt * Math.PI) * 0.45;
      }
    }
    trailRefs.current.forEach((bead, idx) => {
      if (!bead) return;
      if (!msgActive) {
        bead.visible = false;
        return;
      }
      const rawT = (p - 0.08) / 0.22 - (idx + 1) * 0.048;
      if (rawT > 0 && rawT < 1) {
        bead.visible = true;
        bead.position.copy(msgArc.getPoint(easeInOutCubic(rawT)));
        bead.scale.setScalar(Math.max(0.25, 1 - idx * 0.14));
      } else {
        bead.visible = false;
      }
    });

    // Station 2: Dual counter-rotating Iris + Laser Scan + 180° Mid-Air CRM Flip
    const scanning = p >= 0.25 && p <= 0.52;
    const irisSpeed = scanning ? 3.8 : 0.75;
    if (irisOuterRef.current) irisOuterRef.current.rotation.z += dt * irisSpeed;
    if (irisInnerRef.current) irisInnerRef.current.rotation.z -= dt * irisSpeed * 1.35;

    if (laserPlaneRef.current && laserMatRef.current) {
      laserPlaneRef.current.visible = scanning;
      if (scanning) {
        const lt = (p - 0.25) / 0.27;
        laserPlaneRef.current.position.y = 0.12 + Math.cos(lt * Math.PI * 2) * 0.58;
        laserMatRef.current.opacity = 0.55 + Math.sin(lt * Math.PI) * 0.35;
      }
    }

    const crmFlipping = p >= 0.37 && p <= 0.56;
    if (flyingCrmRef.current) {
      flyingCrmRef.current.visible = crmFlipping;
      if (crmFlipping) {
        const ft = clamp01((p - 0.37) / 0.19);
        const eased = easeInOutCubic(ft);
        flyingCrmRef.current.position.copy(crmFlipCurve.getPoint(eased));
        flyingCrmRef.current.rotation.x = -0.22 + (1 - eased) * Math.PI * 2;
        flyingCrmRef.current.rotation.y = 0.14 + Math.sin(eased * Math.PI) * 0.55;
        flyingCrmRef.current.scale.setScalar(Math.min(1.05, 0.65 + Math.sin(eased * Math.PI) * 0.45 + eased * 0.35));
      }
    }

    const dockImpact = p >= 0.54 && p <= 0.64 ? Math.sin(((p - 0.54) / 0.1) * Math.PI) : 0;
    if (crmSlot1Ref.current) crmSlot1Ref.current.position.z = 0.26 - dockImpact * 0.08;
    if (crmSlot2Ref.current) crmSlot2Ref.current.position.z = 0.0 - dockImpact * 0.05;

    if (arc23Ref.current) {
      const active = p >= 0.53 && p <= 0.63;
      arc23Ref.current.visible = active;
      if (active) arc23Ref.current.position.copy(arc23Curve.getPoint(easeInOutCubic((p - 0.53) / 0.1)));
    }

    // Station 3: 180° Mechanical Calendar Flip + 12-Tile Ripple Wave
    calTileRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const slot = calSlots[idx];
      const baseZ = slot.booked ? 0.14 : 0.1;
      if (slot.isActiveTarget) {
        if (p >= 0.6 && p <= 0.78) {
          const ft = (p - 0.6) / 0.18;
          mesh.position.z = baseZ + Math.sin(ft * Math.PI) * 0.46;
          mesh.rotation.x = easeOutBack(Math.min(1, ft * 1.15)) * Math.PI * 2;
        } else {
          mesh.position.z = THREE.MathUtils.damp(mesh.position.z, baseZ, 8, dt);
          mesh.rotation.x = THREE.MathUtils.damp(mesh.rotation.x, 0, 8, dt);
        }
      } else {
        const waveStart = 0.66 + slot.distFromTarget * 0.032;
        if (p >= waveStart && p <= waveStart + 0.11) {
          mesh.position.z = baseZ + Math.sin(((p - waveStart) / 0.11) * Math.PI) * 0.13;
        } else {
          mesh.position.z = THREE.MathUtils.damp(mesh.position.z, baseZ, 8, dt);
        }
      }
    });

    if (calShockRef.current && calShockMatRef.current) {
      if (p >= 0.65 && p <= 0.83) {
        const ct = (p - 0.65) / 0.18;
        calShockRef.current.visible = true;
        calShockRef.current.scale.setScalar(0.35 + ct * 1.65);
        calShockMatRef.current.opacity = (1 - ct) * 0.85;
      } else {
        calShockRef.current.visible = false;
      }
    }

    if (reminderCardRef.current) {
      const kick = p >= 0.68 && p <= 0.82 ? Math.sin(((p - 0.68) / 0.14) * Math.PI) : 0;
      reminderCardRef.current.position.y = -0.58 + kick * 0.14 + Math.sin(time * 2.0) * 0.025;
      reminderCardRef.current.rotation.x = -0.18 + kick * 0.18;
    }

    if (arc34Ref.current) {
      const active = p >= 0.74 && p <= 0.83;
      arc34Ref.current.visible = active;
      if (active) arc34Ref.current.position.copy(arc34Curve.getPoint(easeInOutCubic((p - 0.74) / 0.09)));
    }

    // Station 4: Staggered Telescoping Plasma Pillars
    pillarCoreRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const def = pillarDefs[i];
      const staggerStart = 0.8 + i * 0.025;
      const surge =
        p >= staggerStart
          ? 1 + Math.sin(clamp01((p - staggerStart) / 0.14) * Math.PI) * 0.34
          : 1 + Math.sin(time * 2.2 + i * 0.55) * 0.06;

      mesh.scale.y = THREE.MathUtils.damp(mesh.scale.y, surge, 7, dt);
      mesh.position.y = (def.maxH * mesh.scale.y) / 2;

      const cap = pillarCapRefs.current[i];
      if (cap) cap.position.y = def.maxH * mesh.scale.y + 0.03;
    });
  });

  return (
    <group ref={deckRef} position={[0, -0.05, 0]}>
      <pointLight ref={sweepLightRef} intensity={3.2} distance={7.5} color={accent} />

      {/* Architectural Monolith Platform */}
      <RoundedBox args={[13.8, 0.24, 3.95]} radius={0.09} position={[0.1, -1.24, 0.1]}>
        <meshPhysicalMaterial
          color={isLight ? '#DDE5F2' : '#0A0D16'}
          metalness={isLight ? 0.25 : 0.88}
          roughness={isLight ? 0.28 : 0.26}
          clearcoat={0.5}
          envMapIntensity={isLight ? 1.1 : 1.4}
        />
      </RoundedBox>
      <RoundedBox args={[13.5, 0.028, 0.036]} radius={0.01} position={[0.1, -1.11, 2.02]}>
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={isLight ? 1.3 : 1.9} toneMapped={false} />
      </RoundedBox>

      {/* Optical Conduit Lines */}
      <Line points={msgArcPts} color={accent} lineWidth={isLight ? 2.2 : 1.6} transparent opacity={isLight ? 0.65 : 0.34} />
      <Line points={arc23Pts} color={secondary} lineWidth={isLight ? 2.1 : 1.5} transparent opacity={isLight ? 0.6 : 0.3} />
      <Line points={arc34Pts} color={accent} lineWidth={isLight ? 2.1 : 1.5} transparent opacity={isLight ? 0.62 : 0.32} />
      <Line points={intakePtsA} color={secondary} lineWidth={isLight ? 2.0 : 1.5} transparent opacity={isLight ? 0.72 : 0.48} />
      <Line points={intakePtsB} color={accent} lineWidth={isLight ? 2.0 : 1.5} transparent opacity={isLight ? 0.72 : 0.48} />

      <mesh ref={intakePacketA}>
        <sphereGeometry args={[0.065, 14, 14]} />
        <meshStandardMaterial color="#ffffff" emissive={secondary} emissiveIntensity={3.5} toneMapped={false} />
      </mesh>
      <mesh ref={intakePacketB}>
        <sphereGeometry args={[0.065, 14, 14]} />
        <meshStandardMaterial color="#ffffff" emissive={accent} emissiveIntensity={3.5} toneMapped={false} />
      </mesh>

      {/* Flying Message Capsule + Comet Trail */}
      <group ref={flyingMsgRef} visible={false}>
        <RoundedBox args={[0.38, 0.24, 0.07]} radius={0.035}>
          <meshStandardMaterial color="#ffffff" emissive={accent} emissiveIntensity={3.4} toneMapped={false} />
        </RoundedBox>
      </group>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh key={i} visible={false} ref={(el) => { trailRefs.current[i] = el; }}>
          <sphereGeometry args={[0.065, 12, 12]} />
          <meshStandardMaterial color="#ffffff" emissive={accent} emissiveIntensity={3.6} toneMapped={false} />
        </mesh>
      ))}

      {/* Mid-Air 180° Flipping CRM Card */}
      <group ref={flyingCrmRef} visible={false}>
        <RoundedBox args={[1.34, 0.64, 0.055]} radius={0.04}>
          <meshStandardMaterial color="#152232" emissive={accent} emissiveIntensity={1.6} toneMapped={false} />
        </RoundedBox>
        <mesh position={[0, 0, 0.03]}>
          <planeGeometry args={[1.28, 0.58]} />
          <meshBasicMaterial map={card1Tex} />
        </mesh>
      </group>

      <mesh ref={arc23Ref} visible={false}>
        <sphereGeometry args={[0.11, 18, 18]} />
        <meshStandardMaterial color="#ffffff" emissive={secondary} emissiveIntensity={4.5} toneMapped={false} />
      </mesh>
      <mesh ref={arc34Ref} visible={false}>
        <sphereGeometry args={[0.12, 18, 18]} />
        <meshStandardMaterial color="#ffffff" emissive={accent} emissiveIntensity={4.8} toneMapped={false} />
      </mesh>

      {/* STATION 01 — 3D SMARTPHONE + META ADS & WEB INTAKE */}
      <group position={[-4.5, 0, 0.25]}>
        <RoundedBox args={[2.55, 0.14, 2.35]} radius={0.05} position={[0, -1.04, 0]}>
          <meshStandardMaterial color={isLight ? '#FFFFFF' : '#111623'} metalness={isLight ? 0.18 : 0.88} roughness={0.26} />
        </RoundedBox>
        <mesh position={[0, -0.96, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.84, 0.9, 48]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={2.1} toneMapped={false} />
        </mesh>
        <mesh ref={shockwaveRef} position={[0, -0.95, 0]} rotation={[-Math.PI / 2, 0, 0]} visible={false}>
          <ringGeometry args={[0.88, 1.0, 48]} />
          <meshBasicMaterial ref={shockMatRef} color={accent} transparent opacity={0.8} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>

        <group ref={phoneRef} rotation={[-0.1, 0.34, 0]}>
          <RoundedBox args={[1.18, 2.12, 0.11]} radius={0.14} smoothness={4}>
            <meshPhysicalMaterial color="#1E2538" metalness={0.94} roughness={0.18} clearcoat={0.85} envMapIntensity={1.7} />
          </RoundedBox>
          <RoundedBox args={[1.1, 2.04, 0.118]} radius={0.11} smoothness={4}>
            <meshStandardMaterial color="#06080E" metalness={0.4} roughness={0.25} />
          </RoundedBox>
          <mesh position={[0, 0, 0.062]}>
            <planeGeometry args={[1.02, 1.88]} />
            <meshPhysicalMaterial map={screen1.texture} emissiveMap={screen1.texture} emissive="#ffffff" emissiveIntensity={0.55} roughness={0.08} clearcoat={1} />
          </mesh>
          <RoundedBox args={[0.28, 0.055, 0.01]} radius={0.025} position={[0, 0.87, 0.066]}>
            <meshStandardMaterial color="#030508" roughness={0.2} />
          </RoundedBox>
        </group>

        <group ref={metaRef} position={[-1.18, 0.8, -0.55]} rotation={[-0.08, 0.44, 0.04]}>
          <RoundedBox args={[1.16, 0.58, 0.06]} radius={0.06}>
            <meshPhysicalMaterial color="#171E32" metalness={0.82} roughness={0.22} clearcoat={0.7} />
          </RoundedBox>
          <mesh position={[0, 0, 0.033]}>
            <planeGeometry args={[1.08, 0.52]} />
            <meshBasicMaterial map={metaTex} />
          </mesh>
        </group>

        <group ref={webRef} position={[-1.08, -0.32, 0.72]} rotation={[-0.1, 0.4, -0.03]}>
          <RoundedBox args={[1.12, 0.56, 0.06]} radius={0.06}>
            <meshPhysicalMaterial color="#171E32" metalness={0.82} roughness={0.22} clearcoat={0.7} />
          </RoundedBox>
          <mesh position={[0, 0, 0.033]}>
            <planeGeometry args={[1.04, 0.5]} />
            <meshBasicMaterial map={webTex} />
          </mesh>
        </group>
      </group>

      {/* STATION 02 — DUAL-IRIS AI LASER SCANNER + CRM CARD DOCK */}
      <group position={[-1.45, 0, -0.05]}>
        <RoundedBox args={[2.55, 0.14, 2.55]} radius={0.05} position={[0, -1.04, 0.2]}>
          <meshStandardMaterial color={isLight ? '#FFFFFF' : '#111623'} metalness={isLight ? 0.18 : 0.88} roughness={0.26} />
        </RoundedBox>

        <group position={[0, 0.16, -0.58]} rotation={[-0.08, 0.12, 0]}>
          <mesh ref={irisOuterRef}>
            <torusGeometry args={[1.12, 0.032, 16, 64]} />
            <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.65} metalness={0.9} roughness={0.18} toneMapped={false} />
          </mesh>
          <mesh ref={irisInnerRef}>
            <torusGeometry args={[0.92, 0.022, 16, 48]} />
            <meshStandardMaterial color={secondary} emissive={secondary} emissiveIntensity={1.85} metalness={0.9} roughness={0.18} toneMapped={false} />
          </mesh>
        </group>

        <group position={[0, 0.12, -0.35]} rotation={[-0.08, 0.12, 0]}>
          <RoundedBox args={[2.02, 1.48, 0.52]} radius={0.1} smoothness={4}>
            <meshPhysicalMaterial color="#141B2B" metalness={0.9} roughness={0.2} clearcoat={0.85} envMapIntensity={1.65} />
          </RoundedBox>
          <RoundedBox args={[1.65, 0.055, 0.08]} radius={0.025} position={[0, 0.76, 0.14]}>
            <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={2.8} toneMapped={false} />
          </RoundedBox>
          <mesh position={[0, 0, 0.265]}>
            <planeGeometry args={[1.82, 1.24]} />
            <meshPhysicalMaterial map={screen2.texture} emissiveMap={screen2.texture} emissive="#ffffff" emissiveIntensity={0.55} roughness={0.08} clearcoat={1} />
          </mesh>
          <mesh ref={laserPlaneRef} position={[0, 0.12, 0.36]} visible={false}>
            <boxGeometry args={[1.92, 0.045, 0.24]} />
            <meshBasicMaterial ref={laserMatRef} color={accent} transparent opacity={0.75} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
        </group>

        <group position={[0.18, 0, 0.92]} rotation={[0, 0.14, 0]}>
          <RoundedBox args={[1.55, 0.12, 0.92]} radius={0.04} position={[0, -0.9, 0]}>
            <meshStandardMaterial color="#252F47" metalness={0.94} roughness={0.2} />
          </RoundedBox>
          <group position={[0, -0.52, -0.26]} rotation={[-0.22, 0, 0]}>
            <RoundedBox args={[1.32, 0.62, 0.045]} radius={0.04}>
              <meshPhysicalMaterial color="#151D31" metalness={0.7} roughness={0.22} clearcoat={0.8} />
            </RoundedBox>
            <mesh position={[0, 0, 0.025]}>
              <planeGeometry args={[1.26, 0.56]} />
              <meshBasicMaterial map={card3Tex} />
            </mesh>
          </group>
          <group ref={crmSlot2Ref} position={[0, -0.5, 0.0]} rotation={[-0.22, 0, 0]}>
            <RoundedBox args={[1.32, 0.62, 0.045]} radius={0.04}>
              <meshPhysicalMaterial color="#182136" metalness={0.7} roughness={0.22} clearcoat={0.8} />
            </RoundedBox>
            <mesh position={[0, 0, 0.025]}>
              <planeGeometry args={[1.26, 0.56]} />
              <meshBasicMaterial map={card2Tex} />
            </mesh>
          </group>
          <group ref={crmSlot1Ref} position={[0, -0.46, 0.26]} rotation={[-0.22, 0, 0]}>
            <RoundedBox args={[1.34, 0.64, 0.05]} radius={0.04}>
              <meshPhysicalMaterial color="#19283D" emissive={accent} emissiveIntensity={0.4} metalness={0.75} roughness={0.16} clearcoat={1} />
            </RoundedBox>
            <mesh position={[0, 0, 0.027]}>
              <planeGeometry args={[1.28, 0.58]} />
              <meshBasicMaterial map={card1Tex} />
            </mesh>
          </group>
        </group>
      </group>

      {/* STATION 03 — MECHANICAL 180° FLIPPING & RIPPLING 3D CALENDAR */}
      <group position={[1.65, 0, 0.2]}>
        <RoundedBox args={[2.55, 0.14, 2.35]} radius={0.05} position={[0, -1.04, 0]}>
          <meshStandardMaterial color={isLight ? '#FFFFFF' : '#111623'} metalness={isLight ? 0.18 : 0.88} roughness={0.26} />
        </RoundedBox>

        <group position={[0, 0.05, -0.15]} rotation={[-0.22, -0.1, 0]}>
          <RoundedBox args={[2.22, 1.88, 0.18]} radius={0.11} smoothness={4}>
            <meshPhysicalMaterial color="#141C2E" metalness={0.9} roughness={0.2} clearcoat={0.8} envMapIntensity={1.65} />
          </RoundedBox>
          <mesh position={[0, 0.56, 0.095]}>
            <planeGeometry args={[1.96, 0.56]} />
            <meshPhysicalMaterial map={calHeaderTex} emissiveMap={calHeaderTex} emissive="#ffffff" emissiveIntensity={0.5} roughness={0.1} clearcoat={1} />
          </mesh>

          {calSlots.map((slot, i) => (
            <RoundedBox
              key={i}
              ref={(el) => { calTileRefs.current[i] = el; }}
              args={[0.35, 0.28, slot.booked ? 0.13 : 0.065]}
              radius={0.045}
              position={[slot.x, slot.y, slot.booked ? 0.14 : 0.1]}
            >
              <meshPhysicalMaterial
                color={slot.booked ? '#132B34' : '#1E273B'}
                emissive={slot.booked ? accent : '#000000'}
                emissiveIntensity={slot.isActiveTarget ? 2.4 : slot.booked ? 1.15 : 0}
                metalness={slot.booked ? 0.5 : 0.85}
                roughness={0.16}
                clearcoat={1}
                toneMapped={!slot.isActiveTarget}
              />
            </RoundedBox>
          ))}

          <mesh ref={calShockRef} position={[0.22, -0.68, 0.22]} visible={false}>
            <ringGeometry args={[0.22, 0.3, 36]} />
            <meshBasicMaterial ref={calShockMatRef} color={accent} transparent opacity={0.85} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
        </group>

        <group ref={reminderCardRef} position={[0.45, -0.58, 0.85]} rotation={[-0.18, -0.16, 0]}>
          <RoundedBox args={[1.38, 0.58, 0.055]} radius={0.06}>
            <meshPhysicalMaterial color="#152033" metalness={0.82} roughness={0.22} clearcoat={0.85} />
          </RoundedBox>
          <mesh position={[0, 0, 0.03]}>
            <planeGeometry args={[1.3, 0.52]} />
            <meshBasicMaterial map={reminderTex} />
          </mesh>
        </group>
      </group>

      {/* STATION 04 — LIVE PANORAMIC OWNER SCREEN + TELESCOPING PILLARS */}
      <group position={[4.65, 0, -0.15]}>
        <RoundedBox args={[3.15, 0.14, 2.45]} radius={0.05} position={[0, -1.04, 0.15]}>
          <meshStandardMaterial color={isLight ? '#FFFFFF' : '#111623'} metalness={isLight ? 0.18 : 0.88} roughness={0.26} />
        </RoundedBox>

        <group position={[0, 0.22, -0.25]} rotation={[-0.06, -0.32, 0]}>
          <RoundedBox args={[0.24, 0.75, 0.16]} radius={0.04} position={[0, -0.82, -0.06]}>
            <meshStandardMaterial color="#273147" metalness={0.94} roughness={0.18} />
          </RoundedBox>
          <RoundedBox args={[1.1, 0.07, 0.55]} radius={0.03} position={[0, -1.14, 0.04]}>
            <meshStandardMaterial color="#222B3F" metalness={0.94} roughness={0.2} />
          </RoundedBox>
          <RoundedBox args={[2.92, 1.66, 0.09]} radius={0.08} smoothness={4}>
            <meshPhysicalMaterial color="#1A2235" metalness={0.94} roughness={0.16} clearcoat={0.85} envMapIntensity={1.7} />
          </RoundedBox>
          <mesh position={[0, 0, 0.049]}>
            <planeGeometry args={[2.76, 1.52]} />
            <meshPhysicalMaterial map={screen4.texture} emissiveMap={screen4.texture} emissive="#ffffff" emissiveIntensity={0.58} roughness={0.06} clearcoat={1} />
          </mesh>
        </group>

        <group position={[-0.1, -0.96, 0.94]} rotation={[0, -0.28, 0]}>
          {pillarDefs.map((pDef, i) => (
            <group key={i} position={[pDef.x, 0, 0]}>
              <RoundedBox
                ref={(el) => { pillarCoreRefs.current[i] = el; }}
                args={[0.24, pDef.maxH, 0.24]}
                radius={0.04}
                position={[0, pDef.maxH / 2, 0]}
              >
                <meshPhysicalMaterial
                  color={pDef.accent ? '#152A34' : '#1B2340'}
                  emissive={pDef.accent ? accent : secondary}
                  emissiveIntensity={pDef.accent ? 1.55 : 0.65}
                  metalness={0.78}
                  roughness={0.15}
                  clearcoat={1}
                  toneMapped={!pDef.accent}
                />
              </RoundedBox>
              <RoundedBox
                ref={(el) => { pillarCapRefs.current[i] = el; }}
                args={[0.25, 0.035, 0.25]}
                radius={0.015}
                position={[0, pDef.maxH + 0.03, 0]}
              >
                <meshStandardMaterial
                  color="#ffffff"
                  emissive={pDef.accent ? accent : secondary}
                  emissiveIntensity={pDef.accent ? 3.2 : 1.8}
                  toneMapped={false}
                />
              </RoundedBox>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}

/* ============================================================================
   6. EXPORTED DROP-IN HERO COMPONENT (ZERO TAILWIND REQUIRED)
   ============================================================================ */

export const BrandMintHero3D: React.FC<BrandMintHero3DProps> = ({
  scrollChoreography = true,
  height = '100vh',
  showControls = true,
  theme = 'light',
  externalProgress,
  onJumpChapter,
  onChapterChange,
  accentColor,
  secondaryColor,
  heroOverlay,
}) => {
  const isLight = theme === 'light';
  const resolvedAccent = accentColor ?? (isLight ? '#0ABC8D' : '#2AF5B8');
  const resolvedSecondary = secondaryColor ?? (isLight ? '#3423B8' : '#818CF8');
  const stageBg = isLight ? '#F4F7FC' : '#05060B';
  const stageText = isLight ? '#14233F' : '#F4F7FB';

  const [activeChapter, setActiveChapter] = useState(0);
  const [enquiries, setEnquiries] = useState(120);
  const [bookings, setBookings] = useState(38);
  const [pulseNonce, setPulseNonce] = useState(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef(0);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const bookingTimerRef = useRef<number | null>(null);

  // Sync externally driven scroll progress (0..1) into camera crane + scrub bar + active chapter
  useEffect(() => {
    if (typeof externalProgress !== 'number') return;
    const raw = clamp01(externalProgress);
    scrollProgressRef.current = raw;
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${raw})`;
    }
    const nextChapter = Math.min(4, Math.max(0, Math.round(raw * 4)));
    setActiveChapter((prev) => {
      if (prev !== nextChapter) {
        onChapterChange?.(nextChapter);
        return nextChapter;
      }
      return prev;
    });
  }, [externalProgress, onChapterChange]);

  useEffect(() => {
    if (!scrollChoreography || typeof externalProgress === 'number') return;

    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = clamp01(-rect.top / scrollable);

      scrollProgressRef.current = raw;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${raw})`;
      }

      const nextChapter = Math.min(4, Math.max(0, Math.round(raw * 4)));
      setActiveChapter((prev) => (prev === nextChapter ? prev : nextChapter));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [scrollChoreography]);

  const jumpToChapter = (idx: number) => {
    setActiveChapter(idx);
    onChapterChange?.(idx);
    if (onJumpChapter) {
      onJumpChapter(idx);
      return;
    }
    if (!scrollChoreography) {
      const targetProgress = idx / 4;
      scrollProgressRef.current = targetProgress;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${targetProgress})`;
      }
      return;
    }

    const container = containerRef.current;
    if (!container) return;
    const containerTop = window.scrollY + container.getBoundingClientRect().top;
    const scrollable = Math.max(1, container.offsetHeight - window.innerHeight);
    window.scrollTo({ top: containerTop + (idx / 4) * scrollable, behavior: 'smooth' });
  };

  const simulateEnquiry = () => {
    setEnquiries((n) => n + 1);
    setPulseNonce((n) => n + 1);
    if (bookingTimerRef.current) window.clearTimeout(bookingTimerRef.current);
    bookingTimerRef.current = window.setTimeout(() => {
      setBookings((b) => b + 1);
    }, 2200);
  };

  return (
    <div
      id="hero-3d-stage"
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: scrollChoreography ? '500vh' : height,
        backgroundColor: stageBg,
        color: stageText,
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      }}
    >
      {/* Sticky Full-Viewport 3D Stage */}
      <div
        style={{
          position: scrollChoreography ? 'sticky' : 'relative',
          top: 0,
          width: '100%',
          height: scrollChoreography ? '100vh' : '100%',
          overflow: 'hidden',
          backgroundColor: stageBg,
        }}
      >
        {/* Optional Hero Heading / CTA Overlay (visible in Chapter 0) */}
        {heroOverlay && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              zIndex: 20,
              pointerEvents: activeChapter === 0 ? 'auto' : 'none',
              opacity: activeChapter === 0 ? 1 : 0,
              transform: activeChapter === 0 ? 'translateY(0)' : 'translateY(-18px)',
              transition: 'opacity 0.35s ease, transform 0.35s ease',
            }}
          >
            {heroOverlay}
          </div>
        )}

        {/* Live 3D WebGL Canvas */}
        <SceneErrorBoundary>
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0.1, 2.25, 13.6], fov: 36 }}
            gl={{
              antialias: true,
              alpha: false,
              powerPreference: 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.08,
            }}
          >
            <color attach="background" args={[stageBg]} />
            <fog attach="fog" args={[stageBg, 16, 38]} />

            <ambientLight intensity={isLight ? 0.95 : 0.35} color={isLight ? '#ffffff' : '#cbd5e1'} />
            <directionalLight position={[6, 11, 8]} intensity={isLight ? 2.1 : 1.55} color="#ffffff" />
            <pointLight position={[-6.5, 3.5, 4.5]} intensity={isLight ? 1.4 : 1.9} color={resolvedAccent} distance={18} />
            <pointLight position={[6.5, 2.8, 4.5]} intensity={isLight ? 1.3 : 1.8} color={resolvedSecondary} distance={18} />

            <Environment resolution={256}>
              <Lightformer form="rect" intensity={isLight ? 3.2 : 2.8} color="#ffffff" scale={[16, 3, 1]} position={[0, 8, 4]} target={[0, 0, 0]} />
              <Lightformer form="rect" intensity={isLight ? 1.8 : 2.6} color={resolvedAccent} scale={[9, 2.5, 1]} position={[-8, 2.5, 4]} target={[0, 0, 0]} />
              <Lightformer form="rect" intensity={isLight ? 1.8 : 2.4} color={resolvedSecondary} scale={[9, 2.5, 1]} position={[8, 2.5, 4]} target={[0, 0, 0]} />
            </Environment>

            <ContinuousCameraCrane scrollProgressRef={scrollProgressRef} />

            <KineticPipelineMachine
              enquiries={enquiries}
              bookings={bookings}
              pulseNonce={pulseNonce}
              accent={resolvedAccent}
              secondary={resolvedSecondary}
              isLight={isLight}
            />

            {/* Reflective Studio Floor */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.42, 0]}>
              <planeGeometry args={[48, 48]} />
              <MeshReflectorMaterial
                mirror={isLight ? 0.32 : 0.48}
                blur={[320, 90]}
                resolution={512}
                mixBlur={0.85}
                mixStrength={isLight ? 0.75 : 1.6}
                roughness={isLight ? 0.38 : 0.42}
                depthScale={0.8}
                minDepthThreshold={0.4}
                maxDepthThreshold={1.4}
                color={isLight ? '#E7EEF8' : '#070910'}
                metalness={isLight ? 0.22 : 0.68}
              />
            </mesh>

            {/* Hardware-Accelerated Selective Bloom + Vignette */}
            <SceneErrorBoundary fallback={null}>
              <EffectComposer multisampling={0}>
                <Bloom
                  mipmapBlur
                  luminanceThreshold={isLight ? 1.35 : 1.08}
                  luminanceSmoothing={0.22}
                  intensity={isLight ? 0.32 : 0.82}
                />
                <Vignette eskil={false} offset={0.25} darkness={isLight ? 0.14 : 0.58} />
              </EffectComposer>
            </SceneErrorBoundary>
          </Canvas>
        </SceneErrorBoundary>

        {/* Bottom Interactive Chapter Rail & Live Trigger */}
        {showControls && (
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 14,
              zIndex: 30,
              display: 'flex',
              justifyContent: 'center',
              padding: '0 16px',
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                position: 'relative',
                overflow: 'hidden',
                pointerEvents: 'auto',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 4,
                maxWidth: 'min(960px, calc(100vw - 120px))',
                padding: '5px 7px 5px',
                borderRadius: 16,
                border: isLight ? '1px solid rgba(20, 35, 63, 0.12)' : '1px solid rgba(255,255,255,0.1)',
                background: isLight ? 'rgba(255, 255, 255, 0.92)' : 'rgba(8, 10, 17, 0.88)',
                backdropFilter: 'blur(18px)',
                boxShadow: isLight
                  ? '0 18px 44px -14px rgba(20, 35, 63, 0.22)'
                  : '0 24px 60px -14px rgba(0,0,0,0.95)',
              }}
            >
              {/* Continuous Scroll Scrub Bar */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 2,
                  background: isLight ? 'rgba(20,35,63,0.08)' : 'rgba(255,255,255,0.06)',
                }}
              >
                <div
                  ref={progressBarRef}
                  style={{
                    width: '100%',
                    height: '100%',
                    transformOrigin: 'left center',
                    transform: 'scaleX(0)',
                    background: `linear-gradient(90deg, ${resolvedAccent}, ${resolvedSecondary})`,
                  }}
                />
              </div>

              {CHAPTERS.map((chap, idx) => {
                const isActive = activeChapter === idx;
                return (
                  <button
                    key={chap.index}
                    type="button"
                    onClick={() => jumpToChapter(idx)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '6px 12px',
                      borderRadius: 11,
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: 12,
                      fontWeight: 600,
                      background: isActive ? (isLight ? '#3423B8' : '#FFFFFF') : 'transparent',
                      color: isActive ? (isLight ? '#FFFFFF' : '#05060B') : isLight ? '#475569' : '#94A3B8',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: 10, opacity: 0.75 }}>
                      {chap.index}
                    </span>
                    <span>{chap.label}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={simulateEnquiry}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  marginLeft: 4,
                  padding: '6px 14px',
                  borderRadius: 11,
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: 12,
                  fontWeight: 700,
                  background: resolvedAccent,
                  color: isLight ? '#FFFFFF' : '#05070E',
                  boxShadow: isLight
                    ? '0 8px 20px -6px rgba(10, 188, 141, 0.55)'
                    : `0 0 24px -4px ${resolvedAccent}`,
                }}
              >
                <span>⚡ Simulate Enquiry</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BrandMintHero3D;
