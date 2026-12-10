import {clampEasing} from './lib/easings';
import React, {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';
import {shapes, icons, applyMotion, transformToStyle, EasingName, easings} from './lib';

const {fontFamily} = loadFont('normal', {weights: ['700', '900'], subsets: ['arabic', 'latin']});

const BG = '#0A0E1A';
const CYAN = '#38BDF8';
const AMBER = '#FBBF24';
const GREEN = '#4ADE80';
const VIOLET = '#A78BFA';
const WHITE = '#F1F5F9';
const PALETTE = [CYAN, AMBER, GREEN, VIOLET, '#F87171', '#FB923C', '#22D3EE', '#A3E635', '#E879F9'];

// حدود المشاهد بالإطارات
const TITLE = {start: 0, end: 90};
const EASING = {start: 90, end: 270};
const ENTRANCE = {start: 270, end: 450};
const SHAPES = {start: 450, end: 630};
const ICONS = {start: 630, end: 810};
const OUTRO = {start: 810, end: 900};

// منحنيات التسارع المعروضة
const EASING_NAMES: {name: EasingName; label: string}[] = [
  {name: 'linear', label: 'Linear'},
  {name: 'easeOutCubic', label: 'Ease Out Cubic'},
  {name: 'easeOutBack', label: 'Ease Out Back'},
  {name: 'easeOutElastic', label: 'Elastic Out'},
  {name: 'easeOutBounce', label: 'Bounce Out'},
  {name: 'easeInOutExpo', label: 'Ease In Out Expo'},
];

// حركات الدخول المعروضة
const ENTRANCE_MOTIONS = ['fadeIn', 'slideInLeft', 'slideInTop', 'zoomIn', 'bounceIn', 'spinIn', 'elasticIn', 'flipInX', 'stretchInX'] as const;

// الأشكال المعروضة
const SHAPE_LIST = ['circle', 'square', 'triangle', 'star', 'hexagon', 'heart', 'bolt', 'gear', 'checkmark', 'wave', 'ring', 'drop'] as const;

// الأيقونات المعروضة
const ICON_LIST = ['play', 'settings', 'search', 'user', 'heart', 'starIcon', 'folder', 'download', 'clock', 'lock', 'bell', 'sun'] as const;

export const KitShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [handle] = useState(() => delayRender('kitshow'));

  useEffect(() => {
    document.fonts.ready.then(() => continueRender(handle));
  }, [handle]);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // مسح الخلفية
    ctx.clearRect(0, 0, width, height);
    const bg = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, height * 0.8);
    bg.addColorStop(0, '#101830');
    bg.addColorStop(1, BG);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // جسيمات خلفية مستمرة
    for (let i = 0; i < 40; i++) {
      const px = random(`p${i}x`) * width;
      const py = (random(`p${i}y`) * height + frame * 0.3) % height;
      const a = 0.1 + random(`p${i}a`) * 0.25;
      ctx.fillStyle = `rgba(148, 163, 184, ${a})`;
      ctx.beginPath();
      ctx.arc(px, py, 1.5 + random(`p${i}r`) * 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // ===== المشهد 2: منحنيات التسارع =====
    if (frame >= EASING.start && frame < EASING.end) {
      const local = frame - EASING.start;
      const cols = 2, rows = 3;
      const boxW = width / cols, boxH = (height - 250) / rows;
      const startY = 220;

      EASING_NAMES.forEach((e, i) => {
        const col = i % cols, row = Math.floor(i / cols);
        const cx = col * boxW + boxW / 2;
        const cy = startY + row * boxH + boxH / 2;
        const delay = i * 8;
        const appear = Math.max(0, Math.min(1, (local - delay) / 15));
        if (appear <= 0) return;

        ctx.globalAlpha = appear;
        const gw = boxW * 0.7, gh = boxH * 0.55;
        const gx = cx - gw / 2, gy = cy - gh / 2;

        // صندوق
        ctx.strokeStyle = 'rgba(148,163,184,0.3)';
        ctx.lineWidth = 2;
        ctx.strokeRect(gx, gy, gw, gh);

        // خط المنحنى
        ctx.strokeStyle = PALETTE[i % PALETTE.length];
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let t = 0; t <= 1; t += 0.02) {
          const v = clampEasing(t, e.name);
          const px = gx + t * gw;
          const py = gy + gh - v * gh;
          if (t === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // نقطة متحركة على المنحنى
        const moveT = Math.max(0, Math.min(1, (local - delay - 10) / 60));
        if (moveT > 0) {
          const mv = clampEasing(moveT, e.name);
          const mpx = gx + moveT * gw;
          const mpy = gy + gh - mv * gh;
          ctx.fillStyle = '#F8FAFC';
          ctx.beginPath();
          ctx.arc(mpx, mpy, 9, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = PALETTE[i % PALETTE.length];
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(mpx, mpy, 14, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      });
    }

    // ===== المشهد 4: الأشكال =====
    if (frame >= SHAPES.start && frame < SHAPES.end) {
      const local = frame - SHAPES.start;
      const cols = 4, rows = 3;
      const cellW = width / cols, cellH = (height - 250) / rows;
      const startY = 220;

      SHAPE_LIST.forEach((sh, i) => {
        const col = i % cols, row = Math.floor(i / cols);
        const cx = col * cellW + cellW / 2;
        const cy = startY + row * cellH + cellH / 2;
        const delay = i * 6;
        const prog = Math.max(0, Math.min(1, (local - delay) / 40));
        if (prog <= 0) return;

        const color = PALETTE[i % PALETTE.length];
        const size = Math.min(cellW, cellH) * 0.5;

        switch (sh) {
          case 'circle': shapes.circle(ctx, cx, cy, size / 2, prog, color, 5); break;
          case 'square': shapes.square(ctx, cx, cy, size, prog, color, 5); break;
          case 'triangle': shapes.triangle(ctx, cx, cy, size, prog, color, 5); break;
          case 'star': shapes.star(ctx, cx, cy, size / 2, 5, prog, color, 5); break;
          case 'hexagon': shapes.polygon(ctx, cx, cy, size / 2, 6, prog, color, 5); break;
          case 'heart': shapes.heart(ctx, cx, cy, size, prog, color, 5); break;
          case 'bolt': shapes.bolt(ctx, cx, cy, size, prog, color, 5); break;
          case 'gear': shapes.gear(ctx, cx, cy, size, prog, color, 5); break;
          case 'checkmark': shapes.checkmark(ctx, cx, cy, size, prog, color, 8); break;
          case 'wave': shapes.wave(ctx, cx, cy, size, size * 0.2, prog, color, 5); break;
          case 'ring': shapes.ring(ctx, cx, cy, size / 2, size * 0.12, prog, color); break;
          case 'drop': shapes.drop(ctx, cx, cy, size, prog, color, 5); break;
        }
      });
    }

    // ===== المشهد 5: الأيقونات =====
    if (frame >= ICONS.start && frame < ICONS.end) {
      const local = frame - ICONS.start;
      const cols = 4, rows = 3;
      const cellW = width / cols, cellH = (height - 250) / rows;
      const startY = 220;

      ICON_LIST.forEach((ic, i) => {
        const col = i % cols, row = Math.floor(i / cols);
        const cx = col * cellW + cellW / 2;
        const cy = startY + row * cellH + cellH / 2;
        const delay = i * 5;
        const prog = Math.max(0, Math.min(1, (local - delay) / 40));
        if (prog <= 0) return;

        const color = PALETTE[i % PALETTE.length];
        const size = Math.min(cellW, cellH) * 0.5;
        const iconFn = (icons as any)[ic];
        if (iconFn) iconFn(ctx, cx, cy, size, prog, color);
      });
    }

    // ===== المشهد 6: خاتمة (شعار) =====
    if (frame >= OUTRO.start) {
      const local = frame - OUTRO.start;
      const p = Math.max(0, Math.min(1, local / 30));
      const cx = width / 2, cy = height * 0.42;
      // حلقات متحدة المركز
      for (let i = 0; i < 3; i++) {
        const rp = Math.max(0, Math.min(1, p * 3 - i));
        if (rp > 0) {
          ctx.strokeStyle = PALETTE[i % PALETTE.length];
          ctx.lineWidth = 4;
          ctx.globalAlpha = rp;
          ctx.beginPath();
          ctx.arc(cx, cy, 80 + i * 40, 0, Math.PI * 2 * rp);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    }
  }, [frame, width, height]);

  // ===== عناوين المشاهد (DOM) =====
  const title = (text: string, from: number, to: number, sub?: string) => {
    if (frame < from || frame >= to) return null;
    const local = frame - from;
    const tr = applyMotion('popIn', Math.max(0, Math.min(1, local / 15)), frame);
    return (
      <div style={{position: 'absolute', top: 100, left: 0, right: 0, textAlign: 'center', ...transformToStyle(tr)}}>
        <div style={{color: WHITE, fontSize: 64, fontWeight: 900}}>{text}</div>
        {sub && <div style={{color: CYAN, fontSize: 34, fontWeight: 700, marginTop: 12}}>{sub}</div>}
      </div>
    );
  };

  // أسماء المنحنيات كنص
  const easingLabels = () => {
    if (frame < EASING.start || frame >= EASING.end) return null;
    const local = frame - EASING.start;
    const cols = 2, rows = 3;
    const boxW = width / cols, boxH = (height - 250) / rows;
    const startY = 220;
    return EASING_NAMES.map((e, i) => {
      const col = i % cols, row = Math.floor(i / cols);
      const cx = col * boxW + boxW / 2;
      const cy = startY + row * boxH + boxH / 2;
      const delay = i * 8;
      const appear = Math.max(0, Math.min(1, (local - delay) / 15));
      return (
        <div key={i} style={{position: 'absolute', top: cy + boxH * 0.32, left: cx - boxW / 2, width: boxW, textAlign: 'center', color: PALETTE[i % PALETTE.length], fontSize: 30, fontWeight: 700, opacity: appear}}>
          {e.label}
        </div>
      );
    });
  };

  // عناصر حركات الدخول (المشهد 3)
  const entranceGrid = () => {
    if (frame < ENTRANCE.start || frame >= ENTRANCE.end) return null;
    const local = frame - ENTRANCE.start;
    const cols = 3, rows = 3;
    const cellW = (width - 100) / cols, cellH = (height - 320) / rows;
    const startY = 260;
    return ENTRANCE_MOTIONS.map((m, i) => {
      const col = i % cols, row = Math.floor(i / cols);
      const cx = 50 + col * cellW + cellW / 2;
      const cy = startY + row * cellH + cellH / 2;
      const delay = i * 6;
      const t = Math.max(0, Math.min(1, (local - delay) / 30));
      const tr = applyMotion(m, t, frame);
      const size = Math.min(cellW, cellH) * 0.4;
      return (
        <div key={i} style={{position: 'absolute', top: cy - size / 2, left: cx - size / 2, width: size, height: size, borderRadius: size * 0.2, background: PALETTE[i % PALETTE.length], ...transformToStyle(tr)}}>
          <div style={{position: 'absolute', bottom: -38, left: 0, right: 0, textAlign: 'center', color: '#94A3B8', fontSize: 24, fontWeight: 700, opacity: t}}>
            {m}
          </div>
        </div>
      );
    });
  };

  // العنوان الرئيسي (المشهد 1)
  const titleScene = () => {
    if (frame >= TITLE.end) return null;
    const mainT = Math.max(0, Math.min(1, (frame - 10) / 20));
    const mainTr = applyMotion('popIn', mainT, frame);
    const subT = Math.max(0, Math.min(1, (frame - 30) / 20));
    const subTr = applyMotion('slideInBottom', subT, frame);
    return (
      <>
        <div style={{position: 'absolute', top: '38%', left: 0, right: 0, textAlign: 'center', ...transformToStyle(mainTr)}}>
          <div style={{color: WHITE, fontSize: 140, fontWeight: 900}}>KIT</div>
        </div>
        <div style={{position: 'absolute', top: '52%', left: 0, right: 0, textAlign: 'center', ...transformToStyle(subTr)}}>
          <div style={{color: CYAN, fontSize: 52, fontWeight: 700}}>مكتبة الموشن جرافك الشاملة</div>
          <div style={{color: '#94A3B8', fontSize: 34, fontWeight: 700, marginTop: 16}}>عرض تجريبي · حركات · أشكال · أيقونات</div>
        </div>
      </>
    );
  };

  // الخاتمة
  const outroScene = () => {
    if (frame < OUTRO.start) return null;
    const local = frame - OUTRO.start;
    const t = Math.max(0, Math.min(1, (local - 10) / 20));
    const tr = applyMotion('popIn', t, frame);
    return (
      <div style={{position: 'absolute', top: '55%', left: 0, right: 0, textAlign: 'center', ...transformToStyle(tr)}}>
        <div style={{color: WHITE, fontSize: 72, fontWeight: 900}}>المكتبة جاهزة</div>
        <div style={{color: GREEN, fontSize: 40, fontWeight: 700, marginTop: 20}}>32 منحنى · 45 شكلًا · 40 أيقونة · 240 حركة</div>
      </div>
    );
  };

  return (
    <AbsoluteFill style={{fontFamily, direction: 'rtl', backgroundColor: BG}}>
      <canvas ref={canvasRef} width={width} height={height} style={{position: 'absolute', inset: 0}} />
      {titleScene()}
      {title('منحنيات التسارع', EASING.start, EASING.end, 'Easing Curves')}
      {easingLabels()}
      {title('حركات الدخول', ENTRANCE.start, ENTRANCE.end, 'Entrances')}
      {entranceGrid()}
      {title('الأشكال', SHAPES.start, SHAPES.end, 'Shapes')}
      {title('الأيقونات', ICONS.start, ICONS.end, 'Icons')}
      {outroScene()}
    </AbsoluteFill>
  );
};
