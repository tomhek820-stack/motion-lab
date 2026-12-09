import React, {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, continueRender, delayRender, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Almarai';
import {BRAND} from './brand';

const {fontFamily} = loadFont('normal', {weights: ['400', '700', '800'], subsets: ['arabic', 'latin']});
const WOOD0 = '#2B1D14', WOOD1 = '#3E2A1C', HOLE = '#1A110B', STEEL = '#B8C4CC', STEEL_D = '#6E7B85', BRASS = '#C98A3D', BRASS_L = '#E8B563', ORANGE = '#FF7A1A', TEAL = '#2FBF9F', CREAM = '#F4E9D8', INK = '#1C130C', KEY = '#FFD9A0';
const TOOLS = [
  {name: 'Termux', role: 'تكتب الأوامر من جوالك'},
  {name: 'Git', role: 'يلتقط التغييرات كفروع'},
  {name: 'GitHub', role: 'يحفظ العدة سحابيًا'},
  {name: 'Actions', role: 'يشغّل البناء والرندر'},
  {name: 'Remotion', role: 'يحوّل الكود إلى إطارات'},
  {name: 'ffmpeg', role: 'يسوّي الصوت إلى -14 LUFS'},
];
const SFX: [number, string, number, number][] = [
  [45, 'whoosh', 0.4, 20], [70, 'knock', 0.5, 12], [145, 'whoosh', 0.4, 20], [185, 'ratchet', 0.6, 20],
  [245, 'whoosh', 0.4, 20], [280, 'slide', 0.6, 24], [345, 'whoosh', 0.4, 20], [380, 'ratchet', 0.5, 24],
  [445, 'whoosh', 0.4, 20], [480, 'slide', 0.5, 20], [545, 'whoosh', 0.4, 20], [600, 'ding', 0.7, 30],
  [665, 'stamp', 0.8, 18], [700, 'chime', 0.5, 30],
];

const shadow = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number) => {
  const g = ctx.createRadialGradient(x, y, 0, x, y, w);
  g.addColorStop(0, 'rgba(10,6,3,0.5)'); g.addColorStop(1, 'rgba(10,6,3,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.28, 0, 0, Math.PI * 2); ctx.fill();
};
const metal = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, light: string, dark: string) => {
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, light); g.addColorStop(0.5, dark); g.addColorStop(1, light);
  return g;
};

const Label: React.FC<{i: number; from: number; to: number}> = ({i, from, to}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < from - 16 || frame > to) return null;
  const out = interpolate(frame, [to - 10, to], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const t = TOOLS[i];
  return (
    <div style={{position: 'absolute', bottom: 150, left: 60, right: 60, opacity: out}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20, justifyContent: 'flex-start'}}>
        <div style={{background: ORANGE, color: INK, fontWeight: 800, fontSize: 40, borderRadius: 12, padding: '6px 18px'}}>{`0${i + 1}/06`}</div>
        <div style={{color: CREAM, fontSize: 84, fontWeight: 800}}>{t.name}</div>
      </div>
      <div style={{marginTop: 14, color: TEAL, fontSize: 46, fontWeight: 700}}>
        {t.role.split(' ').map((w, k) => {
          const s = spring({frame: frame - from - 8 - k * 5, fps, config: {damping: 12, stiffness: 140, mass: 0.7}});
          return <span key={k} style={{display: 'inline-block', margin: '0 8px', opacity: Math.min(1, s), transform: `translateY(${(1 - s) * 40}px)`}}>{w}</span>;
        })}
      </div>
    </div>
  );
};

export const Workshop: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  const [handle] = useState(() => delayRender('ws'));
  useEffect(() => { document.fonts.ready.then(() => continueRender(handle)); }, [handle]);
  const grain = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 140; c.height = 140;
    const g = c.getContext('2d')!; const img = g.createImageData(140, 140);
    for (let i = 0; i < 140 * 140; i++) {
      const v = random(`wv${i}`) > 0.5 ? 255 : 0;
      img.data[i * 4] = v; img.data[i * 4 + 1] = v; img.data[i * 4 + 2] = v;
      img.data[i * 4 + 3] = Math.floor(random(`wa${i}`) * 30);
    }
    g.putImageData(img, 0, 0); return c;
  }, []);

  const camX = (() => {
    if (frame < 45) return 0;
    const idx = Math.max(0, Math.min(5, Math.floor((frame - 45) / 100)));
    const local = frame - (45 + idx * 100);
    if (local > 80 && idx < 5) {
      const t = (local - 80) / 20;
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      return (idx + e) * 1080;
    }
    return idx * 1080;
  })();

  const tool = (ctx: CanvasRenderingContext2D, i: number, x: number, y: number, lt: number) => {
    const lift = spring({frame: lt, fps, config: {damping: 9, stiffness: 90, mass: 0.8}});
    const ty = y - lift * 40;
    const swing = Math.exp(-lt * 0.045) * Math.sin(lt * 0.28) * 0.22;
    shadow(ctx, x, y + 210, 190);
    ctx.save(); ctx.translate(x, ty); ctx.rotate(swing);
    if (i === 0) {
      ctx.fillStyle = metal(ctx, -190, -130, 380, 260, STEEL, STEEL_D);
      ctx.fillRect(-190, -130, 380, 260);
      ctx.fillStyle = '#0D1B12'; ctx.fillRect(-170, -110, 340, 200);
      const glow = ctx.createRadialGradient(0, -10, 0, 0, -10, 200);
      glow.addColorStop(0, 'rgba(47,191,159,0.25)'); glow.addColorStop(1, 'rgba(47,191,159,0)');
      ctx.fillStyle = glow; ctx.fillRect(-170, -110, 340, 200);
      ctx.font = '700 30px monospace'; ctx.fillStyle = TEAL; ctx.textAlign = 'left';
      const lines = ['$ git push', '✓ rendered', '$ gh run watch'];
      lines.forEach((ln, k) => {
        const kp = interpolate(lt, [20 + k * 18, 34 + k * 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        ctx.fillText(ln.slice(0, Math.floor(ln.length * kp)), -150, -60 + k * 52);
      });
      if (Math.floor(lt / 12) % 2 === 0) {ctx.fillStyle = CREAM; ctx.fillRect(-150 + 180, -60 + 2 * 52 - 24, 14, 28);}
    } else if (i === 1) {
      const torque = lt > 40 ? spring({frame: lt - 40, fps, config: {damping: 7, stiffness: 120, mass: 0.7}}) : 0;
      ctx.rotate(torque * 1.1);
      ctx.fillStyle = metal(ctx, -40, -180, 80, 300, STEEL, STEEL_D);
      ctx.fillRect(-26, -160, 52, 260);
      ctx.beginPath(); ctx.arc(0, -170, 62, 0.6, Math.PI * 2 - 0.6); ctx.lineWidth = 34; ctx.strokeStyle = metal(ctx, -60, -230, 120, 120, STEEL, STEEL_D); ctx.stroke();
      ctx.fillStyle = BRASS; ctx.beginPath(); ctx.arc(0, 120, 40, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = BRASS_L; ctx.beginPath(); ctx.arc(0, 120, 22, 0, Math.PI * 2); ctx.fill();
    } else if (i === 2) {
      const dx = spring({frame: lt - 18, fps, config: {damping: 10, stiffness: 70, mass: 0.9}});
      ctx.fillStyle = metal(ctx, -200, -110, 400, 220, BRASS, '#8A5A22');
      ctx.fillRect(-200, -110, 400, 220);
      ctx.fillStyle = WOOD0; ctx.fillRect(-180, -90 + dx * 60, 360, 120);
      for (let k = 0; k < 4; k++) {
        const kp = spring({frame: lt - 30 - k * 6, fps, config: {damping: 9, stiffness: 110, mass: 0.7}});
        ctx.fillStyle = k % 2 ? STEEL : ORANGE;
        ctx.fillRect(-150 + k * 85, -70 + dx * 60 - kp * 26, 40, 80);
      }
      ctx.fillStyle = BRASS_L; ctx.fillRect(-40, 60 + dx * 60, 80, 16);
    } else if (i === 3) {
      const spin = interpolate(lt, [10, 60], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      const ang = spin * spin * 6 + lt * 0.02;
      const gear = (gx: number, gy: number, r: number, a: number, col: string) => {
        ctx.save(); ctx.translate(gx, gy); ctx.rotate(a);
        ctx.fillStyle = col;
        for (let k = 0; k < 12; k++) {ctx.save(); ctx.rotate((k / 12) * Math.PI * 2); ctx.fillRect(-14, -r - 18, 28, 30); ctx.restore();}
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = WOOD0; ctx.beginPath(); ctx.arc(0, 0, r * 0.35, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      };
      gear(0, 0, 120, ang, metal(ctx, -120, -120, 240, 240, STEEL, STEEL_D));
      gear(180, -90, 62, -ang * 1.94, BRASS);
    } else if (i === 4) {
      const un = spring({frame: lt - 12, fps, config: {damping: 11, stiffness: 60, mass: 0.9}});
      const w = 420 * un;
      ctx.fillStyle = INK; ctx.fillRect(-w / 2, -90, w, 180);
      ctx.fillStyle = CREAM;
      for (let k = 0; k < 10; k++) {const fx = -w / 2 + 20 + k * 42; if (fx < w / 2 - 10) {ctx.fillRect(fx, -80, 16, 16); ctx.fillRect(fx, 64, 16, 16);}}
      for (let k = 0; k < 3; k++) {
        const kp = spring({frame: lt - 30 - k * 8, fps, config: {damping: 9, stiffness: 120, mass: 0.7}});
        const fx = -w / 2 + 30 + k * 130;
        if (fx < w / 2 - 100) {
          ctx.fillStyle = k === 0 ? TEAL : k === 1 ? ORANGE : BRASS_L;
          ctx.globalAlpha = kp; ctx.fillRect(fx, -50, 100, 100); ctx.globalAlpha = 1;
        }
      }
    } else {
      ctx.fillStyle = metal(ctx, -220, -60, 440, 120, BRASS, '#8A5A22');
      ctx.fillRect(-220, -60, 440, 120);
      ctx.fillStyle = '#0E2A22'; ctx.fillRect(-150, -34, 300, 68);
      const bx = Math.exp(-lt * 0.055) * Math.cos(lt * 0.32) * 110;
      const locked = lt > 45 && Math.abs(bx) < 6;
      ctx.fillStyle = locked ? TEAL : ORANGE;
      ctx.beginPath(); ctx.ellipse(bx, 0, 34, 24, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = CREAM; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-40, -34); ctx.lineTo(-40, 34); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(40, -34); ctx.lineTo(40, 34); ctx.stroke();
      if (locked) {
        const gg = ctx.createRadialGradient(0, 0, 0, 0, 0, 120);
        gg.addColorStop(0, 'rgba(47,191,159,0.4)'); gg.addColorStop(1, 'rgba(47,191,159,0)');
        ctx.fillStyle = gg; ctx.fillRect(-150, -60, 300, 120);
      }
    }
    ctx.strokeStyle = 'rgba(255,217,160,0.5)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-180, -120); ctx.lineTo(180, -120); ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = STEEL_D; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y - 260); ctx.lineTo(x, y - 200 - lift * 40); ctx.stroke();
    ctx.fillStyle = STEEL; ctx.beginPath(); ctx.arc(x, y - 260, 12, 0, Math.PI * 2); ctx.fill();
  };

  useLayoutEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx) return;
    const bg = ctx.createLinearGradient(0, 0, width, height);
    bg.addColorStop(0, WOOD1); bg.addColorStop(1, WOOD0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = bg; ctx.fillRect(0, 0, width, height);
    ctx.save(); ctx.translate(-camX, 0);
    const x0 = Math.floor((camX - 100) / 90) * 90, x1 = camX + width + 100;
    for (let x = x0; x < x1; x += 90) {
      for (let y = 120; y < height - 120; y += 90) {
        ctx.fillStyle = HOLE; ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,217,160,0.08)'; ctx.beginPath(); ctx.arc(x - 2, y - 2, 4, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.strokeStyle = 'rgba(26,17,11,0.35)'; ctx.lineWidth = 2;
    for (let k = 0; k < 40; k++) {
      const gx = random(`wg${k}`) * 6 * 1080;
      if (gx > camX - 100 && gx < x1) {ctx.beginPath(); ctx.moveTo(gx, 0); ctx.bezierCurveTo(gx + 20, height * 0.3, gx - 20, height * 0.7, gx + 10, height); ctx.stroke();}
    }
    for (let i = 0; i < 6; i++) {
      const sx = i * 1080 + 540;
      if (sx > camX - 600 && sx < camX + width + 600) {
        const lt = Math.max(0, frame - (45 + i * 100));
        tool(ctx, i, sx, 640, lt);
      }
    }
    ctx.restore();
    const key = ctx.createRadialGradient(width * 0.2, height * 0.12, 0, width * 0.2, height * 0.12, height * 0.9);
    key.addColorStop(0, 'rgba(255,217,160,0.22)'); key.addColorStop(1, 'rgba(255,217,160,0)');
    ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = key; ctx.fillRect(0, 0, width, height);
    for (let k = 0; k < 50; k++) {
      const dx = (random(`dx${k}`) * width + frame * (0.2 + random(`ds${k}`) * 0.4)) % width;
      const dy = (random(`dy${k}`) * height + Math.sin(frame * 0.01 + k) * 20) % height;
      ctx.fillStyle = `rgba(255,217,160,${0.06 + random(`da${k}`) * 0.1})`;
      ctx.fillRect(dx, dy, 2, 2);
    }
    ctx.globalCompositeOperation = 'source-over';
    const vg = ctx.createRadialGradient(width / 2, height * 0.5, height * 0.34, width / 2, height * 0.5, height * 0.75);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(12,7,3,0.6)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, width, height);
    const pat = ctx.createPattern(grain, 'repeat');
    if (pat) {ctx.save(); ctx.globalAlpha = 0.1; ctx.translate((frame * 9) % 140, (frame * 6) % 140); ctx.fillStyle = pat; ctx.fillRect(-140, -140, width + 280, height + 280); ctx.restore();}
  }, [frame, fps, width, height, grain, camX]);

  const stamp = spring({frame: frame - 665, fps, config: {damping: 7, stiffness: 160, mass: 0.7}});
  const cta = spring({frame: frame - 720, fps, config: {damping: 11, stiffness: 120, mass: 0.8}});
  const globalOut = interpolate(frame, [744, 750], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const hookIn = spring({frame: frame - 6, fps, config: {damping: 8, stiffness: 100, mass: 0.8}});
  return (
    <AbsoluteFill style={{fontFamily, direction: 'rtl', opacity: globalOut, backgroundColor: WOOD0}}>
      <canvas ref={ref} width={width} height={height} style={{position: 'absolute', inset: 0}} />
      {frame < 45 && (
        <div style={{position: 'absolute', top: '30%', left: 0, right: 0, textAlign: 'center', color: CREAM, fontSize: 92, fontWeight: 800, transform: `scale(${0.7 + hookIn * 0.3})`, opacity: Math.min(1, hookIn)}}>
          استوديو في جيبك
        </div>
      )}
      {frame < 45 && (
        <div style={{position: 'absolute', top: '42%', left: 0, right: 0, textAlign: 'center', color: ORANGE, fontSize: 50, fontWeight: 700, opacity: interpolate(frame, [14, 26], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          ست أدوات تصنع الفيديو
        </div>
      )}
      {TOOLS.map((_, i) => <Label key={i} i={i} from={45 + i * 100 + 10} to={45 + i * 100 + 92} />)}
      {frame >= 545 && frame < 650 && (
        <div style={{position: 'absolute', top: '20%', left: 0, right: 0, textAlign: 'center', color: TEAL, fontSize: 56, fontWeight: 800, opacity: interpolate(frame, [600, 615, 640, 650], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          -14 LUFS ✓
        </div>
      )}
      {frame >= 660 && (
        <div style={{position: 'absolute', top: '30%', left: 0, right: 0, textAlign: 'center', color: CREAM, fontSize: 120, fontWeight: 800, transform: `scale(${0.6 + stamp * 0.4}) rotate(${(1 - stamp) * -3}deg)`, textShadow: '0 6px 0 rgba(28,19,12,0.6)'}}>
          {BRAND.name}
        </div>
      )}
      {frame >= 690 && (
        <div style={{position: 'absolute', top: '46%', left: 0, right: 0, textAlign: 'center', color: ORANGE, fontSize: 52, fontWeight: 700, opacity: interpolate(frame, [690, 705], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          من جوال إلى استوديو
        </div>
      )}
      {frame >= 716 && (
        <div style={{position: 'absolute', top: '56%', left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div style={{border: `3px solid ${TEAL}`, color: CREAM, borderRadius: 14, padding: '16px 58px', fontSize: 46, fontWeight: 700, transform: `scale(${cta})`, boxShadow: '0 0 50px rgba(47,191,159,0.3)'}}>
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
