import React, {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, continueRender, delayRender, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';

const {fontFamily} = loadFont('normal', {weights: ['700', '900'], subsets: ['arabic', 'latin']});
const BG = '#0F172A', CARD = '#1E293B', BORDER = '#38BDF8', TEXT = '#F1F5F9', FREE = '#22C55E', ACCENT = '#A78BFA';
const CARDS = [
  {name: 'ChatGPT', desc: 'محادثة ذكية وكتابة وبرمجة', icon: 0},
  {name: 'Stable Diffusion', desc: 'توليد صور من النص', icon: 1},
  {name: 'Whisper', desc: 'تحويل الصوت إلى نص', icon: 2},
  {name: 'Hugging Face', desc: 'آلاف النماذج المفتوحة', icon: 3},
  {name: 'Ollama', desc: 'شغّل النماذج على جهازك', icon: 4},
];
const SFX: [number, string, number, number][] = [
  [20, 'chime', 0.6, 30],
  [95, 'card', 0.6, 15], [125, 'pop', 0.5, 12],
  [245, 'card', 0.6, 15], [275, 'pop', 0.5, 12],
  [395, 'card', 0.6, 15], [425, 'pop', 0.5, 12],
  [545, 'card', 0.6, 15], [575, 'pop', 0.5, 12],
  [695, 'card', 0.6, 15], [725, 'pop', 0.5, 12],
  [845, 'chime', 0.7, 30],
];

const rr = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
};

const icon = (ctx: CanvasRenderingContext2D, idx: number, x: number, y: number, s: number, p: number) => {
  ctx.strokeStyle = BORDER; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (idx === 0) {
    const r1 = s * 0.35 * Math.min(1, p * 2);
    ctx.beginPath(); ctx.arc(x - s * 0.2, y - s * 0.15, r1, 0, Math.PI * 2 * Math.min(1, p * 2)); ctx.stroke();
    if (p > 0.4) {
      const p2 = Math.min(1, (p - 0.4) * 2.5);
      ctx.beginPath(); ctx.arc(x + s * 0.2, y + s * 0.15, s * 0.3 * p2, 0, Math.PI * 2 * p2); ctx.stroke();
    }
  } else if (idx === 1) {
    const rp = Math.min(1, p * 2.5);
    ctx.strokeRect(x - s * 0.4, y - s * 0.35, s * 0.8 * rp, s * 0.7 * rp);
    if (p > 0.4) {
      const mp = Math.min(1, (p - 0.4) * 2);
      ctx.beginPath(); ctx.moveTo(x - s * 0.3, y + s * 0.25); ctx.lineTo(x - s * 0.1, y + s * 0.25 - s * 0.35 * mp); ctx.lineTo(x + s * 0.1, y + s * 0.25); ctx.stroke();
      if (p > 0.7) {ctx.beginPath(); ctx.arc(x + s * 0.2, y - s * 0.15, s * 0.1 * ((p - 0.7) / 0.3), 0, Math.PI * 2); ctx.stroke();}
    }
  } else if (idx === 2) {
    ctx.beginPath();
    const pts = Math.floor(20 * Math.min(1, p * 1.5));
    for (let i = 0; i <= pts; i++) {
      const t = i / 20;
      const px = x - s * 0.45 + t * s * 0.9;
      const py = y + Math.sin(t * Math.PI * 4) * Math.sin(t * Math.PI) * s * 0.35;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
  } else if (idx === 3) {
    const ns = [[x - s * 0.35, y - s * 0.25], [x - s * 0.35, y + s * 0.25], [x, y - s * 0.35], [x, y], [x, y + s * 0.35], [x + s * 0.35, y - s * 0.15], [x + s * 0.35, y + s * 0.15]];
    if (p > 0.2) {
      ctx.globalAlpha = Math.min(1, (p - 0.2) * 2);
      for (let i = 0; i < 2; i++) for (let j = 2; j < 5; j++) {ctx.beginPath(); ctx.moveTo(ns[i][0], ns[i][1]); ctx.lineTo(ns[j][0], ns[j][1]); ctx.stroke();}
      for (let i = 2; i < 5; i++) for (let j = 5; j < 7; j++) {ctx.beginPath(); ctx.moveTo(ns[i][0], ns[i][1]); ctx.lineTo(ns[j][0], ns[j][1]); ctx.stroke();}
      ctx.globalAlpha = 1;
    }
    ns.forEach((n, i) => {
      const np = Math.min(1, Math.max(0, p * 2.5 - i * 0.1));
      if (np > 0) {ctx.beginPath(); ctx.arc(n[0], n[1], s * 0.06 * np, 0, Math.PI * 2); ctx.fillStyle = BORDER; ctx.fill();}
    });
  } else {
    const rp = Math.min(1, p * 2);
    ctx.strokeRect(x - s * 0.35, y - s * 0.25, s * 0.7 * rp, s * 0.45 * rp);
    if (p > 0.5) {
      const cp = Math.min(1, (p - 0.5) * 2);
      ctx.beginPath(); ctx.arc(x, y, s * 0.12, 0, Math.PI * 2 * cp); ctx.stroke();
      if (cp > 0.8) {
        ctx.beginPath(); ctx.moveTo(x + s * 0.12, y); ctx.lineTo(x + s * 0.05, y - s * 0.09); ctx.lineTo(x + s * 0.19, y - s * 0.09); ctx.closePath(); ctx.stroke();
      }
    }
  }
};

export const AITools: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  const [handle] = useState(() => delayRender('ait'));
  useEffect(() => {document.fonts.ready.then(() => continueRender(handle));}, [handle]);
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
  const cx = width / 2, cy = height / 2;
  const isIntro = frame < 90;
  const isOutro = frame >= 840;
  const cardIdx = (!isIntro && !isOutro) ? Math.floor((frame - 90) / 150) : -1;
  const local = (!isIntro && !isOutro) ? (frame - 90) % 150 : 0;

  useLayoutEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx) return;
    const bg = ctx.createLinearGradient(0, 0, 0, height);
    bg.addColorStop(0, BG); bg.addColorStop(1, '#0A0F1E');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = 'rgba(56,189,248,0.07)';
    for (let x = 24; x < width; x += 48) for (let y = 24; y < height; y += 48) {ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();}
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 520);
    glow.addColorStop(0, 'rgba(56,189,248,0.1)'); glow.addColorStop(1, 'rgba(56,189,248,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, width, height);
    if (isIntro) {
      const ip = Math.min(1, frame / 60);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + frame * 0.008;
        ctx.globalAlpha = 0.35 * ip;
        icon(ctx, i, cx + Math.cos(a) * 340, cy + Math.sin(a) * 340, 90, ip);
        ctx.globalAlpha = 1;
      }
    } else if (isOutro) {
      const op = Math.min(1, local / 40);
      ctx.globalAlpha = op;
      ctx.strokeStyle = BORDER; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(cx, cy - 120, 90, 0, Math.PI * 2 * op); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - 165); ctx.lineTo(cx, cy - 75); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 45, cy - 120); ctx.lineTo(cx + 45, cy - 120); ctx.stroke();
      ctx.globalAlpha = 1;
    } else {
      const inP = spring({frame: local, fps, config: {damping: 10, stiffness: 80, mass: 0.9}});
      const outP = local > 120 ? Math.min(1, (local - 120) / 30) : 0;
      const cardW = 820, cardH = 880;
      const cardX = cx - cardW / 2;
      const cardY = cy + (1 - inP) * 420 - outP * 520 - cardH / 2;
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      rr(ctx, cardX + 10, cardY + 10, cardW, cardH, 44); ctx.fill();
      const cg = ctx.createLinearGradient(cardX, cardY, cardX, cardY + cardH);
      cg.addColorStop(0, CARD); cg.addColorStop(1, '#16213A');
      ctx.fillStyle = cg; rr(ctx, cardX, cardY, cardW, cardH, 44); ctx.fill();
      ctx.strokeStyle = BORDER; ctx.lineWidth = 3;
      rr(ctx, cardX, cardY, cardW, cardH, 44); ctx.stroke();
      ctx.strokeStyle = 'rgba(56,189,248,0.25)'; ctx.lineWidth = 1;
      rr(ctx, cardX + 14, cardY + 14, cardW - 28, cardH - 28, 32); ctx.stroke();
      const iconP = Math.min(1, Math.max(0, (local - 8) / 55));
      if (iconP > 0) icon(ctx, CARDS[cardIdx].icon, cx, cardY + 300, 320, iconP);
      const freeP = Math.min(1, Math.max(0, (local - 45) / 20));
      if (freeP > 0) {
        const pulse = 1 + Math.sin(frame * 0.12) * 0.04;
        ctx.fillStyle = FREE;
        rr(ctx, cx - 115 * pulse, cardY + cardH - 150, 230 * pulse, 84, 42); ctx.fill();
      }
    }
    const vg = ctx.createRadialGradient(cx, cy, height * 0.34, cx, cy, height * 0.78);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.55)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, width, height);
    const pat = ctx.createPattern(grain, 'repeat');
    if (pat) {ctx.save(); ctx.globalAlpha = 0.09; ctx.translate((frame * 11) % 140, (frame * 7) % 140); ctx.fillStyle = pat; ctx.fillRect(-140, -140, width + 280, height + 280); ctx.restore();}
  }, [frame, fps, width, height, grain, isIntro, isOutro, cardIdx, local, cx, cy]);

  const w = (text: string, from: number, size: number, color: string, top: string, bold = true) => {
    const inP = interpolate(frame, [from, from + 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    const outP = interpolate(frame, [from + 110, from + 130], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    if (frame < from - 5) return null;
    return (
      <div style={{position: 'absolute', top, left: 70, right: 70, textAlign: 'center', color, fontSize: size, fontWeight: bold ? 900 : 700, opacity: inP * outP, transform: `translateY(${(1 - inP) * 40}px)`}}>
        {text.split(' ').map((x, i) => {
          const s = spring({frame: frame - from - i * 5, fps, config: {damping: 11, stiffness: 140, mass: 0.7}});
          return <span key={i} style={{display: 'inline-block', margin: '0 8px', opacity: Math.min(1, s), transform: `translateY(${(1 - s) * 30}px)`}}>{x}</span>;
        })}
      </div>
    );
  };

  const globalOut = interpolate(frame, [880, 900], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{fontFamily, direction: 'rtl', opacity: globalOut, backgroundColor: BG}}>
      <canvas ref={ref} width={width} height={height} style={{position: 'absolute', inset: 0}} />
      {w('أدوات الذكاء الاصطناعي', 10, 92, TEXT, '32%')}
      {w('مجانية 100%', 35, 64, FREE, '42%', false)}
      {!isIntro && !isOutro && (
        <>
          {w(CARDS[cardIdx].name, 90 + cardIdx * 150 + 20, 78, TEXT, '58%')}
          {w(CARDS[cardIdx].desc, 90 + cardIdx * 150 + 35, 44, ACCENT, '68%', false)}
          {(() => {
            const fp = interpolate(frame, [90 + cardIdx * 150 + 50, 90 + cardIdx * 150 + 65], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            const fo = interpolate(frame, [90 + cardIdx * 150 + 120, 90 + cardIdx * 150 + 140], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            return (
              <div style={{position: 'absolute', top: '76%', left: 0, right: 0, textAlign: 'center', color: FREE, fontSize: 54, fontWeight: 900, opacity: fp * fo, transform: `scale(${0.6 + fp * 0.4})`}}>
                مجاني ✓
              </div>
            );
          })()}
        </>
      )}
      {w('ابدأ اليوم', 845, 92, TEXT, '38%')}
      {w('بدون تكلفة', 865, 58, FREE, '48%', false)}
      {SFX.map(([f, name, vol, dur], k) => (
        <Sequence key={k} from={f} durationInFrames={dur}>
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
