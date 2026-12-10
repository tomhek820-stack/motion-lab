import {random} from 'remotion';

export type IconName = 'play'|'pause'|'gear'|'star'|'heart'|'check'|'close'|'arrow'|'plus'|'search'|'bell'|'bolt';
export const ICONS: IconName[] = ['play','pause','gear','star','heart','check','close','arrow','plus','search','bell','bolt'];

const PI2 = Math.PI * 2;

export const drawIcon = (ctx: CanvasRenderingContext2D, name: IconName, x: number, y: number, s: number, p: number, color: string) => {
  const t = Math.max(0, Math.min(1, p));
  if (t <= 0) return;
  ctx.save();
  ctx.translate(x, y);
  const pop = t < 1 ? 0.85 + 0.15 * t : 1;
  ctx.scale(pop, pop);
  ctx.strokeStyle = color; ctx.fillStyle = color;
  ctx.lineWidth = Math.max(2.5, s * 0.09);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.globalAlpha = Math.min(1, t * 2);
  const arc = (r: number, from: number, to: number) => {ctx.beginPath(); ctx.arc(0, 0, r, from, from + (to - from) * Math.min(1, t * 1.4)); ctx.stroke();};
  switch (name) {
    case 'play':
      arc(s * 0.5, -Math.PI / 2, PI2 - Math.PI / 2);
      if (t > 0.5) {const q = (t - 0.5) / 0.5; ctx.beginPath(); ctx.moveTo(-s * 0.12, -s * 0.22); ctx.lineTo(-s * 0.12 + s * 0.38 * q, 0); ctx.lineTo(-s * 0.12, s * 0.22); ctx.closePath(); ctx.stroke();}
      break;
    case 'pause':
      arc(s * 0.5, -Math.PI / 2, PI2 - Math.PI / 2);
      if (t > 0.5) {const q = (t - 0.5) / 0.5; ctx.beginPath(); ctx.moveTo(-s * 0.15, -s * 0.2); ctx.lineTo(-s * 0.15, -s * 0.2 + s * 0.4 * q); ctx.stroke(); ctx.beginPath(); ctx.moveTo(s * 0.15, -s * 0.2); ctx.lineTo(s * 0.15, -s * 0.2 + s * 0.4 * q); ctx.stroke();}
      break;
    case 'gear': {
      const teeth = 8, r1 = s * 0.5, r2 = s * 0.34;
      ctx.beginPath();
      for (let i = 0; i <= teeth * 2; i++) {
        const a = (i / (teeth * 2)) * PI2 - Math.PI / 2;
        const r = i % 2 === 0 ? r1 : r2;
        const px = Math.cos(a) * r, py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.globalAlpha = Math.min(1, t * 1.5); ctx.stroke();
      if (t > 0.6) {ctx.beginPath(); ctx.arc(0, 0, s * 0.16, 0, PI2 * ((t - 0.6) / 0.4)); ctx.stroke();}
      break;
    }
    case 'star': {
      ctx.beginPath();
      for (let i = 0; i <= 10; i++) {
        const r = i % 2 === 0 ? s * 0.5 : s * 0.22;
        const a = (i / 10) * PI2 - Math.PI / 2;
        const px = Math.cos(a) * r, py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.globalAlpha = Math.min(1, t * 1.5); ctx.stroke();
      break;
    }
    case 'heart': {
      const q = Math.min(1, t * 1.3);
      ctx.beginPath();
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s * 0.6, -s * 0.05, -s * 0.35, -s * 0.5, 0, -s * 0.15);
      ctx.bezierCurveTo(s * 0.35, -s * 0.5, s * 0.6, -s * 0.05, 0, s * 0.35);
      ctx.globalAlpha = Math.min(1, q * 1.5); ctx.stroke();
      break;
    }
    case 'check': {
      ctx.beginPath(); ctx.moveTo(-s * 0.4, 0);
      const q = Math.min(1, t * 1.5);
      if (q < 0.4) {ctx.lineTo(-s * 0.4 + (s * 0.3) * (q / 0.4), s * 0.3 * (q / 0.4));}
      else {ctx.lineTo(-s * 0.1, s * 0.3); ctx.lineTo(-s * 0.1 + s * 0.55 * ((q - 0.4) / 0.6), s * 0.3 - s * 0.7 * ((q - 0.4) / 0.6));}
      ctx.stroke();
      break;
    }
    case 'close': {
      const q = Math.min(1, t * 1.5);
      ctx.beginPath(); ctx.moveTo(-s * 0.35, -s * 0.35); ctx.lineTo(-s * 0.35 + s * 0.7 * q, -s * 0.35 + s * 0.7 * q); ctx.stroke();
      if (t > 0.4) {const q2 = (t - 0.4) / 0.6; ctx.beginPath(); ctx.moveTo(s * 0.35, -s * 0.35); ctx.lineTo(s * 0.35 - s * 0.7 * q2, -s * 0.35 + s * 0.7 * q2); ctx.stroke();}
      break;
    }
    case 'arrow': {
      const q = Math.min(1, t * 1.5);
      ctx.beginPath(); ctx.moveTo(-s * 0.4, 0); ctx.lineTo(-s * 0.4 + s * 0.8 * q, 0); ctx.stroke();
      if (t > 0.5) {const q2 = (t - 0.5) / 0.5; ctx.beginPath(); ctx.moveTo(s * 0.1, -s * 0.3); ctx.lineTo(s * 0.1 + s * 0.3 * q2, 0); ctx.lineTo(s * 0.1, s * 0.3); ctx.stroke();}
      break;
    }
    case 'plus':
      arc(s * 0.5, -Math.PI / 2, PI2 - Math.PI / 2);
      if (t > 0.5) {const q = (t - 0.5) / 0.5; ctx.beginPath(); ctx.moveTo(0, -s * 0.25); ctx.lineTo(0, -s * 0.25 + s * 0.5 * q); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-s * 0.25, 0); ctx.lineTo(-s * 0.25 + s * 0.5 * q, 0); ctx.stroke();}
      break;
    case 'search':
      arc(s * 0.35, -Math.PI / 2, PI2 - Math.PI / 2);
      if (t > 0.5) {const q = (t - 0.5) / 0.5; ctx.beginPath(); ctx.moveTo(s * 0.25, s * 0.25); ctx.lineTo(s * 0.25 + s * 0.3 * q, s * 0.25 + s * 0.3 * q); ctx.stroke();}
      break;
    case 'bell': {
      const q = Math.min(1, t * 1.3);
      ctx.beginPath();
      ctx.moveTo(-s * 0.3, s * 0.15);
      ctx.bezierCurveTo(-s * 0.3, -s * 0.1, -s * 0.25, -s * 0.4, 0, -s * 0.4);
      ctx.bezierCurveTo(s * 0.25, -s * 0.4, s * 0.3, -s * 0.1, s * 0.3, s * 0.15);
      ctx.lineTo(-s * 0.3, s * 0.15);
      ctx.globalAlpha = Math.min(1, q * 1.5); ctx.stroke();
      if (t > 0.6) {ctx.beginPath(); ctx.arc(0, s * 0.28, s * 0.08, 0, PI2 * ((t - 0.6) / 0.4)); ctx.stroke();}
      break;
    }
    case 'bolt': {
      ctx.beginPath();
      ctx.moveTo(s * 0.1, -s * 0.5);
      ctx.lineTo(-s * 0.2, s * 0.05);
      ctx.lineTo(s * 0.05, s * 0.05);
      ctx.lineTo(-s * 0.1, s * 0.5);
      ctx.lineTo(s * 0.25, -s * 0.05);
      ctx.lineTo(0, -s * 0.05);
      ctx.closePath();
      ctx.globalAlpha = Math.min(1, t * 1.5); ctx.stroke();
      break;
    }
  }
  ctx.restore();
};

export const ambient = (ctx: CanvasRenderingContext2D, frame: number, w: number, h: number, count: number, seed: string, color: string) => {
  for (let i = 0; i < count; i++) {
    const bx = random(`${seed}x${i}`) * w;
    const by = random(`${seed}y${i}`) * h;
    const sp = 0.3 + random(`${seed}s${i}`) * 0.8;
    const px = (bx + frame * sp * 0.5) % w;
    const py = (by + Math.sin(frame * 0.01 + i) * 20) % h;
    const a = 0.15 + random(`${seed}a${i}`) * 0.25;
    ctx.fillStyle = color.replace('ALPHA', a.toFixed(2));
    ctx.beginPath(); ctx.arc(px, py, 1.5 + random(`${seed}r${i}`) * 2.5, 0, PI2); ctx.fill();
  }
};

export const ripple = (ctx: CanvasRenderingContext2D, x: number, y: number, frame: number, start: number, maxR: number, color: string) => {
  const age = frame - start;
  if (age < 0 || age > 60) return;
  const t = age / 60;
  const r = maxR * (1 - Math.pow(1 - t, 3));
  ctx.strokeStyle = color.replace('ALPHA', (0.5 * (1 - t)).toFixed(2));
  ctx.lineWidth = 3 * (1 - t);
  ctx.beginPath(); ctx.arc(x, y, r, 0, PI2); ctx.stroke();
};

export const rays = (ctx: CanvasRenderingContext2D, cx: number, cy: number, frame: number, count: number, len: number, color: string) => {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(frame * 0.003);
  for (let i = 0; i < count; i++) {
    const a = (i / count) * PI2;
    const flicker = 0.5 + 0.5 * Math.sin(frame * 0.05 + i * 1.7);
    const grad = ctx.createLinearGradient(0, 0, Math.cos(a) * len, Math.sin(a) * len);
    grad.addColorStop(0, color.replace('ALPHA', (0.3 * flicker).toFixed(2)));
    grad.addColorStop(1, color.replace('ALPHA', '0'));
    ctx.strokeStyle = grad; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(Math.cos(a) * len * 0.2, Math.sin(a) * len * 0.2);
    ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len); ctx.stroke();
  }
  ctx.restore();
};

export const glowDot = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string) => {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color.replace('ALPHA', '0.9'));
  g.addColorStop(0.4, color.replace('ALPHA', '0.3'));
  g.addColorStop(1, color.replace('ALPHA', '0'));
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, PI2); ctx.fill();
};
