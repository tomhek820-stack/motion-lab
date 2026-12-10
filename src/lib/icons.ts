/**
 * مكتبة الأيقونات الشاملة - تغطي الفئات العشر من الأطلس
 */

import {shapes} from './shapes';

const PI2 = Math.PI * 2;
type DrawCtx = CanvasRenderingContext2D;

// ============================================================================
// 1) وسائط (Media)
// ============================================================================
export const play = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  shapes.circle(ctx, x, y, s * 0.45, p, color, 4);
  if (p > 0.5) {
    const tp = (p - 0.5) / 0.5;
    ctx.fillStyle = color; ctx.globalAlpha = tp;
    ctx.beginPath();
    ctx.moveTo(x - s*0.12, y - s*0.2); ctx.lineTo(x - s*0.12, y + s*0.2); ctx.lineTo(x + s*0.18, y);
    ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  }
};

export const pause = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  shapes.circle(ctx, x, y, s * 0.45, p, color, 4);
  if (p > 0.5) {
    const tp = (p - 0.5) / 0.5;
    ctx.strokeStyle = color; ctx.lineWidth = s * 0.08; ctx.lineCap = 'round'; ctx.globalAlpha = tp;
    ctx.beginPath(); ctx.moveTo(x - s*0.15, y - s*0.2); ctx.lineTo(x - s*0.15, y + s*0.2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + s*0.15, y - s*0.2); ctx.lineTo(x + s*0.15, y + s*0.2); ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

export const stop = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  shapes.circle(ctx, x, y, s * 0.45, p, color, 4);
  if (p > 0.5) {
    ctx.fillStyle = color; ctx.globalAlpha = (p - 0.5) / 0.5;
    const h = s * 0.25;
    ctx.fillRect(x - h, y - h, h * 2, h * 2);
    ctx.globalAlpha = 1;
  }
};

export const record = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  shapes.circle(ctx, x, y, s * 0.45, p, color, 4);
  if (p > 0.5) {
    ctx.fillStyle = color; ctx.globalAlpha = (p - 0.5) / 0.5;
    ctx.beginPath(); ctx.arc(x, y, s * 0.2, 0, PI2); ctx.fill();
    ctx.globalAlpha = 1;
  }
};

export const volume = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = s * 0.08; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.globalAlpha = Math.min(1, p * 1.5);
  ctx.beginPath();
  ctx.moveTo(x - s*0.3, y - s*0.12); ctx.lineTo(x - s*0.15, y - s*0.12);
  ctx.lineTo(x + s*0.05, y - s*0.3); ctx.lineTo(x + s*0.05, y + s*0.3);
  ctx.lineTo(x - s*0.15, y + s*0.12); ctx.lineTo(x - s*0.3, y + s*0.12);
  ctx.closePath(); ctx.stroke();
  if (p > 0.6) {
    const wp = (p - 0.6) / 0.4;
    ctx.beginPath(); ctx.arc(x + s*0.1, y, s*0.2, -Math.PI*0.3*wp, Math.PI*0.3*wp); ctx.stroke();
    if (wp > 0.5) ctx.beginPath(); ctx.arc(x + s*0.1, y, s*0.35, -Math.PI*0.3, Math.PI*0.3); ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

export const mic = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = s * 0.08; ctx.lineCap = 'round';
  ctx.globalAlpha = Math.min(1, p * 1.5);
  shapes.roundedRect(ctx, x, y - s*0.15, s*0.25, s*0.4, s*0.12, p, color, s*0.08);
  if (p > 0.5) {
    ctx.beginPath(); ctx.arc(x, y - s*0.05, s*0.3, Math.PI*0.1, Math.PI*0.9); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y + s*0.25); ctx.lineTo(x, y + s*0.4); ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

export const camera = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = s * 0.07; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.globalAlpha = Math.min(1, p * 1.5);
  shapes.roundedRect(ctx, x, y, s*0.8, s*0.55, s*0.08, p, color, s*0.07);
  if (p > 0.5) {
    ctx.beginPath(); ctx.arc(x, y, s*0.15, 0, PI2 * ((p-0.5)/0.5)); ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

// ============================================================================
// 2) واجهات وتطبيقات (UI)
// ============================================================================
export const menu = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = s * 0.09; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const lp = Math.max(0, Math.min(1, p * 3 - i));
    if (lp > 0) {
      ctx.globalAlpha = lp;
      ctx.beginPath();
      ctx.moveTo(x - s*0.35, y - s*0.25 + i * s*0.25);
      ctx.lineTo(x - s*0.35 + s*0.7 * lp, y - s*0.25 + i * s*0.25);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
};

export const settings = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  shapes.gear(ctx, x, y, s, p, color, s * 0.07);
};

export const search = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  shapes.circle(ctx, x - s*0.1, y - s*0.1, s*0.3, p, color, s*0.09);
  if (p > 0.6) {
    const hp = (p - 0.6) / 0.4;
    ctx.strokeStyle = color; ctx.lineWidth = s*0.1; ctx.lineCap = 'round'; ctx.globalAlpha = hp;
    ctx.beginPath();
    ctx.moveTo(x + s*0.12, y + s*0.12);
    ctx.lineTo(x + s*0.12 + s*0.25*hp, y + s*0.12 + s*0.25*hp);
    ctx.stroke(); ctx.globalAlpha = 1;
  }
};

export const home = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = s*0.08; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.globalAlpha = Math.min(1, p * 1.5);
  ctx.beginPath();
  ctx.moveTo(x - s*0.4, y); ctx.lineTo(x, y - s*0.35); ctx.lineTo(x + s*0.4, y);
  ctx.stroke();
  if (p > 0.4) {
    ctx.strokeRect(x - s*0.3, y, s*0.6, s*0.35);
  }
  ctx.globalAlpha = 1;
};

export const close = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  shapes.crossMark(ctx, x, y, s * 0.7, p, color, s * 0.1);
};

export const add = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  shapes.plus(ctx, x, y, s * 0.7, p, color, s * 0.1);
};

// ============================================================================
// 3) اتصال (Communication)
// ============================================================================
export const phone = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = s*0.08; ctx.lineCap = 'round';
  ctx.globalAlpha = Math.min(1, p * 1.5);
  ctx.beginPath();
  ctx.moveTo(x - s*0.3, y - s*0.3);
  ctx.quadraticCurveTo(x - s*0.35, y, x - s*0.1, y + s*0.2);
  ctx.quadraticCurveTo(x + s*0.1, y + s*0.35, x + s*0.3, y + s*0.3);
  ctx.stroke();
  ctx.globalAlpha = 1;
};

export const message = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  shapes.speechBubble(ctx, x, y - s*0.1, s*0.8, s*0.5, p, color, s*0.07);
};

export const mail = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = s*0.07; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.globalAlpha = Math.min(1, p * 1.5);
  shapes.rectangle(ctx, x, y, s*0.8, s*0.55, p, color, s*0.07);
  if (p > 0.5) {
    ctx.beginPath();
    ctx.moveTo(x - s*0.4, y - s*0.27);
    ctx.lineTo(x, y + s*0.05);
    ctx.lineTo(x + s*0.4, y - s*0.27);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

export const bell = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = s*0.08; ctx.lineCap = 'round';
  ctx.globalAlpha = Math.min(1, p * 1.5);
  ctx.beginPath();
  ctx.moveTo(x - s*0.3, y + s*0.15);
  ctx.bezierCurveTo(x - s*0.3, y - s*0.1, x - s*0.25, y - s*0.35, x, y - s*0.35);
  ctx.bezierCurveTo(x + s*0.25, y - s*0.35, x + s*0.3, y - s*0.1, x + s*0.3, y + s*0.15);
  ctx.stroke();
  // القاعدة السفلية الأفقية
  ctx.beginPath();
  ctx.moveTo(x - s*0.35, y + s*0.15);
  ctx.lineTo(x + s*0.35, y + s*0.15);
  ctx.stroke();
  if (p > 0.6) {
    ctx.beginPath(); ctx.arc(x, y + s*0.3, s*0.08, 0, PI2); ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

// ============================================================================
// 4) أشخاص (People)
// ============================================================================
export const user = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  shapes.circle(ctx, x, y - s*0.2, s*0.2, p, color, s*0.08);
  if (p > 0.5) {
    const bp = (p - 0.5) / 0.5;
    ctx.strokeStyle = color; ctx.lineWidth = s*0.08; ctx.lineCap = 'round'; ctx.globalAlpha = bp;
    ctx.beginPath(); ctx.arc(x, y + s*0.15, s*0.35, Math.PI*0.8, Math.PI*0.2, true); ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

export const group = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  user(ctx, x - s*0.2, y, s*0.7, p, color);
  if (p > 0.4) user(ctx, x + s*0.2, y, s*0.7, (p - 0.4) / 0.6, color);
};

export const heart = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  shapes.heart(ctx, x, y, s * 0.8, p, color, s * 0.08);
};

export const starIcon = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  shapes.star(ctx, x, y, s * 0.45, 5, p, color, s * 0.07);
};

// ============================================================================
// 5) أعمال (Business)
// ============================================================================
export const chart = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = s*0.08; ctx.lineCap = 'round';
  const bars = [0.3, 0.5, 0.7, 0.45];
  for (let i = 0; i < bars.length; i++) {
    const bp = Math.max(0, Math.min(1, p * bars.length - i));
    if (bp > 0) {
      ctx.globalAlpha = bp;
      const bh = s * 0.6 * bars[i] * bp;
      ctx.beginPath();
      ctx.moveTo(x - s*0.3 + i * s*0.2, y + s*0.3);
      ctx.lineTo(x - s*0.3 + i * s*0.2, y + s*0.3 - bh);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
};

export const money = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  shapes.roundedRect(ctx, x, y, s*0.8, s*0.45, s*0.05, p, color, s*0.07);
  if (p > 0.6) {
    ctx.beginPath(); ctx.arc(x, y, s*0.12, 0, PI2 * ((p-0.6)/0.4)); ctx.stroke();
  }
};

export const cart = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = s*0.07; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.globalAlpha = Math.min(1, p * 1.5);
  ctx.beginPath();
  ctx.moveTo(x - s*0.4, y - s*0.25);
  ctx.lineTo(x - s*0.25, y - s*0.25);
  ctx.lineTo(x - s*0.15, y + s*0.1);
  ctx.lineTo(x + s*0.3, y + s*0.1);
  ctx.lineTo(x + s*0.4, y - s*0.15);
  ctx.stroke();
  if (p > 0.6) {
    ctx.beginPath(); ctx.arc(x - s*0.1, y + s*0.3, s*0.06, 0, PI2); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + s*0.25, y + s*0.3, s*0.06, 0, PI2); ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

// ============================================================================
// 6) وقت وتقويم (Time)
// ============================================================================
export const clock = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  shapes.circle(ctx, x, y, s*0.4, p, color, s*0.08);
  if (p > 0.5) {
    const hp = (p - 0.5) / 0.5;
    ctx.strokeStyle = color; ctx.lineWidth = s*0.06; ctx.lineCap = 'round'; ctx.globalAlpha = hp;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - s*0.2 * hp); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s*0.25 * hp, y); ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

export const calendar = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  shapes.roundedRect(ctx, x, y, s*0.75, s*0.7, s*0.06, p, color, s*0.07);
  if (p > 0.5) {
    ctx.strokeStyle = color; ctx.lineWidth = s*0.06; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - s*0.37, y - s*0.15); ctx.lineTo(x + s*0.37, y - s*0.15); ctx.stroke();
  }
};

export const hourglass = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = s*0.07; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.globalAlpha = Math.min(1, p * 1.5);
  ctx.beginPath();
  ctx.moveTo(x - s*0.25, y - s*0.35); ctx.lineTo(x + s*0.25, y - s*0.35);
  ctx.lineTo(x, y); ctx.lineTo(x + s*0.25, y + s*0.35);
  ctx.lineTo(x - s*0.25, y + s*0.35); ctx.lineTo(x, y);
  ctx.closePath(); ctx.stroke();
  ctx.globalAlpha = 1;
};

// ============================================================================
// 7) ملفات وبيانات (Files)
// ============================================================================
export const folder = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = s*0.07; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.globalAlpha = Math.min(1, p * 1.5);
  ctx.beginPath();
  ctx.moveTo(x - s*0.35, y - s*0.2);
  ctx.lineTo(x - s*0.1, y - s*0.2); ctx.lineTo(x, y - s*0.3);
  ctx.lineTo(x + s*0.35, y - s*0.3); ctx.lineTo(x + s*0.35, y + s*0.25);
  ctx.lineTo(x - s*0.35, y + s*0.25);
  ctx.closePath(); ctx.stroke();
  ctx.globalAlpha = 1;
};

export const fileIcon = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = s*0.07; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.globalAlpha = Math.min(1, p * 1.5);
  ctx.beginPath();
  ctx.moveTo(x - s*0.25, y - s*0.35);
  ctx.lineTo(x + s*0.1, y - s*0.35); ctx.lineTo(x + s*0.25, y - s*0.2);
  ctx.lineTo(x + s*0.25, y + s*0.35); ctx.lineTo(x - s*0.25, y + s*0.35);
  ctx.closePath(); ctx.stroke();
  if (p > 0.6) {
    ctx.beginPath(); ctx.moveTo(x + s*0.1, y - s*0.35); ctx.lineTo(x + s*0.1, y - s*0.2); ctx.lineTo(x + s*0.25, y - s*0.2); ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

/** أيقونة التنزيل مع رأس السهم */
export const download = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = s * 0.08; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  
  // سهم لأسفل
  const arrowP = Math.min(1, p * 1.5);
  ctx.globalAlpha = arrowP;
  ctx.beginPath();
  ctx.moveTo(x, y - s * 0.3);
  ctx.lineTo(x, y - s * 0.3 + s * 0.5 * arrowP);
  ctx.stroke();
  
  // رأس السهم
  if (arrowP > 0.6) {
    const hp = (arrowP - 0.6) / 0.4;
    const headSize = s * 0.18;
    ctx.beginPath();
    ctx.moveTo(x - headSize * hp, y + s * 0.2 - headSize * hp);
    ctx.lineTo(x, y + s * 0.2);
    ctx.lineTo(x + headSize * hp, y + s * 0.2 - headSize * hp);
    ctx.stroke();
  }
  
  // خط أفقي
  if (p > 0.7) {
    const lp = (p - 0.7) / 0.3;
    ctx.globalAlpha = lp;
    ctx.beginPath();
    ctx.moveTo(x - s * 0.3, y + s * 0.35);
    ctx.lineTo(x + s * 0.3, y + s * 0.35);
    ctx.stroke();
  }
  
  ctx.globalAlpha = 1;
};

export const upload = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = s * 0.08; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  
  const arrowP = Math.min(1, p * 1.5);
  ctx.globalAlpha = arrowP;
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.2);
  ctx.lineTo(x, y + s * 0.2 - s * 0.5 * arrowP);
  ctx.stroke();
  
  if (arrowP > 0.6) {
    const hp = (arrowP - 0.6) / 0.4;
    const headSize = s * 0.18;
    ctx.beginPath();
    ctx.moveTo(x - headSize * hp, y - s * 0.15 + headSize * hp);
    ctx.lineTo(x, y - s * 0.15);
    ctx.lineTo(x + headSize * hp, y - s * 0.15 + headSize * hp);
    ctx.stroke();
  }
  
  if (p > 0.7) {
    const lp = (p - 0.7) / 0.3;
    ctx.globalAlpha = lp;
    ctx.beginPath();
    ctx.moveTo(x - s * 0.3, y + s * 0.35);
    ctx.lineTo(x + s * 0.3, y + s * 0.35);
    ctx.stroke();
  }
  
  ctx.globalAlpha = 1;
};

export const cloud = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  shapes.cloud(ctx, x, y, s * 0.8, p, color, s * 0.07);
};

/** أيقونة القفل مع ثقب المفتاح */
export const lock = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  shapes.roundedRect(ctx, x, y + s*0.1, s*0.5, s*0.45, s*0.06, p, color, s*0.08);
  if (p > 0.5) {
    ctx.strokeStyle = color; ctx.lineWidth = s*0.08; ctx.lineCap = 'round';
    ctx.globalAlpha = (p - 0.5) / 0.5;
    ctx.beginPath(); ctx.arc(x, y - s*0.1, s*0.18, Math.PI, 0); ctx.stroke();
    // ثقب المفتاح
    ctx.beginPath(); ctx.arc(x, y + s*0.15, s*0.06, 0, PI2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y + s*0.15); ctx.lineTo(x, y + s*0.28); ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

// ============================================================================
// 8) أدوات (Tools)
// ============================================================================
export const gearIcon = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  shapes.gear(ctx, x, y, s, p, color, s * 0.07);
};

export const wrench = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = s*0.09; ctx.lineCap = 'round';
  ctx.globalAlpha = Math.min(1, p * 1.5);
  ctx.beginPath();
  ctx.moveTo(x + s*0.3, y + s*0.3); ctx.lineTo(x - s*0.1, y - s*0.1);
  ctx.stroke();
  ctx.beginPath(); ctx.arc(x - s*0.2, y - s*0.2, s*0.18, Math.PI*0.3, Math.PI*1.7); ctx.stroke();
  ctx.globalAlpha = 1;
};

export const pen = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = s*0.08; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.globalAlpha = Math.min(1, p * 1.5);
  ctx.beginPath();
  ctx.moveTo(x - s*0.3, y + s*0.3); ctx.lineTo(x + s*0.2, y - s*0.2);
  ctx.lineTo(x + s*0.3, y - s*0.3); ctx.lineTo(x + s*0.35, y - s*0.15);
  ctx.lineTo(x - s*0.15, y + s*0.35); ctx.closePath(); ctx.stroke();
  ctx.globalAlpha = 1;
};

export const lightbulb = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  shapes.circle(ctx, x, y - s*0.1, s*0.25, p, color, s*0.07);
  if (p > 0.6) {
    ctx.strokeStyle = color; ctx.lineWidth = s*0.07; ctx.lineCap = 'round';
    ctx.globalAlpha = (p - 0.6) / 0.4;
    ctx.beginPath(); ctx.moveTo(x - s*0.1, y + s*0.15); ctx.lineTo(x + s*0.1, y + s*0.15); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - s*0.08, y + s*0.28); ctx.lineTo(x + s*0.08, y + s*0.28); ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

// ============================================================================
// 9) اتجاهات وأسهم (Directions)
// ============================================================================
export const arrowUp = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => shapes.arrow(ctx, x, y, s*0.7, 'up', p, color, s*0.08);
export const arrowDown = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => shapes.arrow(ctx, x, y, s*0.7, 'down', p, color, s*0.08);
export const arrowLeft = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => shapes.arrow(ctx, x, y, s*0.7, 'left', p, color, s*0.08);
export const arrowRight = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => shapes.arrow(ctx, x, y, s*0.7, 'right', p, color, s*0.08);

export const refresh = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = s*0.08; ctx.lineCap = 'round';
  ctx.globalAlpha = Math.min(1, p * 1.5);
  ctx.beginPath(); ctx.arc(x, y, s*0.3, -Math.PI*0.3, -Math.PI*0.3 + PI2 * Math.min(1, p * 1.3)); ctx.stroke();
  if (p > 0.7) {
    ctx.beginPath();
    ctx.moveTo(x + s*0.3, y - s*0.15); ctx.lineTo(x + s*0.45, y - s*0.05); ctx.lineTo(x + s*0.25, y + s*0.05);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

// ============================================================================
// 10) طبيعة وعناصر (Nature)
// ============================================================================
export const sun = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  shapes.circle(ctx, x, y, s*0.25, Math.min(1, p * 1.5), color, s*0.07);
  if (p > 0.4) {
    shapes.radialLines(ctx, x, y, s*0.32, s*0.45, 8, (p - 0.4) / 0.6, color, s*0.06);
  }
};

export const moon = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  shapes.crescent(ctx, x, y, s*0.4, p, color, s*0.07);
};

export const lightning = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  shapes.bolt(ctx, x, y, s*0.8, p, color, s*0.07);
};

export const cloudNature = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  shapes.cloud(ctx, x, y, s*0.8, p, color, s*0.07);
};

export const leafNature = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  shapes.leaf(ctx, x, y, s*0.8, p, color, s*0.07);
};

export const globe = (ctx: DrawCtx, x: number, y: number, s: number, p: number, color: string) => {
  if (p <= 0) return;
  shapes.circle(ctx, x, y, s*0.4, p, color, s*0.07);
  if (p > 0.5) {
    ctx.strokeStyle = color; ctx.lineWidth = s*0.05; ctx.lineCap = 'round';
    ctx.globalAlpha = (p - 0.5) / 0.5;
    ctx.beginPath(); ctx.ellipse(x, y, s*0.4, s*0.15, 0, 0, PI2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x, y, s*0.15, s*0.4, 0, 0, PI2); ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

export const icons = {
  play, pause, stop, record, volume, mic, camera,
  menu, settings, search, home, close, add,
  phone, message, mail, bell,
  user, group, heart, starIcon,
  chart, money, cart,
  clock, calendar, hourglass,
  folder, fileIcon, download, upload, cloud, lock,
  gearIcon, wrench, pen, lightbulb,
  arrowUp, arrowDown, arrowLeft, arrowRight, refresh,
  sun, moon, lightning, cloudNature, leafNature, globe,
};

export type DrawIcon = typeof icons;
export type IconName = keyof typeof icons;
