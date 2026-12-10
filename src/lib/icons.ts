/**
 * مكتبة الأيقونات — من القسم الرابع في أطلس الموشن جرافك
 * الفئات العشر: وسائط، واجهات، اتصال، أشخاص، أعمال، وقت، ملفات، أدوات، اتجاهات، طبيعة
 * كل أيقونة: دالة رسم Canvas تأخذ (ctx, x, y, size, progress, color)
 */

import {shapes} from './shapes';

const PI = Math.PI;
const TWO_PI = PI * 2;

export interface IconOptions {
  stroke?: string;
  fill?: string;
  strokeWidth?: number;
}

const setup = (ctx: CanvasRenderingContext2D, color: string, opts: IconOptions, lw = 4) => {
  ctx.strokeStyle = color;
  ctx.fillStyle = opts.fill ?? color;
  ctx.lineWidth = opts.strokeWidth ?? lw;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
};

// ==================== 1) وسائط (Media) ====================

/** تشغيل: مثلث داخل دائرة */
export const play = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  shapes.circle(ctx, x, y, s * 0.45, p, {stroke: color, strokeWidth: opts.strokeWidth ?? 4});
  if (p > 0.5) {
    ctx.globalAlpha = (p - 0.5) / 0.5;
    ctx.beginPath();
    ctx.moveTo(x - s * 0.12, y - s * 0.2);
    ctx.lineTo(x - s * 0.12, y + s * 0.2);
    ctx.lineTo(x + s * 0.22, y);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
};

/** إيقاف مؤقت: شريطان داخل دائرة */
export const pause = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  shapes.circle(ctx, x, y, s * 0.45, p, {stroke: color, strokeWidth: opts.strokeWidth ?? 4});
  if (p > 0.5) {
    ctx.globalAlpha = (p - 0.5) / 0.5;
    ctx.fillStyle = color;
    ctx.fillRect(x - s * 0.18, y - s * 0.2, s * 0.1, s * 0.4);
    ctx.fillRect(x + s * 0.08, y - s * 0.2, s * 0.1, s * 0.4);
    ctx.globalAlpha = 1;
  }
};

/** إيقاف: مربع داخل دائرة */
export const stop = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  shapes.circle(ctx, x, y, s * 0.45, p, {stroke: color, strokeWidth: opts.strokeWidth ?? 4});
  if (p > 0.5) {
    ctx.globalAlpha = (p - 0.5) / 0.5;
    ctx.fillStyle = color;
    ctx.fillRect(x - s * 0.15, y - s * 0.15, s * 0.3, s * 0.3);
    ctx.globalAlpha = 1;
  }
};

/** تسجيل: دائرة حمراء داخل دائرة */
export const record = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  shapes.circle(ctx, x, y, s * 0.45, p, {stroke: color, strokeWidth: opts.strokeWidth ?? 4});
  if (p > 0.5) {
    ctx.globalAlpha = (p - 0.5) / 0.5;
    ctx.beginPath();
    ctx.arc(x, y, s * 0.18, 0, TWO_PI);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
};

/** صوت: مكبر مع موجات */
export const volume = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  // المكبر
  ctx.beginPath();
  ctx.moveTo(x - s * 0.35, y - s * 0.15);
  ctx.lineTo(x - s * 0.15, y - s * 0.15);
  ctx.lineTo(x + s * 0.05, y - s * 0.3);
  ctx.lineTo(x + s * 0.05, y + s * 0.3);
  ctx.lineTo(x - s * 0.15, y + s * 0.15);
  ctx.lineTo(x - s * 0.35, y + s * 0.15);
  ctx.closePath();
  ctx.stroke();
  // موجات
  if (p > 0.5) {
    ctx.globalAlpha = (p - 0.5) / 0.5;
    ctx.beginPath();
    ctx.arc(x + s * 0.15, y, s * 0.15, -PI / 3, PI / 3);
    ctx.stroke();
    if (p > 0.75) {
      ctx.beginPath();
      ctx.arc(x + s * 0.2, y, s * 0.28, -PI / 3, PI / 3);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
};

/** ميكروفون */
export const microphone = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  // الكبسولة
  ctx.beginPath();
  ctx.arc(x, y - s * 0.15, s * 0.12, PI, 0);
  ctx.lineTo(x + s * 0.12, y + s * 0.05);
  ctx.arc(x, y + s * 0.05, s * 0.12, 0, PI);
  ctx.closePath();
  ctx.stroke();
  // القوس والحامل
  if (p > 0.5) {
    ctx.globalAlpha = (p - 0.5) / 0.5;
    ctx.beginPath();
    ctx.arc(x, y + s * 0.05, s * 0.25, 0, PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.3);
    ctx.lineTo(x, y + s * 0.45);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

/** كاميرا */
export const camera = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  shapes.rect(ctx, x, y + s * 0.05, s * 0.8, s * 0.5, p, {stroke: color, roundness: 0.15, strokeWidth: opts.strokeWidth ?? 4});
  if (p > 0.5) {
    ctx.globalAlpha = (p - 0.5) / 0.5;
    shapes.circle(ctx, x, y + s * 0.05, s * 0.15, (p - 0.5) / 0.5, {stroke: color, strokeWidth: opts.strokeWidth ?? 4});
    ctx.globalAlpha = 1;
  }
};

/** صورة: إطار مع جبل وشمس */
export const image = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  shapes.rect(ctx, x, y, s * 0.8, s * 0.6, p, {stroke: color, roundness: 0.1, strokeWidth: opts.strokeWidth ?? 4});
  if (p > 0.5) {
    ctx.globalAlpha = (p - 0.5) / 0.5;
    // شمس
    ctx.beginPath();
    ctx.arc(x - s * 0.2, y - s * 0.12, s * 0.07, 0, TWO_PI);
    ctx.stroke();
    // جبل
    ctx.beginPath();
    ctx.moveTo(x - s * 0.3, y + s * 0.2);
    ctx.lineTo(x - s * 0.05, y - s * 0.05);
    ctx.lineTo(x + s * 0.1, y + s * 0.1);
    ctx.lineTo(x + s * 0.3, y + s * 0.2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

// ==================== 2) واجهات وتطبيقات (UI) ====================

/** قائمة: ثلاثة خطوط */
export const menu = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  for (let i = 0; i < 3; i++) {
    const lp = Math.max(0, Math.min(1, p * 3 - i));
    if (lp > 0) {
      ctx.globalAlpha = lp;
      ctx.beginPath();
      ctx.moveTo(x - s * 0.35, y - s * 0.2 + i * s * 0.2);
      ctx.lineTo(x - s * 0.35 + s * 0.7 * lp, y - s * 0.2 + i * s * 0.2);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
};

/** إعدادات: ترس */
export const settings = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  shapes.gear(ctx, x, y, s * 0.45, 8, p, {stroke: color, strokeWidth: opts.strokeWidth ?? 4});
};

/** بحث: عدسة مكبرة */
export const search = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  shapes.circle(ctx, x - s * 0.1, y - s * 0.1, s * 0.28, p, {stroke: color, strokeWidth: opts.strokeWidth ?? 4});
  if (p > 0.6) {
    ctx.globalAlpha = (p - 0.6) / 0.4;
    ctx.beginPath();
    ctx.moveTo(x + s * 0.12, y + s * 0.12);
    ctx.lineTo(x + s * 0.35, y + s * 0.35);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

/** منزل */
export const home = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  // السقف
  ctx.beginPath();
  ctx.moveTo(x - s * 0.4, y);
  ctx.lineTo(x, y - s * 0.35);
  ctx.lineTo(x + s * 0.4, y);
  ctx.stroke();
  // الجسم
  if (p > 0.4) {
    ctx.globalAlpha = (p - 0.4) / 0.6;
    ctx.strokeRect(x - s * 0.3, y, s * 0.6, s * 0.35);
    ctx.globalAlpha = 1;
  }
};

/** إغلاق: X */
export const close = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  shapes.crossMark(ctx, x, y, s * 0.6, p, {stroke: color, strokeWidth: opts.strokeWidth ?? 5});
};

/** إضافة: + */
export const add = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  shapes.plus(ctx, x, y, s * 0.6, p, {stroke: color, strokeWidth: opts.strokeWidth ?? 5});
};

/** حذف: سلة مهملات */
export const trash = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  // الغطاء
  ctx.beginPath();
  ctx.moveTo(x - s * 0.3, y - s * 0.25);
  ctx.lineTo(x + s * 0.3, y - s * 0.25);
  ctx.stroke();
  // الجسم
  if (p > 0.4) {
    ctx.globalAlpha = (p - 0.4) / 0.6;
    ctx.beginPath();
    ctx.moveTo(x - s * 0.25, y - s * 0.25);
    ctx.lineTo(x - s * 0.2, y + s * 0.3);
    ctx.lineTo(x + s * 0.2, y + s * 0.3);
    ctx.lineTo(x + s * 0.25, y - s * 0.25);
    ctx.stroke();
    // خطوط داخلية
    ctx.beginPath();
    ctx.moveTo(x - s * 0.08, y - s * 0.15); ctx.lineTo(x - s * 0.06, y + s * 0.2);
    ctx.moveTo(x + s * 0.08, y - s * 0.15); ctx.lineTo(x + s * 0.06, y + s * 0.2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

/** تحذير: مثلث مع علامة تعجب */
export const warning = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  shapes.polygon(ctx, x, y + s * 0.05, s * 0.45, 3, p, {stroke: color, strokeWidth: opts.strokeWidth ?? 4});
  if (p > 0.6) {
    ctx.globalAlpha = (p - 0.6) / 0.4;
    ctx.beginPath();
    ctx.moveTo(x, y - s * 0.1);
    ctx.lineTo(x, y + s * 0.1);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y + s * 0.22, 2, 0, TWO_PI);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
};

// ==================== 3) اتصال (Communication) ====================

/** هاتف */
export const phone = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  ctx.beginPath();
  ctx.moveTo(x - s * 0.3, y - s * 0.3);
  ctx.quadraticCurveTo(x - s * 0.35, y, x - s * 0.1, y + s * 0.2);
  ctx.quadraticCurveTo(x + s * 0.1, y + s * 0.35, x + s * 0.3, y + s * 0.3);
  ctx.stroke();
};

/** رسالة: فقاعة نص */
export const message = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  ctx.beginPath();
  ctx.ellipse(x, y - s * 0.05, s * 0.4, s * 0.28, 0, 0, TWO_PI);
  ctx.stroke();
  if (p > 0.6) {
    ctx.globalAlpha = (p - 0.6) / 0.4;
    ctx.beginPath();
    ctx.moveTo(x - s * 0.1, y + s * 0.2);
    ctx.lineTo(x - s * 0.2, y + s * 0.4);
    ctx.lineTo(x + s * 0.05, y + s * 0.22);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

/** بريد: مغلف */
export const mail = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  shapes.rect(ctx, x, y, s * 0.8, s * 0.55, p, {stroke: color, roundness: 0.05, strokeWidth: opts.strokeWidth ?? 4});
  if (p > 0.5) {
    ctx.globalAlpha = (p - 0.5) / 0.5;
    ctx.beginPath();
    ctx.moveTo(x - s * 0.4, y - s * 0.27);
    ctx.lineTo(x, y + s * 0.05);
    ctx.lineTo(x + s * 0.4, y - s * 0.27);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

/** جرس */
export const bell = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  ctx.beginPath();
  ctx.moveTo(x - s * 0.3, y + s * 0.2);
  ctx.bezierCurveTo(x - s * 0.3, y - s * 0.1, x - s * 0.25, y - s * 0.35, x, y - s * 0.35);
  ctx.bezierCurveTo(x + s * 0.25, y - s * 0.35, x + s * 0.3, y - s * 0.1, x + s * 0.3, y + s * 0.2);
  ctx.stroke();
  if (p > 0.6) {
    ctx.globalAlpha = (p - 0.6) / 0.4;
    ctx.beginPath();
    ctx.arc(x, y + s * 0.3, s * 0.08, 0, TWO_PI);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

/** واي فاي */
export const wifi = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  for (let i = 0; i < 3; i++) {
    const lp = Math.max(0, Math.min(1, p * 3 - i));
    if (lp > 0) {
      ctx.globalAlpha = lp;
      ctx.beginPath();
      ctx.arc(x, y + s * 0.3, s * (0.15 + i * 0.15), PI * 1.25, PI * 1.75);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
  // النقطة السفلية
  if (p > 0.7) {
    ctx.beginPath();
    ctx.arc(x, y + s * 0.3, 3, 0, TWO_PI);
    ctx.fillStyle = color;
    ctx.fill();
  }
};

// ==================== 4) أشخاص (People) ====================

/** مستخدم: رأس وكتفان */
export const user = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  shapes.circle(ctx, x, y - s * 0.2, s * 0.18, p, {stroke: color, strokeWidth: opts.strokeWidth ?? 4});
  if (p > 0.5) {
    ctx.globalAlpha = (p - 0.5) / 0.5;
    ctx.beginPath();
    ctx.arc(x, y + s * 0.15, s * 0.32, PI * 0.85, PI * 0.15, true);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

/** مجموعة: ثلاثة أشخاص */
export const group = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  user(ctx, x - s * 0.2, y, s * 0.7, p, color, opts);
  if (p > 0.4) user(ctx, x + s * 0.2, y, s * 0.7, (p - 0.4) / 0.6, color, opts);
};

/** قلب */
export const heart = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  shapes.heart(ctx, x, y, s * 0.8, p, {stroke: color, strokeWidth: opts.strokeWidth ?? 4});
};

/** نجمة */
export const star = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  shapes.star(ctx, x, y, s * 0.45, 5, p, {stroke: color, strokeWidth: opts.strokeWidth ?? 4});
};

/** إعجاب: إبهام لأعلى */
export const thumbsUp = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  ctx.beginPath();
  ctx.moveTo(x - s * 0.35, y + s * 0.3);
  ctx.lineTo(x - s * 0.15, y + s * 0.3);
  ctx.lineTo(x - s * 0.15, y - s * 0.05);
  ctx.lineTo(x - s * 0.05, y - s * 0.3);
  ctx.lineTo(x + s * 0.05, y - s * 0.3);
  ctx.lineTo(x + s * 0.05, y - s * 0.05);
  ctx.lineTo(x + s * 0.3, y - s * 0.05);
  ctx.lineTo(x + s * 0.25, y + s * 0.3);
  ctx.closePath();
  ctx.stroke();
};

// ==================== 5) أعمال (Business) ====================

/** رسم بياني: أعمدة */
export const chart = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  const bars = [0.4, 0.7, 0.5, 0.9];
  for (let i = 0; i < bars.length; i++) {
    const bp = Math.max(0, Math.min(1, p * bars.length - i));
    if (bp > 0) {
      ctx.globalAlpha = bp;
      const bh = s * 0.5 * bars[i] * bp;
      ctx.fillStyle = color;
      ctx.fillRect(x - s * 0.35 + i * s * 0.2, y + s * 0.3 - bh, s * 0.12, bh);
    }
  }
  ctx.globalAlpha = 1;
};

/** خط بياني صاعد */
export const lineChart = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  const pts: [number, number][] = [
    [x - s * 0.35, y + s * 0.25],
    [x - s * 0.15, y + s * 0.05],
    [x, y + s * 0.15],
    [x + s * 0.2, y - s * 0.2],
    [x + s * 0.35, y - s * 0.1],
  ];
  const visible = Math.floor(pts.length * Math.min(p, 1));
  ctx.beginPath();
  for (let i = 0; i < visible; i++) {
    if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
    else ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.stroke();
};

/** نقود: ورقة نقدية */
export const money = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  shapes.rect(ctx, x, y, s * 0.8, s * 0.45, p, {stroke: color, roundness: 0.08, strokeWidth: opts.strokeWidth ?? 4});
  if (p > 0.6) {
    ctx.globalAlpha = (p - 0.6) / 0.4;
    shapes.circle(ctx, x, y, s * 0.12, (p - 0.6) / 0.4, {stroke: color, strokeWidth: opts.strokeWidth ?? 3});
    ctx.globalAlpha = 1;
  }
};

/** عربة تسوق */
export const cart = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  ctx.beginPath();
  ctx.moveTo(x - s * 0.4, y - s * 0.25);
  ctx.lineTo(x - s * 0.25, y - s * 0.25);
  ctx.lineTo(x - s * 0.15, y + s * 0.1);
  ctx.lineTo(x + s * 0.3, y + s * 0.1);
  ctx.lineTo(x + s * 0.4, y - s * 0.15);
  ctx.stroke();
  if (p > 0.6) {
    ctx.globalAlpha = (p - 0.6) / 0.4;
    ctx.beginPath(); ctx.arc(x - s * 0.1, y + s * 0.3, s * 0.06, 0, TWO_PI); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + s * 0.25, y + s * 0.3, s * 0.06, 0, TWO_PI); ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

// ==================== 6) وقت وتقويم (Time) ====================

/** ساعة: قرص مع عقارب */
export const clock = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  shapes.circle(ctx, x, y, s * 0.4, p, {stroke: color, strokeWidth: opts.strokeWidth ?? 4});
  if (p > 0.5) {
    ctx.globalAlpha = (p - 0.5) / 0.5;
    // عقرب الساعات
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - s * 0.2);
    ctx.stroke();
    // عقرب الدقائق
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + s * 0.25, y);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

/** تقويم */
export const calendar = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  shapes.rect(ctx, x, y + s * 0.05, s * 0.7, s * 0.6, p, {stroke: color, roundness: 0.08, strokeWidth: opts.strokeWidth ?? 4});
  if (p > 0.5) {
    ctx.globalAlpha = (p - 0.5) / 0.5;
    // الخط العلوي
    ctx.beginPath();
    ctx.moveTo(x - s * 0.35, y - s * 0.1);
    ctx.lineTo(x + s * 0.35, y - s * 0.1);
    ctx.stroke();
    // العروات
    ctx.beginPath();
    ctx.moveTo(x - s * 0.15, y - s * 0.25); ctx.lineTo(x - s * 0.15, y - s * 0.1);
    ctx.moveTo(x + s * 0.15, y - s * 0.25); ctx.lineTo(x + s * 0.15, y - s * 0.1);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

/** ساعة رملية */
export const hourglass = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  ctx.beginPath();
  ctx.moveTo(x - s * 0.25, y - s * 0.35);
  ctx.lineTo(x + s * 0.25, y - s * 0.35);
  ctx.lineTo(x, y);
  ctx.lineTo(x + s * 0.25, y + s * 0.35);
  ctx.lineTo(x - s * 0.25, y + s * 0.35);
  ctx.lineTo(x, y);
  ctx.closePath();
  ctx.stroke();
};

// ==================== 7) ملفات وبيانات (Files) ====================

/** مجلد */
export const folder = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  ctx.beginPath();
  ctx.moveTo(x - s * 0.35, y - s * 0.2);
  ctx.lineTo(x - s * 0.1, y - s * 0.2);
  ctx.lineTo(x, y - s * 0.3);
  ctx.lineTo(x + s * 0.35, y - s * 0.3);
  ctx.lineTo(x + s * 0.35, y + s * 0.25);
  ctx.lineTo(x - s * 0.35, y + s * 0.25);
  ctx.closePath();
  ctx.stroke();
};

/** ملف: ورقة بزاوية مطوية */
export const file = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  ctx.beginPath();
  ctx.moveTo(x - s * 0.25, y - s * 0.35);
  ctx.lineTo(x + s * 0.1, y - s * 0.35);
  ctx.lineTo(x + s * 0.25, y - s * 0.2);
  ctx.lineTo(x + s * 0.25, y + s * 0.35);
  ctx.lineTo(x - s * 0.25, y + s * 0.35);
  ctx.closePath();
  ctx.stroke();
  if (p > 0.6) {
    ctx.globalAlpha = (p - 0.6) / 0.4;
    ctx.beginPath();
    ctx.moveTo(x + s * 0.1, y - s * 0.35);
    ctx.lineTo(x + s * 0.1, y - s * 0.2);
    ctx.lineTo(x + s * 0.25, y - s * 0.2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

/** تنزيل: سهم لأسفل مع خط */
export const download = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  ctx.beginPath();
  ctx.moveTo(x, y - s * 0.3);
  ctx.lineTo(x, y + s * 0.15);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - s * 0.15, y);
  ctx.lineTo(x, y + s * 0.15);
  ctx.lineTo(x + s * 0.15, y);
  ctx.stroke();
  if (p > 0.6) {
    ctx.globalAlpha = (p - 0.6) / 0.4;
    ctx.beginPath();
    ctx.moveTo(x - s * 0.3, y + s * 0.35);
    ctx.lineTo(x + s * 0.3, y + s * 0.35);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

/** رفع: سهم لأعلى مع خط */
export const upload = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.15);
  ctx.lineTo(x, y - s * 0.3);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - s * 0.15, y - s * 0.15);
  ctx.lineTo(x, y - s * 0.3);
  ctx.lineTo(x + s * 0.15, y - s * 0.15);
  ctx.stroke();
  if (p > 0.6) {
    ctx.globalAlpha = (p - 0.6) / 0.4;
    ctx.beginPath();
    ctx.moveTo(x - s * 0.3, y + s * 0.35);
    ctx.lineTo(x + s * 0.3, y + s * 0.35);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

/** سحابة */
export const cloud = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  shapes.cloud(ctx, x, y, s * 0.9, p, {stroke: color, strokeWidth: opts.strokeWidth ?? 4});
};

/** قفل */
export const lock = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  shapes.rect(ctx, x, y + s * 0.1, s * 0.5, s * 0.4, p, {stroke: color, roundness: 0.1, strokeWidth: opts.strokeWidth ?? 4});
  if (p > 0.5) {
    ctx.globalAlpha = (p - 0.5) / 0.5;
    ctx.beginPath();
    ctx.arc(x, y - s * 0.1, s * 0.18, PI, 0);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

// ==================== 8) أدوات (Tools) ====================

/** ترس */
export const gear = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  shapes.gear(ctx, x, y, s * 0.45, 8, p, {stroke: color, strokeWidth: opts.strokeWidth ?? 4});
};

/** مفتاح ربط */
export const wrench = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  ctx.beginPath();
  ctx.moveTo(x + s * 0.3, y + s * 0.3);
  ctx.lineTo(x - s * 0.1, y - s * 0.1);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x - s * 0.2, y - s * 0.2, s * 0.18, PI * 0.3, PI * 1.7);
  ctx.stroke();
};

/** قلم */
export const pen = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  ctx.beginPath();
  ctx.moveTo(x - s * 0.3, y + s * 0.3);
  ctx.lineTo(x + s * 0.2, y - s * 0.2);
  ctx.lineTo(x + s * 0.3, y - s * 0.3);
  ctx.lineTo(x + s * 0.35, y - s * 0.15);
  ctx.lineTo(x - s * 0.15, y + s * 0.35);
  ctx.closePath();
  ctx.stroke();
};

/** مصباح: أفكار */
export const lightbulb = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  shapes.circle(ctx, x, y - s * 0.1, s * 0.25, p, {stroke: color, strokeWidth: opts.strokeWidth ?? 4});
  if (p > 0.6) {
    ctx.globalAlpha = (p - 0.6) / 0.4;
    ctx.beginPath();
    ctx.moveTo(x - s * 0.1, y + s * 0.15);
    ctx.lineTo(x + s * 0.1, y + s * 0.15);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - s * 0.08, y + s * 0.28);
    ctx.lineTo(x + s * 0.08, y + s * 0.28);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

// ==================== 9) اتجاهات وأسهم (Directions) ====================

export const arrowUp = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  shapes.arrow(ctx, x, y, s * 0.7, 'up', p, color, opts.strokeWidth ?? 5);
};
export const arrowDown = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  shapes.arrow(ctx, x, y, s * 0.7, 'down', p, color, opts.strokeWidth ?? 5);
};
export const arrowLeft = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  shapes.arrow(ctx, x, y, s * 0.7, 'left', p, color, opts.strokeWidth ?? 5);
};
export const arrowRight = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  shapes.arrow(ctx, x, y, s * 0.7, 'right', p, color, opts.strokeWidth ?? 5);
};

/** تحديث: سهم دائري */
export const refresh = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  ctx.beginPath();
  ctx.arc(x, y, s * 0.3, -PI * 0.3, -PI * 0.3 + TWO_PI * Math.min(p * 1.3, 1));
  ctx.stroke();
  if (p > 0.7) {
    ctx.globalAlpha = (p - 0.7) / 0.3;
    ctx.beginPath();
    ctx.moveTo(x + s * 0.3, y - s * 0.15);
    ctx.lineTo(x + s * 0.45, y - s * 0.05);
    ctx.lineTo(x + s * 0.25, y + s * 0.05);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
};

// ==================== 10) طبيعة وعناصر (Nature) ====================

/** شمس */
export const sun = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  shapes.circle(ctx, x, y, s * 0.25, Math.min(p * 1.5, 1), {stroke: color, strokeWidth: opts.strokeWidth ?? 4});
  if (p > 0.4) {
    shapes.radialLines(ctx, x, y, s * 0.32, s * 0.45, 8, (p - 0.4) / 0.6, {stroke: color, strokeWidth: opts.strokeWidth ?? 3});
  }
};

/** قمر: هلال */
export const moon = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  shapes.crescent(ctx, x, y, s * 0.4, p, {stroke: color, strokeWidth: opts.strokeWidth ?? 4});
};

/** برق */
export const lightning = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  shapes.bolt(ctx, x, y, s * 0.8, p, {stroke: color, strokeWidth: opts.strokeWidth ?? 4});
};

/** كرة أرضية */
export const globe = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  setup(ctx, color, opts);
  shapes.circle(ctx, x, y, s * 0.4, p, {stroke: color, strokeWidth: opts.strokeWidth ?? 4});
  if (p > 0.5) {
    ctx.globalAlpha = (p - 0.5) / 0.5;
    // خط الاستواء
    ctx.beginPath();
    ctx.ellipse(x, y, s * 0.4, s * 0.15, 0, 0, TWO_PI);
    ctx.stroke();
    // خط الطول
    ctx.beginPath();
    ctx.ellipse(x, y, s * 0.15, s * 0.4, 0, 0, TWO_PI);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

/** ورقة شجر */
export const leaf = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, p: number, color: string, opts: IconOptions = {}) => {
  shapes.leaf(ctx, x, y, s * 0.8, p, {stroke: color, strokeWidth: opts.strokeWidth ?? 4});
};

// ==================== فهرس موحّد ====================
export const icons = {
  // وسائط
  play, pause, stop, record, volume, microphone, camera, image,
  // واجهات
  menu, settings, search, home, close, add, trash, warning,
  // اتصال
  phone, message, mail, bell, wifi,
  // أشخاص
  user, group, heart, star, thumbsUp,
  // أعمال
  chart, lineChart, money, cart,
  // وقت
  clock, calendar, hourglass,
  // ملفات
  folder, file, download, upload, cloud, lock,
  // أدوات
  gear, wrench, pen, lightbulb,
  // اتجاهات
  arrowUp, arrowDown, arrowLeft, arrowRight, refresh,
  // طبيعة
  sun, moon, lightning, globe, leaf,
};

export type IconName = keyof typeof icons;
export const ICON_NAMES = Object.keys(icons) as IconName[];
