import React, {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, continueRender, delayRender, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';
import {BRAND} from './brand';
import {Pt, orbit, rectOutline, sampleText, scatter, triOutline} from './particles';

const {fontFamily} = loadFont('normal', {weights: ['700', '900'], subsets: ['arabic', 'latin']});
const CYAN = '#22D3EE', VIOLET = '#A78BFA', WHITE = '#F8FAFC', AMBER = '#FBBF24';
const N = 900;
const PULSES: [number, number][] = [[215, 26], [270, 26], [325, 34], [388, 22], [448, 22], [508, 26], [662, 30]];
const SFX: [number, string, number, number][] = [
  [3, 'chime', 0.6, 30], [30, 'hit', 0.9, 20], [45, 'whoosh', 0.5, 24], [175, 'whoosh', 0.55, 24],
  [215, 'hit', 0.45, 18], [270, 'hit', 0.45, 18], [325, 'hit', 0.6, 20], [388, 'hit', 0.6, 20],
  [448, 'hit', 0.6, 20], [497, 'riser', 0.5, 50], [508, 'hit', 0.7, 20], [545, 'whoosh', 0.6, 24],
  [662, 'chime', 0.7, 30], [662, 'hit', 0.8, 20],
];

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
    img.data[i * 4] = v; img.data[i * 4 + 1] = v; img.data[i * 4 + 2] = v;
    img.data[i * 4 + 3] = Math.floor(random(`ga${i}`) * 46);
  }
  g.putImageData(img, 0, 0);
  return c;
};

const Line: React.FC<{text: string; from: number; to: number; size?: number; color?: string; y?: number}> = ({text, from, to, size = 72, color = WHITE, y = 78}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const words = text.split(' ');
  const out = interpolate(frame, [to - 10, to], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const end = Math.min(to, durationInFrames);
  if (frame < from - 20 || frame > end) return null;
  return (
    <div style={{position: 'absolute', top: `${y}%`, left: 60, right: 60, textAlign: 'center', color, fontSize: size, fontWeight: 900, opacity: out, transform: `translateY(${(1 - out) * -30}px)`}}>
      {words.map((w, i) => {
        const s = spring({frame: frame - from - i * 6, fps, config: {damping: 11, stiffness: 150, mass: 0.7}});
        return <span key={i} style={{display: 'inline-block', margin: '0 10px', opacity: Math.min(1, s), transform: `translateY(${(1 - s) * 60}px)`}}>{w}</span>;
      })}
    </div>
  );
};

type Targets = {idea: Pt[]; nas: Pt[]; frames: Pt[]; play: Pt[]; screen: Pt[]; expanded: Pt[]; brand: Pt[]};

export const Film: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  const [handle] = useState(() => delayRender('film'));
  const [T, setT] = useState<Targets | null>(null);
  const sprites = useMemo(() => [sprite(CYAN), sprite(VIOLET), sprite(WHITE), sprite(AMBER)], []);
  const grain = useMemo(() => makeGrain(), []);
  const cx = width / 2, cyE = height * 0.42, cyS = height * 0.46;

  useEffect(() => {
    document.fonts.ready.then(() => {
      const screen = rectOutline(cx, cyS, 640, 1120, N, 'scr');
      setT({
        idea: sampleText('فكرة', fontFamily, 700, cx, height * 0.4, N, 'idea'),
        nas: sampleText('نص', fontFamily, 500, cx, cyE, N, 'nas'),
        frames: [...rectOutline(cx - 300, cyE, 240, 160, 300, 'f0'), ...rectOutline(cx, cyE, 240, 160, 300, 'f1'), ...rectOutline(cx + 300, cyE, 240, 160, 300, 'f2')],
        play: [...rectOutline(cx, cyE, 560, 340, 600, 'pr'), ...triOutline(cx, cyE, 200, 300, 'pt')],
        screen,
        expanded: screen.map((p) => ({x: cx + (p.x - cx) * 2.4, y: cyS + (p.y - cyS) * 2.4})),
        brand: sampleText(BRAND.name, fontFamily, 860, cx, height * 0.4, N, 'brand'),
      });
    });
  }, [cx, cyS, height]);

  useEffect(() => {
    if (T) continueRender(handle);
  }, [T, handle]);

  const pos = (i: number, f: number): Pt => {
    if (!T) return {x: cx, y: cyE};
    const sc = scatter(i, width, height);
    const dly = random(`d${i}`) * 16;
    const tb = {
      x: Math.sin(f * 0.02 + random(`t1${i}`) * 6.28) * 55 + Math.sin(f * 0.043 + random(`t2${i}`) * 6.28) * 22,
      y: Math.cos(f * 0.017 + random(`t3${i}`) * 6.28) * 45 + Math.cos(f * 0.036 + random(`t4${i}`) * 6.28) * 18,
    };
    const orb = orbit(i, f, cx, cyE);
    let a: Pt, b: Pt, t0 = 0, cfg = {damping: 12, stiffness: 70, mass: 0.9}, amp = 0.05;
    if (f < 14) {a = sc; b = T.idea[i]; amp = 0.3;}
    else if (f < 30) {a = b = T.idea[i]; amp = 0.06;}
    else if (f < 48) {a = T.idea[i]; b = sc; t0 = 30; cfg = {damping: 7, stiffness: 95, mass: 0.8}; amp = 0.5;}
    else if (f < 175) {a = b = sc; amp = 1;}
    else if (f < 215) {a = sc; b = orb; t0 = 175; cfg = {damping: 13, stiffness: 55, mass: 1}; amp = 0.6;}
    else if (f < 325) {a = b = orb;}
    else if (f < 360) {a = orbit(i, 325, cx, cyE); b = T.nas[i]; t0 = 325; cfg = {damping: 11, stiffness: 80, mass: 0.8}; amp = 0.25;}
    else if (f < 388) {a = b = T.nas[i];}
    else if (f < 420) {a = T.nas[i]; b = T.frames[i]; t0 = 388; cfg = {damping: 11, stiffness: 80, mass: 0.8}; amp = 0.2;}
    else if (f < 448) {a = b = T.frames[i];}
    else if (f < 480) {a = T.frames[i]; b = T.play[i]; t0 = 448; cfg = {damping: 11, stiffness: 80, mass: 0.8}; amp = 0.2;}
    else if (f < 508) {a = b = T.play[i];}
    else if (f < 545) {a = T.play[i]; b = T.screen[i]; t0 = 508; cfg = {damping: 12, stiffness: 65, mass: 0.9}; amp = 0.15;}
    else if (f < 585) {a = T.screen[i]; b = T.expanded[i]; t0 = 545; cfg = {damping: 12, stiffness: 60, mass: 0.9}; amp = 0.05;}
    else if (f < 662) {a = b = T.expanded[i]; amp = 0.04;}
    else if (f < 700) {a = T.expanded[i]; b = T.brand[i]; t0 = 662; cfg = {damping: 10, stiffness: 75, mass: 0.85}; amp = 0.15;}
    else {a = b = T.brand[i];}
    const s = spring({frame: f - t0 - dly, fps, config: cfg});
    const cl = Math.min(1, s);
    let x = a.x + (b.x - a.x) * s + tb.x * amp * (1 - cl);
    let y = a.y + (b.y - a.y) * s + tb.y * amp * (1 - cl);
    const dx = x - cx, dy = y - cyE;
    const d = Math.sqrt(dx * dx + dy * dy) + 0.001;
    const dE = Math.sqrt(dx * dx + (dy / 0.42) * (dy / 0.42));
    for (const [st, am] of PULSES) {
      const age = f - st;
      if (age > 0 && age < 40) {
        const g = Math.exp(-((dE - age * 22) ** 2) / 3600) * (1 - age / 40) * am;
        x += (dx / d) * g; y += (dy / d) * g;
      }
    }
    return {x, y};
  };

  useLayoutEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx || !T) return;
    const bg = ctx.createRadialGradient(cx, cyE, 0, cx, cyE, height * 0.75);
    bg.addColorStop(0, '#0B1026'); bg.addColorStop(0.6, '#070A18'); bg.addColorStop(1, '#04050C');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = bg; ctx.fillRect(0, 0, width, height);
    const warm = interpolate(frame, [0, 20, 120, 180], [0.5, 0.5, 0.12, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    if (warm > 0) {
      const wg = ctx.createRadialGradient(cx, height * 0.4, 0, cx, height * 0.4, 700);
      wg.addColorStop(0, `rgba(251,191,36,${0.3 * warm})`); wg.addColorStop(1, 'rgba(251,191,36,0)');
      ctx.fillStyle = wg; ctx.fillRect(0, 0, width, height);
    }
    const starA = interpolate(frame, [40, 90], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    for (let i = 0; i < 140; i++) {
      ctx.fillStyle = `rgba(248,250,252,${(0.05 + random(`sta${i}`) * 0.12) * starA})`;
      ctx.fillRect(random(`stx${i}`) * width, random(`sty${i}`) * height, 2, 2);
    }
    ctx.globalCompositeOperation = 'lighter';
    for (let layer = 2; layer >= 0; layer--) {
      for (let i = layer; i < N; i += 3) {
        const p = pos(i, frame);
        const hue = random(`h${i}`);
        const sz = (1.6 + random(`s${i}`) * 2.6) * (layer === 0 ? 3.2 : layer === 1 ? 2.4 : 1.7);
        let alpha = (layer === 0 ? 0.9 : layer === 1 ? 0.6 : 0.35) * interpolate(frame, [0, 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        if (frame >= 585 && frame < 662) alpha *= 0.35;
        ctx.globalAlpha = alpha;
        const sp = frame < 48 ? (hue < 0.55 ? sprites[3] : sprites[2]) : sprites[hue > 0.75 ? 1 : hue > 0.12 ? 0 : 2];
        ctx.drawImage(sp, p.x - sz, p.y - sz, sz * 2, sz * 2);
      }
    }
    ctx.globalAlpha = 1;
    if (frame >= 175 && frame < 335) {
      const cIn = spring({frame: frame - 180, fps, config: {damping: 10, stiffness: 90, mass: 0.9}});
      const cOut = interpolate(frame, [325, 335], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      const coreR = Math.max(1, 95 * cIn * cOut * (1 + Math.sin(frame * 0.09) * 0.035));
      const glow = ctx.createRadialGradient(cx, cyE, 0, cx, cyE, coreR * 3.2 + 1);
      glow.addColorStop(0, 'rgba(34,211,238,0.55)'); glow.addColorStop(0.4, 'rgba(167,139,250,0.18)'); glow.addColorStop(1, 'rgba(167,139,250,0)');
      ctx.fillStyle = glow; ctx.fillRect(cx - coreR * 3.2 - 1, cyE - coreR * 3.2 - 1, coreR * 6.4 + 2, coreR * 6.4 + 2);
      ctx.globalCompositeOperation = 'source-over';
      const body = ctx.createRadialGradient(cx - coreR * 0.35, cyE - coreR * 0.4, coreR * 0.1 + 1, cx, cyE, coreR + 1);
      body.addColorStop(0, '#EAFBFF'); body.addColorStop(0.35, '#67E8F9'); body.addColorStop(1, '#0E7490');
      ctx.fillStyle = body; ctx.beginPath(); ctx.arc(cx, cyE, coreR, 0, Math.PI * 2); ctx.fill();
      for (let r = 0; r < 3; r++) {
        const rr = (150 + r * 78) * cOut;
        const trim = interpolate(frame, [192 + r * 9, 235 + r * 9], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const rot = frame * (0.012 + r * 0.006) * (r % 2 ? -1 : 1);
        ctx.strokeStyle = 'rgba(148,163,184,0.16)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(cx, cyE, rr, rr * 0.42, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = r === 1 ? VIOLET : CYAN; ctx.lineWidth = 7 - r * 1.5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.ellipse(cx, cyE, rr, rr * 0.42, 0, rot, rot + trim * Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = 'rgba(248,250,252,0.95)'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(cx, cyE, rr, rr * 0.42, 0, Math.PI * 1.12, Math.PI * 1.34); ctx.stroke();
      }
      ctx.globalCompositeOperation = 'lighter';
      for (const st of [215, 270, 325]) {
        const age = frame - st;
        if (age > 0 && age < 40) {
          const wr = age * 22, fade = 1 - age / 40;
          ctx.strokeStyle = `rgba(34,211,238,${0.16 * fade})`; ctx.lineWidth = 18;
          ctx.beginPath(); ctx.ellipse(cx, cyE, wr, wr * 0.42, 0, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = `rgba(34,211,238,${0.7 * fade})`; ctx.lineWidth = 5;
          ctx.beginPath(); ctx.ellipse(cx, cyE, wr, wr * 0.42, 0, 0, Math.PI * 2); ctx.stroke();
        }
      }
    }
    if (frame >= 575 && frame < 655) {
      const dIn = interpolate(frame, [575, 590], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      const dOut = interpolate(frame, [645, 655], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      const a = dIn * dOut;
      const rr = 130 * a;
      ctx.strokeStyle = `rgba(34,211,238,${0.8 * a})`; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.ellipse(cx, cyS, rr, rr * 0.5, 0, frame * 0.03, frame * 0.03 + Math.PI * 1.6); ctx.stroke();
      const mg = ctx.createRadialGradient(cx, cyS, 0, cx, cyS, 90 * a + 1);
      mg.addColorStop(0, `rgba(234,251,255,${0.9 * a})`); mg.addColorStop(1, 'rgba(34,211,238,0)');
      ctx.fillStyle = mg; ctx.fillRect(cx - 90, cyS - 90, 180, 180);
    }
    const flash = Math.max(
      interpolate(frame, [2, 5, 10], [0, 0.85, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
      interpolate(frame, [650, 654, 662], [0, 0.9, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
    );
    if (flash > 0) {ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = `rgba(248,250,252,${flash})`; ctx.fillRect(0, 0, width, height);}
    if (frame >= 662) {
      const ba = interpolate(frame, [662, 690], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      const bgr = ctx.createRadialGradient(cx, height * 0.4, 0, cx, height * 0.4, 600);
      bgr.addColorStop(0, `rgba(34,211,238,${0.16 * ba})`); bgr.addColorStop(1, 'rgba(34,211,238,0)');
      ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = bgr; ctx.fillRect(0, 0, width, height);
    }
    ctx.globalCompositeOperation = 'source-over';
    const vg = ctx.createRadialGradient(cx, height * 0.5, height * 0.35, cx, height * 0.5, height * 0.72);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.55)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, width, height);
    const pat = ctx.createPattern(grain, 'repeat');
    if (pat) {
      ctx.save(); ctx.globalAlpha = 0.12; ctx.translate((frame * 13) % 160, (frame * 7) % 160);
      ctx.fillStyle = pat; ctx.fillRect(-160, -160, width + 320, height + 320); ctx.restore();
    }
  }, [frame, T, sprites, grain, width, height, cx, cyE, cyS]);

  const globalOut = interpolate(frame, [744, 750], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const ctaS = spring({frame: frame - 715, fps, config: {damping: 10, stiffness: 120, mass: 0.8}});
  return (
    <AbsoluteFill style={{fontFamily, direction: 'rtl', opacity: globalOut, backgroundColor: '#04050C'}}>
      <canvas ref={ref} width={width} height={height} style={{position: 'absolute', inset: 0}} />
      <Line text="تتشظّى إلى ألف احتمال" from={55} to={172} />
      <Line text="المحرك يرتّب الفوضى" from={240} to={322} />
      <Line text="ذكاءٌ يرى الصورة كاملة" from={265} to={318} size={44} color={CYAN} y={85} />
      <Line text="من نص…" from={335} to={386} />
      <Line text="إلى مشاهد…" from={395} to={446} />
      <Line text="إلى فيديو" from={455} to={506} />
      <Line text="فيديو كامل. من فكرة واحدة." from={565} to={648} size={64} />
      <Line text="من فكرة إلى فيديو" from={695} to={750} size={52} color={CYAN} y={52} />
      {frame >= 585 && frame < 645 && (
        <div style={{position: 'absolute', top: '40%', left: 0, right: 0, textAlign: 'center', color: WHITE, fontSize: 60, fontWeight: 900, opacity: interpolate(frame, [585, 600, 635, 645], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          فكرة ← فيديو
        </div>
      )}
      {frame >= 712 && (
        <div style={{position: 'absolute', top: '60%', left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div style={{border: `3px solid ${CYAN}`, color: WHITE, borderRadius: 60, padding: '18px 64px', fontSize: 48, fontWeight: 700, transform: `scale(${ctaS})`, boxShadow: '0 0 60px rgba(34,211,238,0.35)'}}>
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
