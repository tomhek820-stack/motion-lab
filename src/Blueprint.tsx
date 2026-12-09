import React, {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, continueRender, delayRender, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Tajawal';
import {BRAND} from './brand';

const {fontFamily} = loadFont('normal', {weights: ['500', '700', '800'], subsets: ['arabic', 'latin']});
const PAPER0 = '#0B1F3A', LINE = '#DCE9F5', CYANL = '#7FD4FF', GRID = '#1E4A78', AMBER = '#F5A623', CORAL = '#FF6B57', GREEN = '#35D07F', WARM = '#FFF3D6';
const SFX: [number, string, number, number][] = [
  [12, 'pen', 0.5, 14], [70, 'snap', 0.6, 6], [105, 'snap', 0.6, 6], [140, 'snap', 0.6, 6],
  [170, 'whoosh', 0.4, 24], [190, 'snap', 0.5, 6], [230, 'snap', 0.5, 6],
  [320, 'flood', 0.6, 45], [500, 'whoosh', 0.5, 24], [665, 'stamp', 0.9, 18], [700, 'chime', 0.5, 30],
];

const rectPoint = (x: number, y: number, w: number, h: number, p: number) => {
  const per = 2 * (w + h);
  let len = Math.max(0, Math.min(1, p)) * per;
  const seg = [[x + w, y], [x + w, y + h], [x, y + h], [x, y]];
  let px = x, py = y;
  for (const [nx, ny] of seg) {
    const l = Math.hypot(nx - px, ny - py);
    if (len >= l) {len -= l; px = nx; py = ny;}
    else {const u = l ? len / l : 0; return {x: px + (nx - px) * u, y: py + (ny - py) * u};}
  }
  return {x: px, y: py};
};

const trimRect = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, p: number) => {
  const tip = rectPoint(x, y, w, h, p);
  ctx.beginPath(); ctx.moveTo(x, y);
  const per = 2 * (w + h);
  let len = Math.max(0, Math.min(1, p)) * per;
  const seg = [[x + w, y], [x + w, y + h], [x, y + h], [x, y]];
  let px = x, py = y;
  for (const [nx, ny] of seg) {
    const l = Math.hypot(nx - px, ny - py);
    if (len >= l) {ctx.lineTo(nx, ny); len -= l;}
    else {const u = l ? len / l : 0; ctx.lineTo(px + (nx - px) * u, py + (ny - py) * u); break;}
    px = nx; py = ny;
  }
  ctx.stroke();
  return tip;
};

const Line: React.FC<{text: string; from: number; to: number; size?: number; color?: string; y?: number}> = ({text, from, to, size = 70, color = LINE, y = 80}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < from - 20 || frame > to) return null;
  const out = interpolate(frame, [to - 10, to], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', top: `${y}%`, left: 60, right: 60, textAlign: 'center', color, fontSize: size, fontWeight: 800, opacity: out}}>
      {text.split(' ').map((w, i) => {
        const s = spring({frame: frame - from - i * 6, fps, config: {damping: 13, stiffness: 130, mass: 0.7}});
        return <span key={i} style={{display: 'inline-block', margin: '0 10px', opacity: Math.min(1, s), transform: `translateY(${(1 - s) * 40}px)`}}>{w}</span>;
      })}
    </div>
  );
};

export const Blueprint: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  const [handle] = useState(() => delayRender('bp'));
  useEffect(() => { document.fonts.ready.then(() => continueRender(handle)); }, [handle]);
  const grain = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 140; c.height = 140;
    const g = c.getContext('2d')!; const img = g.createImageData(140, 140);
    for (let i = 0; i < 140 * 140; i++) {
      const v = random(`bgv${i}`) > 0.5 ? 255 : 0;
      img.data[i * 4] = v; img.data[i * 4 + 1] = v; img.data[i * 4 + 2] = v;
      img.data[i * 4 + 3] = Math.floor(random(`bga${i}`) * 34);
    }
    g.putImageData(img, 0, 0); return c;
  }, []);
  const cx = width / 2, cy = height * 0.42;

  const scene = (ctx: CanvasRenderingContext2D, idx: number, x: number, y: number, w: number, h: number, t: number) => {
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    const sky = ctx.createLinearGradient(x, y, x, y + h);
    if (idx === 0) {sky.addColorStop(0, '#1B3B6F'); sky.addColorStop(1, '#F5A623');}
    else if (idx === 1) {sky.addColorStop(0, '#12294A'); sky.addColorStop(1, '#FF6B57');}
    else {sky.addColorStop(0, '#0E2A47'); sky.addColorStop(1, '#35D07F');}
    ctx.fillStyle = sky; ctx.fillRect(x, y, w, h);
    if (idx === 0) {
      const sy = y + h * (0.75 - 0.35 * Math.min(1, t));
      const sg = ctx.createRadialGradient(x + w * 0.65, sy, 0, x + w * 0.65, sy, w * 0.3);
      sg.addColorStop(0, WARM); sg.addColorStop(1, 'rgba(255,243,214,0)');
      ctx.fillStyle = sg; ctx.fillRect(x, y, w, h);
      ctx.fillStyle = '#0B1F3A';
      ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + w * 0.35, y + h * 0.55); ctx.lineTo(x + w * 0.7, y + h); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x + w * 0.45, y + h); ctx.lineTo(x + w * 0.8, y + h * 0.45); ctx.lineTo(x + w * 1.1, y + h); ctx.fill();
    } else if (idx === 1) {
      for (let b = 0; b < 5; b++) {
        const bh = h * (0.2 + 0.5 * random(`bar${b}`)) * Math.min(1, t * 1.4 - b * 0.12);
        ctx.fillStyle = b % 2 ? CYANL : WARM;
        ctx.fillRect(x + w * (0.12 + b * 0.16), y + h - Math.max(0, bh), w * 0.1, Math.max(0, bh));
      }
    } else {
      ctx.strokeStyle = WARM; ctx.lineWidth = Math.max(2, w * 0.03); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, Math.min(w, h) * 0.28, t * 2, t * 2 + Math.PI * 1.5); ctx.stroke();
      ctx.fillStyle = WARM;
      ctx.beginPath(); ctx.moveTo(x + w * 0.44, y + h * 0.36); ctx.lineTo(x + w * 0.44, y + h * 0.64); ctx.lineTo(x + w * 0.66, y + h * 0.5); ctx.fill();
    }
    ctx.restore();
  };

  useLayoutEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx) return;
    const sheet = interpolate(frame, [0, 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    const bg = ctx.createLinearGradient(0, 0, width, height);
    bg.addColorStop(0, PAPER0); bg.addColorStop(1, '#061426');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = bg; ctx.fillRect(0, 0, width, height);
    const drift = Math.sin(frame * 0.004) * 10;
    ctx.strokeStyle = GRID; ctx.lineWidth = 1;
    ctx.globalAlpha = 0.5 * sheet;
    for (let x = -40; x < width + 40; x += 40) {ctx.beginPath(); ctx.moveTo(x + drift * 0.4, 0); ctx.lineTo(x + drift * 0.4, height); ctx.stroke();}
    for (let y = -40; y < height + 40; y += 40) {ctx.beginPath(); ctx.moveTo(0, y + drift * 0.4); ctx.lineTo(width, y + drift * 0.4); ctx.stroke();}
    ctx.globalAlpha = 0.85 * sheet; ctx.lineWidth = 1.6;
    for (let x = -200; x < width + 200; x += 200) {ctx.beginPath(); ctx.moveTo(x + drift, 0); ctx.lineTo(x + drift, height); ctx.stroke();}
    for (let y = -200; y < height + 200; y += 200) {ctx.beginPath(); ctx.moveTo(0, y + drift); ctx.lineTo(width, y + drift); ctx.stroke();}
    ctx.globalAlpha = 1;
    ctx.strokeStyle = CYANL; ctx.lineWidth = 3;
    const m = 50, L = 46;
    [[m, m, 1, 1], [width - m, m, -1, 1], [m, height - m, 1, -1], [width - m, height - m, -1, -1]].forEach(([x, y, sx, sy]) => {
      ctx.beginPath(); ctx.moveTo(x, y + sy * L); ctx.lineTo(x, y); ctx.lineTo(x + sx * L, y); ctx.stroke();
    });
    if (frame >= 10 && frame < 70) {
      const wp = interpolate(frame, [12, 45], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      const px = width * 0.78 - wp * width * 0.42, py = height * 0.3;
      ctx.fillStyle = 'rgba(6,20,38,0.5)';
      ctx.beginPath(); ctx.ellipse(px, py + 16, 26, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = WARM;
      ctx.beginPath(); ctx.moveTo(px, py - 22); ctx.lineTo(px + 13, py + 6); ctx.lineTo(px - 13, py + 6); ctx.fill();
      ctx.strokeStyle = CYANL; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(width * 0.78, py + 8); ctx.lineTo(px, py + 8); ctx.stroke();
    }
    if (frame >= 45 && frame < 175) {
      const lp = interpolate(frame, [50, 70], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      ctx.strokeStyle = CORAL; ctx.lineWidth = 3; ctx.setLineDash([12, 10]);
      ctx.beginPath(); ctx.moveTo(width * 0.36, height * 0.3); ctx.lineTo(width * 0.36 + (cx - width * 0.36) * lp, height * 0.3 + (cy - 120 - height * 0.3) * lp); ctx.stroke();
      ctx.setLineDash([]);
    }
    const rowY = cy - 90;
    const centers = [cx - 320, cx, cx + 320];
    const drawP = [interpolate(frame, [70, 105], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), interpolate(frame, [105, 140], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), interpolate(frame, [140, 172], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})];
    const zoom = interpolate(frame, [500, 560], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    const floodX = width * 1.08 - interpolate(frame, [320, 495], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) * width * 1.16;
    for (let i = 0; i < 3; i++) {
      if (frame < 70 + i * 35) continue;
      const isMid = i === 1;
      const zw = isMid ? zoom : 0;
      const w = 280 + (900 - 280) * zw, h = 180 + (1500 - 180) * zw;
      const x = centers[i] - w / 2 + (isMid ? 0 : 0), y = rowY + (cy - 750 - rowY) * zw;
      const fadeOther = isMid ? 1 : 1 - zoom;
      if (fadeOther <= 0.01) continue;
      ctx.globalAlpha = fadeOther;
      if (frame >= 320 && centers[i] + 140 > floodX) {
        const t = interpolate(frame, [320 + (2 - i) * 45, 470 + (2 - i) * 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        ctx.save(); ctx.beginPath(); ctx.rect(Math.max(x, floodX), y, Math.min(x + w, width) - Math.max(x, floodX), h); ctx.clip();
        scene(ctx, i, x, y, w, h, t + (frame > 500 ? (frame - 500) * 0.02 : 0));
        ctx.restore();
      }
      ctx.strokeStyle = frame >= 320 && centers[i] > floodX ? WARM : LINE;
      ctx.lineWidth = 4;
      const tip = trimRect(ctx, x, y, w, h, drawP[i]);
      if (drawP[i] < 1) {
        ctx.fillStyle = WARM; ctx.beginPath(); ctx.arc(tip.x, tip.y, 7, 0, Math.PI * 2); ctx.fill();
      }
      if (drawP[i] >= 1 && zw < 0.1) {
        ctx.strokeStyle = CORAL; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x, y - 22); ctx.lineTo(x + w, y - 22); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x, y - 30); ctx.lineTo(x, y - 14); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + w, y - 30); ctx.lineTo(x + w, y - 14); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    if (frame >= 170 && frame < 330) {
      const cIn = spring({frame: frame - 172, fps, config: {damping: 12, stiffness: 80, mass: 0.9}});
      const cOut = interpolate(frame, [315, 330], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      const a = cIn * cOut;
      const R = 210 * a;
      const ang = frame * 0.02 + Math.sin(frame * 0.01) * 0.4;
      ctx.strokeStyle = `rgba(127,212,255,${0.5 * a})`; ctx.lineWidth = 2;
      for (let k = 0; k < 36; k++) {
        const ta = (k / 36) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(ta) * R, cy + Math.sin(ta) * R * 0.5);
        ctx.lineTo(cx + Math.cos(ta) * (R + (k % 3 ? 10 : 20)), cy + Math.sin(ta) * (R + (k % 3 ? 10 : 20)) * 0.5); ctx.stroke();
      }
      ctx.strokeStyle = `rgba(220,233,245,${0.9 * a})`; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.ellipse(cx, cy, R, R * 0.5, 0, ang, ang + Math.PI * 1.2); ctx.stroke();
      const nx = cx + Math.cos(ang) * R, ny = cy + Math.sin(ang) * R * 0.5;
      const arm = ctx.createLinearGradient(cx, cy - 160 * a, nx, ny);
      arm.addColorStop(0, '#9FB6CC'); arm.addColorStop(0.5, WARM); arm.addColorStop(1, '#6C8299');
      ctx.strokeStyle = arm; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.moveTo(cx, cy - 160 * a); ctx.lineTo(nx, ny); ctx.stroke();
      ctx.fillStyle = WARM; ctx.beginPath(); ctx.arc(nx, ny, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#9FB6CC'; ctx.beginPath(); ctx.arc(cx, cy - 160 * a, 14 * a, 0, Math.PI * 2); ctx.fill();
      for (const [rf, ry] of [[190, cy + 260], [230, cy + 320]] as [number, number][]) {
        const rp = interpolate(frame, [rf, rf + 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        if (rp > 0) {
          const snap = spring({frame: frame - rf, fps, config: {damping: 8, stiffness: 160, mass: 0.6}});
          ctx.strokeStyle = `rgba(255,107,87,${0.8 * rp})`; ctx.lineWidth = 6;
          ctx.beginPath(); ctx.moveTo(cx - 380, ry + (1 - snap) * 30); ctx.lineTo(cx - 380 + 760 * rp, ry + (1 - snap) * 30); ctx.stroke();
        }
      }
    }
    if (frame >= 320 && frame < 500) {
      const fg = ctx.createLinearGradient(floodX - 90, 0, floodX + 30, 0);
      fg.addColorStop(0, 'rgba(245,166,35,0)'); fg.addColorStop(0.7, 'rgba(255,243,214,0.55)'); fg.addColorStop(1, 'rgba(245,166,35,0)');
      ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = fg; ctx.fillRect(floodX - 90, 0, 120, height);
      ctx.globalCompositeOperation = 'source-over';
    }
    if (frame >= 470 && frame < 505) {
      const cp = interpolate(frame, [470, 486], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      ctx.strokeStyle = GREEN; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx + 300, cy + 250); ctx.lineTo(cx + 300 + 26 * cp, cy + 250 + 26 * cp); ctx.lineTo(cx + 300 + 26 * cp + 44 * cp, cy + 250 + 26 * cp - 52 * cp); ctx.stroke();
    }
    if (frame >= 660 && frame < 700) {
      const age = frame - 665;
      if (age > 0) {
        ctx.strokeStyle = `rgba(255,243,214,${0.5 * (1 - age / 35)})`; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.ellipse(cx, height * 0.4, age * 26, age * 13, 0, 0, Math.PI * 2); ctx.stroke();
      }
    }
    const vg = ctx.createRadialGradient(cx, height * 0.5, height * 0.34, cx, height * 0.5, height * 0.74);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(4,10,20,0.6)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, width, height);
    const pat = ctx.createPattern(grain, 'repeat');
    if (pat) {ctx.save(); ctx.globalAlpha = 0.1; ctx.translate((frame * 11) % 140, (frame * 5) % 140); ctx.fillStyle = pat; ctx.fillRect(-140, -140, width + 280, height + 280); ctx.restore();}
  }, [frame, fps, width, height, grain, cx, cy]);

  const writeP = interpolate(frame, [12, 45], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const ideaLift = interpolate(frame, [48, 70], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const stamp = spring({frame: frame - 665, fps, config: {damping: 7, stiffness: 170, mass: 0.7}});
  const cta = spring({frame: frame - 720, fps, config: {damping: 11, stiffness: 120, mass: 0.8}});
  const globalOut = interpolate(frame, [744, 750], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{fontFamily, direction: 'rtl', opacity: globalOut, backgroundColor: '#061426'}}>
      <canvas ref={ref} width={width} height={height} style={{position: 'absolute', inset: 0}} />
      {frame < 70 && (
        <div style={{position: 'absolute', top: `${26 - ideaLift * 14}%`, right: `${18 + ideaLift * 40}%`, color: WARM, fontSize: 110 - ideaLift * 50, fontWeight: 800, clipPath: `inset(0 0 0 ${100 - writeP * 100}%)`, opacity: 1 - ideaLift * 0.3}}>
          فكرة
        </div>
      )}
      <Line text="من خط… إلى مخطط" from={80} to={168} />
      <Line text="المحرك يقيس ويبني" from={200} to={318} />
      <Line text="ثم يمر الضوء… فيصبح فيديو" from={340} to={498} color={AMBER} />
      <Line text="فيديو كامل. من فكرة واحدة." from={560} to={650} size={62} />
      {frame >= 660 && (
        <div style={{position: 'absolute', top: '32%', left: 0, right: 0, textAlign: 'center', color: WARM, fontSize: 150, fontWeight: 800, transform: `scale(${0.6 + stamp * 0.4}) rotate(${(1 - stamp) * -4}deg)`, textShadow: '0 6px 0 rgba(6,20,38,0.6)'}}>
          {BRAND.name}
        </div>
      )}
      <Line text={BRAND.tagline} from={700} to={750} size={52} color={CYANL} y={50} />
      {frame >= 716 && (
        <div style={{position: 'absolute', top: '58%', left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div style={{border: `3px solid ${AMBER}`, color: WARM, borderRadius: 14, padding: '16px 58px', fontSize: 46, fontWeight: 700, transform: `scale(${cta})`, boxShadow: '0 0 50px rgba(245,166,35,0.3)'}}>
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
