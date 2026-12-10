import React, {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, continueRender, delayRender, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';
import {BRAND} from './brand';
import {ICONS, drawIcon, ambient, ripple, rays, glowDot} from './lib/kit';

const {fontFamily} = loadFont('normal', {weights: ['700', '900'], subsets: ['arabic', 'latin']});
const BG = '#0A0E1A', CYAN = 'rgba(56,189,248,ALPHA)', AMBER = 'rgba(251,191,36,ALPHA)', VIOLET = 'rgba(167,139,250,ALPHA)', GREEN = 'rgba(74,222,128,ALPHA)';
const COLS = [CYAN, AMBER, VIOLET, GREEN];

const SFX: [number, string, number, number][] = [
  [20, 'chime', 0.6, 30],
  ...ICONS.map((_, i) => [60 + i * 25, 'pop', 0.4, 12] as [number, string, number, number]),
  [420, 'whoosh', 0.5, 30], [600, 'riser', 0.5, 60], [720, 'stamp', 0.8, 20], [760, 'chime', 0.7, 40],
];

export const Showcase: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  const [handle] = useState(() => delayRender('shc'));
  useEffect(() => {document.fonts.ready.then(() => continueRender(handle));}, [handle]);
  const grain = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 140; c.height = 140;
    const g = c.getContext('2d')!; const img = g.createImageData(140, 140);
    for (let i = 0; i < 140 * 140; i++) {
      const v = random(`gv${i}`) > 0.5 ? 255 : 0;
      img.data[i * 4] = v; img.data[i * 4 + 1] = v; img.data[i * 4 + 2] = v;
      img.data[i * 4 + 3] = Math.floor(random(`ga${i}`) * 20);
    }
    g.putImageData(img, 0, 0); return c;
  }, []);
  const cx = width / 2, cy = height * 0.45;

  useLayoutEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx) return;
    const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, height * 0.85);
    bg.addColorStop(0, '#101830'); bg.addColorStop(1, BG);
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = bg; ctx.fillRect(0, 0, width, height);
    ambient(ctx, frame, width, height, 40, 'amb', CYAN);

    if (frame < 60) {
      const t = frame / 60;
      rays(ctx, cx, cy, frame, 12, 300 * t, AMBER);
    } else if (frame < 360) {
      const gridStart = 60;
      ICONS.forEach((ic, i) => {
        const col = i % 3, row = Math.floor(i / 3);
        const ix = width * 0.25 + col * width * 0.25;
        const iy = height * 0.3 + row * height * 0.18;
        const appear = gridStart + i * 25;
        const s = spring({frame: frame - appear, fps, config: {damping: 9, stiffness: 100, mass: 0.8}});
        if (s > 0) {
          const color = COLS[i % 4];
          glowDot(ctx, ix, iy, 70 * s, color);
          ripple(ctx, ix, iy, frame, appear + 10, 90, color);
          drawIcon(ctx, ic, ix, iy, 110 * Math.min(1, s), (frame - appear) / 40, color.replace('ALPHA', '1'));
        }
      });
    } else if (frame < 600) {
      const ringT = (frame - 360) / 240;
      const R = 340;
      rays(ctx, cx, cy, frame, 16, 200 + ringT * 150, VIOLET);
      ICONS.forEach((ic, i) => {
        const a = (i / ICONS.length) * Math.PI * 2 + frame * 0.01;
        const ix = cx + Math.cos(a) * R;
        const iy = cy + Math.sin(a) * R;
        const color = COLS[i % 4];
        glowDot(ctx, ix, iy, 60, color);
        drawIcon(ctx, ic, ix, iy, 90, 1, color.replace('ALPHA', '1'));
      });
      const central = spring({frame: frame - 400, fps, config: {damping: 10, stiffness: 80, mass: 1}});
      if (central > 0) {
        glowDot(ctx, cx, cy, 120 * central, AMBER);
        drawIcon(ctx, 'bolt', cx, cy, 140 * central, (frame - 400) / 50, AMBER.replace('ALPHA', '1'));
      }
    } else {
      const collapse = Math.min(1, (frame - 600) / 120);
      rays(ctx, cx, cy, frame, 20, 100 + collapse * 400, CYAN);
      ICONS.forEach((ic, i) => {
        const a = (i / ICONS.length) * Math.PI * 2;
        const R = 340 * (1 - collapse);
        const ix = cx + Math.cos(a) * R;
        const iy = cy + Math.sin(a) * R;
        const color = COLS[i % 4];
        ctx.globalAlpha = 1 - collapse;
        drawIcon(ctx, ic, ix, iy, 90 * (1 - collapse * 0.5), 1, color.replace('ALPHA', '1'));
        ctx.globalAlpha = 1;
      });
      if (frame >= 720) {
        const st = spring({frame: frame - 720, fps, config: {damping: 8, stiffness: 130, mass: 0.8}});
        if (st > 0) {
          glowDot(ctx, cx, cy, 160 * st, AMBER);
          ctx.save(); ctx.translate(cx, cy); ctx.scale(st, st);
          ctx.strokeStyle = AMBER.replace('ALPHA', '1'); ctx.lineWidth = 10; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.arc(0, 0, 90, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, -50); ctx.lineTo(0, 50); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(50, 0); ctx.stroke();
          ctx.restore();
          ripple(ctx, cx, cy, frame, 720, 260, AMBER);
        }
      }
    }
    const vg = ctx.createRadialGradient(cx, height * 0.45, height * 0.3, cx, height * 0.45, height * 0.8);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.55)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, width, height);
    const pat = ctx.createPattern(grain, 'repeat');
    if (pat) {ctx.save(); ctx.globalAlpha = 0.08; ctx.translate((frame * 9) % 140, (frame * 7) % 140); ctx.fillStyle = pat; ctx.fillRect(-140, -140, width + 280, height + 280); ctx.restore();}
  }, [frame, fps, width, height, grain, cx, cy]);

  const titleIn = spring({frame: frame - 8, fps, config: {damping: 10, stiffness: 100, mass: 0.8}});
  const brandS = spring({frame: frame - 760, fps, config: {damping: 10, stiffness: 110, mass: 0.8}});
  const ctaS = spring({frame: frame - 810, fps, config: {damping: 11, stiffness: 110, mass: 0.8}});
  const globalOut = interpolate(frame, [880, 900], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{fontFamily, direction: 'rtl', opacity: globalOut, backgroundColor: BG}}>
      <canvas ref={ref} width={width} height={height} style={{position: 'absolute', inset: 0}} />
      {frame < 360 && (
        <div style={{position: 'absolute', top: '10%', left: 0, right: 0, textAlign: 'center', color: '#F1F5F9', fontSize: 72, fontWeight: 900, opacity: Math.min(1, titleIn), transform: `translateY(${(1 - titleIn) * 40}px)`}}>
          مكتبة الأيقونات
        </div>
      )}
      {frame >= 360 && frame < 600 && (
        <div style={{position: 'absolute', top: '80%', left: 0, right: 0, textAlign: 'center', color: '#F1F5F9', fontSize: 56, fontWeight: 700}}>
          حركة دائرية متصلة
        </div>
      )}
      {frame >= 760 && (
        <div style={{position: 'absolute', top: '58%', left: 0, right: 0, textAlign: 'center', color: '#F1F5F9', fontSize: 96, fontWeight: 900, transform: `scale(${brandS})`, opacity: Math.min(1, brandS)}}>
          {BRAND.name}
        </div>
      )}
      {frame >= 810 && (
        <div style={{position: 'absolute', top: '72%', left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div style={{background: '#38BDF8', color: '#0A0E1A', borderRadius: 50, padding: '18px 60px', fontSize: 42, fontWeight: 900, transform: `scale(${ctaS})`, boxShadow: '0 0 50px rgba(56,189,248,0.4)'}}>
            {BRAND.cta}
          </div>
        </div>
      )}
      {SFX.map(([f, name, vol, dur], k) => (
        <Sequence key={k} from={f} durationInFrames={dur}>
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
