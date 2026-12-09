import React, {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, continueRender, delayRender, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Tajawal';
import {BRAND} from './brand';

const {fontFamily} = loadFont('normal', {weights: ['500', '700', '800'], subsets: ['arabic', 'latin']});
const BG0 = '#0D111C', BG1 = '#0A0E1A', CYAN = '#22D3EE', AMBER = '#FBBF24', WHITE = '#F8FAFC', DIM = '#3B4A63';

const easeOutExpo = (t: number) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const prog = (f: number, s: number, e: number) => easeOutExpo(clamp((f - s) / (e - s)));

const SFX: [number, string, number, number][] = [
  [0, 'dot', 0.7, 10],
  [60, 'tick', 0.5, 6], [90, 'tick', 0.5, 6], [120, 'tick', 0.55, 6], [150, 'tick', 0.55, 6],
  [180, 'tick', 0.6, 6], [200, 'tick', 0.6, 6], [215, 'tick', 0.65, 6], [228, 'tick', 0.65, 6],
  [238, 'tick', 0.7, 6], [246, 'tick', 0.7, 6], [253, 'tick', 0.75, 6], [258, 'tick', 0.75, 6],
  [420, 'whoosh', 0.5, 30],
  [650, 'scan', 0.4, 40],
  [900, 'whoosh', 0.5, 30], [920, 'pop', 0.55, 12], [950, 'pop', 0.5, 12], [980, 'pop', 0.45, 12],
  [1500, 'whoosh', 0.5, 30], [1650, 'subbass', 0.8, 40],
  [2160, 'whoosh', 0.5, 30], [2350, 'stamp', 0.85, 20], [2400, 'chime', 0.7, 50],
];

const TextLine: React.FC<{text: string; from: number; to: number; color?: string; size?: number; top?: string; bold?: boolean}> = ({text, from, to, color = WHITE, size = 72, top = '82%', bold = true}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < from - 10 || frame > to) return null;
  const words = text.split(' ');
  const in0 = interpolate(frame, [from, from + 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const out = interpolate(frame, [to - 14, to], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', top, left: 80, right: 80, textAlign: 'center', opacity: in0 * out}}>
      {words.map((w, i) => {
        const s = spring({frame: frame - from - i * 5, fps, config: {damping: 11, stiffness: 140, mass: 0.7}});
        return (
          <span key={i} style={{display: 'inline-block', margin: '0 10px', color, fontSize: size, fontWeight: bold ? 800 : 500, opacity: Math.min(1, s), transform: `translateY(${(1 - s) * 50}px)`}}>
            {w}
          </span>
        );
      })}
    </div>
  );
};

export const ShapeFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  const [handle] = useState(() => delayRender('sf'));
  useEffect(() => { document.fonts.ready.then(() => continueRender(handle)); }, [handle]);
  const grain = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 140; c.height = 140;
    const g = c.getContext('2d')!; const img = g.createImageData(140, 140);
    for (let i = 0; i < 140 * 140; i++) {
      const v = random(`gv${i}`) > 0.5 ? 255 : 0;
      img.data[i * 4] = v; img.data[i * 4 + 1] = v; img.data[i * 4 + 2] = v;
      img.data[i * 4 + 3] = Math.floor(random(`ga${i}`) * 22);
    }
    g.putImageData(img, 0, 0); return c;
  }, []);
  const cx = width / 2, cy = height * 0.45;

  useLayoutEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx) return;
    const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, height * 0.8);
    bg.addColorStop(0, BG0); bg.addColorStop(1, BG1);
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = bg; ctx.fillRect(0, 0, width, height);
    const grid = ctx.createLinearGradient(0, 0, width, 0);
    grid.addColorStop(0, 'rgba(34,211,238,0.0)'); grid.addColorStop(0.5, 'rgba(34,211,238,0.05)'); grid.addColorStop(1, 'rgba(34,211,238,0.0)');
    ctx.fillStyle = grid; ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = 'rgba(59,74,99,0.25)'; ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 60) {ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();}
    for (let y = 0; y < height; y += 60) {ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();}

    ctx.globalCompositeOperation = 'lighter';
    if (frame < 420) {
      const dot = prog(frame, 0, 45);
      const line = prog(frame, 45, 160);
      const hourHand = prog(frame, 160, 360);
      const minuteHand = prog(frame, 180, 380);
      const tickA = prog(frame, 300, 400);
      if (dot > 0) {
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 40 * dot + 1);
        g.addColorStop(0, CYAN); g.addColorStop(1, 'rgba(34,211,238,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 40 * dot, 0, Math.PI * 2); ctx.fill();
      }
      if (line > 0) {
        ctx.strokeStyle = CYAN; ctx.lineWidth = 8; ctx.lineCap = 'round';
        const hw = 260 * line;
        ctx.beginPath(); ctx.moveTo(cx - hw, cy); ctx.lineTo(cx + hw, cy); ctx.stroke();
      }
      if (hourHand > 0) {
        ctx.strokeStyle = DIM; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx, cy, 260, 0, Math.PI * 2); ctx.stroke();
        for (let k = 0; k < 12; k++) {
          const a = (k / 12) * Math.PI * 2 - Math.PI / 2;
          const tickP = prog(frame, 220 + k * 12, 240 + k * 12);
          if (tickP > 0) {
            ctx.strokeStyle = k % 3 === 0 ? AMBER : WHITE;
            ctx.lineWidth = k % 3 === 0 ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * 240, cy + Math.sin(a) * 240);
            ctx.lineTo(cx + Math.cos(a) * (240 + 20 * tickP), cy + Math.sin(a) * (240 + 20 * tickP));
            ctx.stroke();
          }
        }
        const speedUp = Math.pow(clamp((frame - 280) / 140), 3);
        const hA = -Math.PI / 2 + (frame * 0.015 + speedUp * frame * 0.08) * hourHand;
        const mA = -Math.PI / 2 + (frame * 0.09 + speedUp * frame * 0.5) * minuteHand;
        ctx.strokeStyle = AMBER; ctx.lineWidth = 12; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(hA) * 130, cy + Math.sin(hA) * 130); ctx.stroke();
        ctx.strokeStyle = WHITE; ctx.lineWidth = 8;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(mA) * 200, cy + Math.sin(mA) * 200); ctx.stroke();
        if (tickA > 0) {
          const ta = clamp((frame - 350) / 50);
          ctx.fillStyle = `rgba(251,191,36,${0.4 * ta})`;
          ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.fill();
        }
      }
    } else if (frame < 900) {
      const morph = prog(frame, 420, 560);
      const scan = prog(frame, 560, 820);
      const fadeClock = 1 - easeInOutCubic(clamp((frame - 420) / 60));
      const lensR = 120 + morph * 180;
      const lensY = cy - (1 - morph) * 0 + (1 - easeInOutCubic(morph)) * 0;
      ctx.globalAlpha = fadeClock;
      ctx.strokeStyle = DIM; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(cx, cy, 260 * fadeClock, 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = 1;
      const glow = ctx.createRadialGradient(cx, lensY, lensR * 0.4, cx, lensY, lensR + 40);
      glow.addColorStop(0, 'rgba(34,211,238,0.15)'); glow.addColorStop(1, 'rgba(34,211,238,0)');
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, lensY, lensR + 40, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = CYAN; ctx.lineWidth = 14;
      ctx.beginPath(); ctx.arc(cx, lensY, lensR, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = WHITE; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx - lensR * 0.45, lensY - lensR * 0.45, lensR * 0.3, 0, Math.PI * 2); ctx.stroke();
      if (morph > 0.7) {
        const hA = Math.PI * 0.25;
        const hx = cx + Math.cos(hA) * (lensR + 10);
        const hy = lensY + Math.sin(hA) * (lensR + 10);
        ctx.save(); ctx.translate(hx, hy); ctx.rotate(hA + Math.PI / 4);
        ctx.fillStyle = AMBER; ctx.fillRect(-8, -10, 16, 80);
        ctx.fillStyle = '#8A5A22'; ctx.fillRect(-18, 60, 36, 60);
        ctx.restore();
      }
      if (scan > 0) {
        ctx.save(); ctx.beginPath(); ctx.arc(cx, lensY, lensR - 10, 0, Math.PI * 2); ctx.clip();
        for (let k = 0; k < 40; k++) {
          const px = random(`px${k}`) * width;
          const py = random(`py${k}`) * height;
          const inLens = Math.hypot(px - cx, py - lensY) < lensR - 10;
          if (inLens) {
            const orgA = 0.5 - 0.5 * scan;
            const newA = 0.8 + scan * 0.2;
            ctx.fillStyle = `rgba(251,191,36,${Math.random() > 0.5 ? orgA : newA})`;
            ctx.fillRect(px - 2, py - 2, 4, 4);
          }
        }
        const scanLine = (scan * 2 - 1) * lensR;
        ctx.strokeStyle = `rgba(34,211,238,${0.7})`; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx - lensR + 10, lensY + scanLine); ctx.lineTo(cx + lensR - 10, lensY + scanLine); ctx.stroke();
        ctx.restore();
      }
    } else if (frame < 1500) {
      const stretch = prog(frame, 900, 1080);
      const wA = clamp((frame - 1080) / 180);
      const w = 240 + stretch * 640;
      const h = 240 + stretch * 920;
      const rx = cx - w / 2, ry = cy - h / 2;
      ctx.strokeStyle = CYAN; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(rx, ry + 40);
      ctx.lineTo(rx, ry + 40 * (1 - stretch));
      ctx.quadraticCurveTo(rx, ry, rx + 40 * stretch, ry);
      ctx.lineTo(rx + w - 40 * stretch, ry);
      ctx.quadraticCurveTo(rx + w, ry, rx + w, ry + 40 * (1 - stretch));
      ctx.lineTo(rx + w, ry + h);
      ctx.lineTo(rx, ry + h);
      ctx.closePath(); ctx.stroke();
      ctx.fillStyle = 'rgba(10,14,26,0.92)'; ctx.fill();
      if (stretch > 0.9) {
        ctx.fillStyle = 'rgba(34,211,238,0.08)'; ctx.fillRect(rx, ry, w, 60);
        for (let k = 0; k < 3; k++) {
          ctx.fillStyle = k === 0 ? '#FF5F56' : k === 1 ? '#FFBD2E' : '#27C93F';
          ctx.beginPath(); ctx.arc(rx + 30 + k * 22, ry + 30, 7, 0, Math.PI * 2); ctx.fill();
        }
        for (let i = 0; i < 3; i++) {
          const cp = prog(frame, 1100 + i * 50, 1220 + i * 50);
          if (cp > 0) {
            const cy2 = ry + 120 + i * 180;
            ctx.fillStyle = 'rgba(34,211,238,0.12)';
            ctx.fillRect(rx + 40, cy2, (w - 80) * cp, 120);
            ctx.strokeStyle = 'rgba(34,211,238,0.5)'; ctx.lineWidth = 2;
            ctx.strokeRect(rx + 40, cy2, (w - 80) * cp, 120);
            if (cp > 0.7) {
              ctx.fillStyle = CYAN; ctx.font = `700 ${36 * cp}px ${fontFamily}`;
              ctx.fillText(['معالجة النصوص', 'توليد المشاهد', 'مكساج الصوت'][i], rx + 60, cy2 + 75);
            }
          }
        }
      }
      const indicatorX = rx + w - 30;
      const indicatorY = ry + h - 40;
      const pulse = Math.sin(frame * 0.15) * 0.3 + 1;
      ctx.fillStyle = `rgba(251,191,36,${wA * pulse})`;
      ctx.beginPath(); ctx.arc(indicatorX, indicatorY, 10, 0, Math.PI * 2); ctx.fill();
    } else if (frame < 2160) {
      const slide = prog(frame, 1500, 1700);
      const curveDraw = prog(frame, 1650, 1900);
      const counter = prog(frame, 1850, 2100);
      const fadeWin = 1 - easeInOutCubic(clamp((frame - 1500) / 120));
      if (fadeWin > 0) {
        ctx.globalAlpha = fadeWin;
        ctx.strokeStyle = CYAN; ctx.lineWidth = 6;
        ctx.strokeRect(cx - 440, cy - 580, 880, 1160);
        ctx.globalAlpha = 1;
      }
      const cStart = {x: cx - 380, y: cy + 400};
      const cEnd = {x: cx + 380, y: cy - 340};
      ctx.strokeStyle = CYAN; ctx.lineWidth = 12; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cStart.x, cStart.y);
      const cp1x = cStart.x + (cEnd.x - cStart.x) * 0.5;
      const cp1y = cStart.y + 60;
      const cp2x = cEnd.x - (cEnd.x - cStart.x) * 0.3;
      const cp2y = cEnd.y - 200;
      if (curveDraw < 1) {
        const pts = 60;
        const target = Math.floor(pts * curveDraw);
        for (let i = 0; i <= target; i++) {
          const t = i / pts;
          const x = (1 - t) ** 3 * cStart.x + 3 * (1 - t) ** 2 * t * cp1x + 3 * (1 - t) * t ** 2 * cp2x + t ** 3 * cEnd.x;
          const y = (1 - t) ** 3 * cStart.y + 3 * (1 - t) ** 2 * t * cp1y + 3 * (1 - t) * t ** 2 * cp2y + t ** 3 * cEnd.y;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else {
        ctx.beginPath(); ctx.moveTo(cStart.x, cStart.y);
        ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, cEnd.x, cEnd.y); ctx.stroke();
      }
      if (curveDraw >= 0.3) {
        for (let i = 0; i < 5; i++) {
          const t = 0.1 + i * 0.2;
          const x = (1 - t) ** 3 * cStart.x + 3 * (1 - t) ** 2 * t * cp1x + 3 * (1 - t) * t ** 2 * cp2x + t ** 3 * cEnd.x;
          const y = (1 - t) ** 3 * cStart.y + 3 * (1 - t) ** 2 * t * cp1y + 3 * (1 - t) * t ** 2 * cp2y + t ** 3 * cEnd.y;
          const p = prog(frame, 1700 + i * 30, 1800 + i * 30);
          ctx.fillStyle = AMBER; ctx.beginPath(); ctx.arc(x, y, 10 * p, 0, Math.PI * 2); ctx.fill();
        }
      }
      if (slide > 0 && counter > 0) {
        const num = Math.floor(98.7 * counter * 10) / 10;
        ctx.fillStyle = WHITE; ctx.font = `800 180px ${fontFamily}`; ctx.textAlign = 'center';
        ctx.fillText(`${num.toFixed(1)}%`, cx, cy - 80);
        ctx.fillStyle = CYAN; ctx.font = `500 42px ${fontFamily}`;
        ctx.fillText('دقة الإنجاز', cx, cy - 20);
        const check = prog(frame, 1950, 2050);
        if (check > 0) {
          ctx.strokeStyle = AMBER; ctx.lineWidth = 14; ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(cx + 220, cy - 140);
          ctx.lineTo(cx + 220 + 30 * check, cy - 140 + 30 * check);
          ctx.lineTo(cx + 220 + 30 * check + 60 * check, cy - 140 + 30 * check - 70 * check);
          ctx.stroke();
        }
      }
    } else {
      const collapse = prog(frame, 2160, 2340);
      const stamp = spring({frame: frame - 2340, fps, config: {damping: 8, stiffness: 130, mass: 0.8}});
      const tag = spring({frame: frame - 2450, fps, config: {damping: 11, stiffness: 110, mass: 0.8}});
      const flash = interpolate(frame, [2340, 2360, 2400], [0, 0.7, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      if (collapse < 1) {
        ctx.save(); ctx.translate(cx, cy);
        const sc = 1 - collapse * 0.7;
        ctx.scale(sc, sc); ctx.rotate(collapse * Math.PI * 2);
        ctx.strokeStyle = CYAN; ctx.lineWidth = 8;
        ctx.strokeRect(-440, -580, 880, 1160);
        ctx.beginPath();
        ctx.moveTo(-380, 400);
        ctx.bezierCurveTo(-380 + 380 * 0.5, 460, 380 - 380 * 0.3, -540, 380, -340);
        ctx.stroke();
        ctx.restore();
      }
      if (stamp > 0) {
        const s = 0.3 + stamp * 0.7;
        const rot = (1 - stamp) * -0.3;
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(s, s);
        ctx.strokeStyle = CYAN; ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(-80, -80); ctx.lineTo(-80, 80); ctx.lineTo(80, 80); ctx.lineTo(80, -80); ctx.closePath();
        ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, -50); ctx.lineTo(0, 50); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(50, 0); ctx.stroke();
        ctx.fillStyle = AMBER; ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      if (flash > 0) {
        ctx.fillStyle = `rgba(248,250,252,${flash})`; ctx.fillRect(0, 0, width, height);
      }
    }
    const anchor = ctx.createRadialGradient(cx, cy, 0, cx, cy, 28);
    anchor.addColorStop(0, CYAN); anchor.addColorStop(0.4, CYAN + 'AA'); anchor.addColorStop(1, 'rgba(34,211,238,0)');
    ctx.fillStyle = anchor; ctx.beginPath(); ctx.arc(cx, cy, 28, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    const vg = ctx.createRadialGradient(cx, height / 2, height * 0.35, cx, height / 2, height * 0.8);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.6)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, width, height);
    const pat = ctx.createPattern(grain, 'repeat');
    if (pat) {ctx.save(); ctx.globalAlpha = 0.08; ctx.translate((frame * 11) % 140, (frame * 7) % 140); ctx.fillStyle = pat; ctx.fillRect(-140, -140, width + 280, height + 280); ctx.restore();}
  }, [frame, width, height, grain, cx, cy, fontFamily]);

  const brandS = spring({frame: frame - 2480, fps, config: {damping: 10, stiffness: 110, mass: 0.8}});
  const ctaS = spring({frame: frame - 2560, fps, config: {damping: 10, stiffness: 110, mass: 0.8}});
  const globalOut = interpolate(frame, [2680, 2700], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{fontFamily, direction: 'rtl', opacity: globalOut, backgroundColor: BG1}}>
      <canvas ref={ref} width={width} height={height} style={{position: 'absolute', inset: 0}} />
      <TextLine text="تحديات متفرقة… تستهلك وقتك" from={200} to={420} />
      <TextLine text="تحتاج إلى رؤية أوضح" from={680} to={900} />
      <TextLine text="كل أدواتك في مكان واحد" from={1150} to={1500} color={CYAN} />
      <TextLine text="قرارات أسرع… ونتائج أدق" from={1800} to={2160} color={AMBER} />
      {frame >= 2480 && (
        <div style={{position: 'absolute', top: '62%', left: 0, right: 0, textAlign: 'center', color: WHITE, fontSize: 96, fontWeight: 800, transform: `scale(${brandS})`, opacity: Math.min(1, brandS)}}>
          {BRAND.name}
        </div>
      )}
      {frame >= 2540 && (
        <div style={{position: 'absolute', top: '72%', left: 0, right: 0, textAlign: 'center', color: DIM, fontSize: 40, fontWeight: 500, opacity: Math.min(1, brandS)}}>
          {BRAND.tagline}
        </div>
      )}
      {frame >= 2560 && (
        <div style={{position: 'absolute', top: '80%', left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div style={{background: CYAN, color: BG1, borderRadius: 60, padding: '22px 70px', fontSize: 44, fontWeight: 800, transform: `scale(${ctaS})`, boxShadow: '0 0 60px rgba(34,211,238,0.4)'}}>
            ابدأ تجربتك الآن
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
