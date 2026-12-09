import React, {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';
import {makeParticles} from './particles';

const {fontFamily} = loadFont('normal', {weights: ['700', '900'], subsets: ['arabic', 'latin']});
const CYAN = '#22D3EE', VIOLET = '#A78BFA', WHITE = '#F8FAFC';
const N = 900;

const sprite = (color: string) => {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, color);
  grad.addColorStop(0.35, color + 'AA');
  grad.addColorStop(1, color + '00');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return c;
};

const makeGrain = () => {
  const c = document.createElement('canvas');
  c.width = 160; c.height = 160;
  const g = c.getContext('2d')!;
  const img = g.createImageData(160, 160);
  for (let i = 0; i < 160 * 160; i++) {
    const v = random(`gv${i}`) > 0.5 ? 255 : 0;
    img.data[i * 4] = v;
    img.data[i * 4 + 1] = v;
    img.data[i * 4 + 2] = v;
    img.data[i * 4 + 3] = Math.floor(random(`ga${i}`) * 46);
  }
  g.putImageData(img, 0, 0);
  return c;
};

const Word: React.FC<{text: string; delay: number}> = ({text, delay}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - delay, fps, config: {damping: 11, stiffness: 150, mass: 0.7}});
  return (
    <span style={{display: 'inline-block', margin: '0 12px', opacity: Math.min(1, s), transform: `translateY(${(1 - s) * 70}px)`}}>
      {text}
    </span>
  );
};

export const EngineScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height, durationInFrames} = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  const [fontHandle] = useState(() => delayRender('cairo'));
  useEffect(() => {
    document.fonts.ready.then(() => continueRender(fontHandle));
  }, [fontHandle]);
  const parts = useMemo(() => makeParticles(N, width, height), [width, height]);
  const sprites = useMemo(() => [sprite(CYAN), sprite(VIOLET), sprite(WHITE)], []);
  const grain = useMemo(() => makeGrain(), []);

  useLayoutEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx) return;
    const cx = width / 2, cy = height * 0.42;
    const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, height * 0.75);
    bg.addColorStop(0, '#0B1026');
    bg.addColorStop(0.6, '#070A18');
    bg.addColorStop(1, '#04050C');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);
    for (let i = 0; i < 140; i++) {
      ctx.fillStyle = `rgba(248,250,252,${0.05 + random(`sta${i}`) * 0.12})`;
      ctx.fillRect(random(`stx${i}`) * width, random(`sty${i}`) * height, 2, 2);
    }
    const coreIn = spring({frame: frame - 8, fps, config: {damping: 10, stiffness: 90, mass: 0.9}});
    const coreR = 95 * coreIn * (1 + Math.sin(frame * 0.09) * 0.035);
    ctx.globalCompositeOperation = 'lighter';
    for (let layer = 2; layer >= 0; layer--) {
      for (let i = layer; i < N; i += 3) {
        const p = parts[i];
        const s = spring({frame: frame - 15 - p.delay, fps, config: {damping: 13, stiffness: 55, mass: 1}});
        const sc = Math.min(1, s);
        const ang = p.angle0 + frame * p.speed * (layer === 1 ? -1 : 1);
        const ox = cx + Math.cos(ang) * p.radius;
        const oy = cy + Math.sin(ang) * p.radius * 0.42;
        let x = p.scatterX + (ox - p.scatterX) * s + Math.sin(frame * p.wobSpeed + p.wob) * 20 * (1 - sc);
        let y = p.scatterY + (oy - p.scatterY) * s + Math.cos(frame * p.wobSpeed * 0.8 + p.wob) * 16 * (1 - sc);
        const dx = x - cx, dy = y - cy;
        const d = Math.sqrt(dx * dx + dy * dy) + 0.001;
        const dE = Math.sqrt(dx * dx + (dy / 0.42) * (dy / 0.42));
        for (let k = 0; k < 3; k++) {
          const age = frame - (35 + k * 55);
          if (age > 0 && age < 45) {
            const g = Math.exp(-((dE - age * 24) ** 2) / 3200) * (1 - age / 45) * 30;
            x += (dx / d) * g;
            y += (dy / d) * g;
          }
        }
        const sz = p.size * (layer === 0 ? 3.2 : layer === 1 ? 2.4 : 1.7);
        ctx.globalAlpha = (layer === 0 ? 0.9 : layer === 1 ? 0.6 : 0.35) * Math.min(1, 0.25 + sc);
        ctx.drawImage(sprites[p.hue > 0.75 ? 1 : p.hue > 0.12 ? 0 : 2], x - sz, y - sz, sz * 2, sz * 2);
      }
    }
    ctx.globalAlpha = 1;
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR * 3.2 + 1);
    glow.addColorStop(0, 'rgba(34,211,238,0.55)');
    glow.addColorStop(0.4, 'rgba(167,139,250,0.18)');
    glow.addColorStop(1, 'rgba(167,139,250,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(cx - coreR * 3.2 - 1, cy - coreR * 3.2 - 1, coreR * 6.4 + 2, coreR * 6.4 + 2);
    ctx.globalCompositeOperation = 'source-over';
    const body = ctx.createRadialGradient(cx - coreR * 0.35, cy - coreR * 0.4, coreR * 0.1 + 1, cx, cy, coreR + 1);
    body.addColorStop(0, '#EAFBFF');
    body.addColorStop(0.35, '#67E8F9');
    body.addColorStop(1, '#0E7490');
    ctx.fillStyle = body;
    ctx.beginPath(); ctx.arc(cx, cy, Math.max(1, coreR), 0, Math.PI * 2); ctx.fill();
    for (let r = 0; r < 3; r++) {
      const rr = 150 + r * 78;
      const trim = interpolate(frame, [12 + r * 9, 55 + r * 9], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      const rot = frame * (0.012 + r * 0.006) * (r % 2 ? -1 : 1);
      ctx.strokeStyle = 'rgba(148,163,184,0.16)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(cx, cy, rr, rr * 0.42, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = r === 1 ? VIOLET : CYAN;
      ctx.lineWidth = 7 - r * 1.5;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.ellipse(cx, cy, rr, rr * 0.42, 0, rot, rot + trim * Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(248,250,252,0.95)';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(cx, cy, rr, rr * 0.42, 0, Math.PI * 1.12, Math.PI * 1.34); ctx.stroke();
    }
    ctx.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 3; k++) {
      const age = frame - (35 + k * 55);
      if (age > 0 && age < 45) {
        const wr = age * 24;
        const fade = 1 - age / 45;
        ctx.strokeStyle = `rgba(34,211,238,${0.16 * fade})`;
        ctx.lineWidth = 18;
        ctx.beginPath(); ctx.ellipse(cx, cy, wr, wr * 0.42, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = `rgba(34,211,238,${0.7 * fade})`;
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.ellipse(cx, cy, wr, wr * 0.42, 0, 0, Math.PI * 2); ctx.stroke();
      }
    }
    ctx.globalCompositeOperation = 'source-over';
    const vg = ctx.createRadialGradient(cx, height * 0.5, height * 0.35, cx, height * 0.5, height * 0.72);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,0.55)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, width, height);
    const pat = ctx.createPattern(grain, 'repeat');
    if (pat) {
      ctx.save();
      ctx.globalAlpha = 0.12;
      ctx.translate((frame * 13) % 160, (frame * 7) % 160);
      ctx.fillStyle = pat;
      ctx.fillRect(-160, -160, width + 320, height + 320);
      ctx.restore();
    }
  }, [frame, parts, sprites, grain, width, height]);

  const outro = interpolate(frame, [durationInFrames - 10, durationInFrames - 1], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{fontFamily, direction: 'rtl', opacity: outro}}>
      <canvas ref={ref} width={width} height={height} style={{position: 'absolute', inset: 0}} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 300}}>
        <div style={{color: WHITE, fontSize: 78, fontWeight: 900, textAlign: 'center'}}>
          <Word text="المحرك" delay={70} />
          <Word text="يرتّب" delay={77} />
          <Word text="الفوضى" delay={84} />
        </div>
        <div style={{marginTop: 26, color: CYAN, fontSize: 44, fontWeight: 700, opacity: interpolate(frame, [95, 110], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          ذكاءٌ يرى الصورة كاملة
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
