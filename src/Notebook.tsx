import React, {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, continueRender, delayRender, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/NotoSansArabic';
import {BRAND} from './brand';

const {fontFamily} = loadFont('normal', {weights: ['400', '700', '800'], subsets: ['arabic', 'latin']});
const PAPER = '#F8F6F1', INK = '#1A1A1A', INK_L = '#5A5A5A', RED = '#D72638', BLUE = '#3B5998', GRAY = '#8B8B8B';
const TOOLS = [
  {name: 'Termux', desc: 'سطر أوامر من جوالك'},
  {name: 'Git', desc: 'فروع تلتقط التغييرات'},
  {name: 'GitHub', desc: 'حفظ سحابي آمن'},
  {name: 'Actions', desc: 'بناء تلقائي'},
  {name: 'Remotion', desc: 'كود يصبح إطارات'},
  {name: 'ffmpeg', desc: 'تسوية الصوت'},
];
const SFX: [number, string, number, number][] = [
  [30, 'pen', 0.5, 40], [100, 'erase', 0.4, 30], [140, 'pen', 0.6, 50], [210, 'page', 0.7, 20],
  [240, 'pen', 0.5, 45], [310, 'pen', 0.5, 40], [380, 'erase', 0.4, 30], [410, 'pen', 0.6, 45],
  [480, 'page', 0.7, 20], [510, 'pen', 0.5, 40], [580, 'pen', 0.5, 45], [650, 'stamp', 0.8, 20],
];

const Label: React.FC<{i: number; from: number; to: number}> = ({i, from, to}) => {
  const frame = useCurrentFrame();
  if (frame < from - 10 || frame > to) return null;
  const out = interpolate(frame, [to - 8, to], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const t = TOOLS[i];
  return (
    <div style={{position: 'absolute', bottom: 120, left: 60, right: 60, opacity: out}}>
      <div style={{color: INK, fontSize: 72, fontWeight: 800, fontFamily: 'monospace'}}>{`0${i + 1}. ${t.name}`}</div>
      <div style={{marginTop: 12, color: RED, fontSize: 42, fontWeight: 700, textDecoration: 'underline'}}>
        {t.desc}
      </div>
    </div>
  );
};

export const Notebook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  const [handle] = useState(() => delayRender('nb'));
  useEffect(() => { document.fonts.ready.then(() => continueRender(handle)); }, [handle]);
  const grain = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 140; c.height = 140;
    const g = c.getContext('2d')!; const img = g.createImageData(140, 140);
    for (let i = 0; i < 140 * 140; i++) {
      const v = random(`nv${i}`) > 0.5 ? 255 : 0;
      img.data[i * 4] = v; img.data[i * 4 + 1] = v; img.data[i * 4 + 2] = v;
      img.data[i * 4 + 3] = Math.floor(random(`na${i}`) * 20);
    }
    g.putImageData(img, 0, 0); return c;
  }, []);

  const tool = (ctx: CanvasRenderingContext2D, i: number, x: number, y: number, lt: number) => {
    const shake = Math.sin(lt * 0.3) * 2;
    ctx.save(); ctx.translate(x + shake, y);
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.lineCap = 'round';
    if (i === 0) {
      const tp = interpolate(lt, [0, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      ctx.beginPath(); ctx.moveTo(-120, -80); ctx.lineTo(-120, -80 + tp * 160); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-120, 80); ctx.lineTo(-120 + tp * 240, 80); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(120, 80); ctx.lineTo(120, 80 - tp * 160); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(120, -80); ctx.lineTo(120 - tp * 240, -80); ctx.stroke();
      if (tp >= 1) {
        ctx.font = '700 32px monospace'; ctx.fillStyle = INK;
        const lines = ['$ termux-setup', '  -storage', '$ git push'];
        lines.forEach((ln, k) => {
          const kp = interpolate(lt, [45 + k * 15, 60 + k * 15], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          ctx.fillText(ln.slice(0, Math.floor(ln.length * kp)), -100, -30 + k * 40);
        });
      }
      if (lt > 70 && lt < 85) {
        ctx.strokeStyle = RED; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(-100, 50); ctx.lineTo(80, 50); ctx.stroke();
        ctx.font = '700 28px monospace'; ctx.fillStyle = RED;
        ctx.fillText('← error', 90, 58);
      }
    } else if (i === 1) {
      const tp = interpolate(lt, [0, 50], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      ctx.beginPath(); ctx.moveTo(0, -100); ctx.lineTo(0, -100 + tp * 200); ctx.stroke();
      if (tp > 0.3) {
        ctx.beginPath(); ctx.moveTo(0, -40); ctx.bezierCurveTo(40, -40, 60, -20, 60, 20); ctx.stroke();
      }
      if (tp > 0.6) {
        ctx.beginPath(); ctx.moveTo(0, 20); ctx.bezierCurveTo(-40, 20, -60, 40, -60, 80); ctx.stroke();
      }
      ctx.font = '700 28px monospace'; ctx.fillStyle = BLUE;
      ctx.fillText('main', 10, -90); ctx.fillText('feature', 70, 30); ctx.fillText('fix', -70, 90);
    } else if (i === 2) {
      const tp = interpolate(lt, [0, 45], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      ctx.beginPath(); ctx.ellipse(0, 0, 100 * tp, 60 * tp, 0, 0, Math.PI * 2); ctx.stroke();
      if (tp >= 1) {
        ctx.font = '700 36px monospace'; ctx.fillStyle = INK;
        ctx.fillText('GitHub', -50, 12);
      }
      if (lt > 50) {
        ctx.strokeStyle = GRAY; ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.moveTo(-100, 0); ctx.lineTo(-180, 0); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(100, 0); ctx.lineTo(180, 0); ctx.stroke();
        ctx.setLineDash([]);
      }
    } else if (i === 3) {
      const tp = interpolate(lt, [0, 50], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      const r = 80 * tp;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2 * tp); ctx.stroke();
      if (tp >= 1) {
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2;
          ctx.beginPath(); ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          ctx.lineTo(Math.cos(a) * (r + 20), Math.sin(a) * (r + 20)); ctx.stroke();
        }
        ctx.font = '700 32px monospace'; ctx.fillStyle = INK;
        ctx.fillText('⚙', -12, 12);
      }
    } else if (i === 4) {
      const tp = interpolate(lt, [0, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      ctx.beginPath(); ctx.moveTo(-120, -60); ctx.lineTo(-120 + tp * 240, -60); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-120, 60); ctx.lineTo(-120 + tp * 240, 60); ctx.stroke();
      if (tp >= 1) {
        for (let k = 0; k < 4; k++) {
          const xp = interpolate(lt, [45 + k * 10, 60 + k * 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          if (xp > 0) {
            ctx.fillStyle = k % 2 ? RED : INK;
            ctx.fillRect(-90 + k * 60, -40, 40 * xp, 80 * xp);
          }
        }
      }
    } else {
      const tp = interpolate(lt, [0, 45], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      ctx.beginPath(); ctx.rect(-100 * tp, -30, 200 * tp, 60); ctx.stroke();
      if (tp >= 1) {
        ctx.font = '700 28px monospace'; ctx.fillStyle = INK;
        ctx.fillText('ffmpeg', -50, 10);
        const barTp = interpolate(lt, [50, 80], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        ctx.fillStyle = RED; ctx.fillRect(-80, 40, 160 * barTp, 8);
        if (barTp >= 1) {
          ctx.fillStyle = RED; ctx.fillText('✓ -14 LUFS', -60, 70);
        }
      }
    }
    ctx.restore();
  };

  useLayoutEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = PAPER; ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = 'rgba(139,139,139,0.15)'; ctx.lineWidth = 1;
    for (let y = 0; y < height; y += 40) {ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();}
    ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.globalAlpha = 0.4;
    ctx.beginPath(); ctx.moveTo(80, 0); ctx.lineTo(80, height); ctx.stroke();
    ctx.globalAlpha = 1;
    const page = Math.floor(frame / 100);
    const local = frame - page * 100;
    if (local > 85 && page < 5) {
      const t = (local - 85) / 15;
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      ctx.save(); ctx.translate(width * ease, 0); ctx.scale(1 - ease, 1);
      ctx.fillStyle = PAPER; ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }
    ctx.save();
    const shake = Math.sin(frame * 0.08) * 3;
    ctx.translate(shake, shake * 0.5);
    if (page < 6) {
      const lt = Math.max(0, local - 10);
      tool(ctx, page, width / 2, height * 0.42, lt);
    }
    ctx.restore();
    for (let k = 0; k < 20; k++) {
      const sx = random(`sx${k}${page}`) * width;
      const sy = random(`sy${k}${page}`) * height;
      const age = frame - random(`st${k}${page}`) * 80;
      if (age > 0 && age < 200) {
        ctx.fillStyle = `rgba(26,26,26,${0.05 * (1 - age / 200)})`;
        ctx.beginPath(); ctx.arc(sx, sy, 3 + random(`sr${k}${page}`) * 5, 0, Math.PI * 2); ctx.fill();
      }
    }
    const vg = ctx.createRadialGradient(width / 2, height * 0.5, height * 0.34, width / 2, height * 0.5, height * 0.75);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.15)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, width, height);
    const pat = ctx.createPattern(grain, 'repeat');
    if (pat) {ctx.save(); ctx.globalAlpha = 0.08; ctx.translate((frame * 7) % 140, (frame * 5) % 140); ctx.fillStyle = pat; ctx.fillRect(-140, -140, width + 280, height + 280); ctx.restore();}
  }, [frame, width, height, grain]);

  const stamp = spring({frame: frame - 665, fps, config: {damping: 7, stiffness: 160, mass: 0.7}});
  const cta = spring({frame: frame - 720, fps, config: {damping: 11, stiffness: 120, mass: 0.8}});
  const globalOut = interpolate(frame, [744, 750], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const hookIn = spring({frame: frame - 6, fps, config: {damping: 8, stiffness: 100, mass: 0.8}});
  return (
    <AbsoluteFill style={{fontFamily, direction: 'rtl', opacity: globalOut, backgroundColor: PAPER}}>
      <canvas ref={ref} width={width} height={height} style={{position: 'absolute', inset: 0}} />
      {frame < 30 && (
        <div style={{position: 'absolute', top: '28%', left: 0, right: 0, textAlign: 'center', color: INK, fontSize: 88, fontWeight: 800, fontFamily: 'monospace', transform: `scale(${0.7 + hookIn * 0.3})`, opacity: Math.min(1, hookIn)}}>
          دفتر المصمم
        </div>
      )}
      {frame < 30 && (
        <div style={{position: 'absolute', top: '40%', left: 0, right: 0, textAlign: 'center', color: RED, fontSize: 48, fontWeight: 700, opacity: interpolate(frame, [12, 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          ست أدوات مرسومة باليد
        </div>
      )}
      {TOOLS.map((_, i) => <Label key={i} i={i} from={10 + i * 100} to={10 + i * 100 + 90} />)}
      {frame >= 550 && frame < 640 && (
        <div style={{position: 'absolute', top: '22%', left: 0, right: 0, textAlign: 'center', color: RED, fontSize: 52, fontWeight: 800, fontFamily: 'monospace', opacity: interpolate(frame, [600, 615, 630, 640], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          ✓ جاهز للإنتاج
        </div>
      )}
      {frame >= 660 && (
        <div style={{position: 'absolute', top: '30%', left: 0, right: 0, textAlign: 'center', color: INK, fontSize: 110, fontWeight: 800, fontFamily: 'monospace', transform: `scale(${0.6 + stamp * 0.4}) rotate(${(1 - stamp) * -3}deg)`, textShadow: '2px 2px 0 rgba(215,38,56,0.3)'}}>
          {BRAND.name}
        </div>
      )}
      {frame >= 690 && (
        <div style={{position: 'absolute', top: '46%', left: 0, right: 0, textAlign: 'center', color: RED, fontSize: 48, fontWeight: 700, fontFamily: 'monospace', opacity: interpolate(frame, [690, 705], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          من تخطيط إلى فيديو
        </div>
      )}
      {frame >= 716 && (
        <div style={{position: 'absolute', top: '56%', left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div style={{border: `3px solid ${INK}`, color: INK, borderRadius: 0, padding: '14px 56px', fontSize: 44, fontWeight: 700, fontFamily: 'monospace', transform: `scale(${cta})`, boxShadow: '4px 4px 0 rgba(215,38,56,0.4)'}}>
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
