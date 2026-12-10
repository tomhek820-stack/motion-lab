/**
 * مكتبة الأشكال الهندسية — من القسم الثالث في أطلس الموشن جرافك
 * كل شكل دالة رسم على Canvas 2D.
 * progress (0..1) يتحكم في "رسم الخطوط" (Trim Path) ثم التعبئة.
 */

export interface ShapeOptions {
  stroke?: string;      // لون الحد
  fill?: string;        // لون التعبئة
  strokeWidth?: number;
  rotation?: number;    // بالراديان
  roundness?: number;   // استدارة الزوايا (0..1)
}

const TWO_PI = Math.PI * 2;

// ---------- أدوات مساعدة ----------
const applyTransform = (
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rotation: number
) => {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
};

const finalize = (ctx: CanvasRenderingContext2D, opts: ShapeOptions, progress: number) => {
  // التعبئة تظهر بعد اكتمال الرسم (مبدأ: الحدود تُرسم ثم يمتلئ الشكل)
  if (opts.fill && progress > 0.85) {
    const fillAlpha = (progress - 0.85) / 0.15;
    ctx.globalAlpha = fillAlpha;
    ctx.fillStyle = opts.fill;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  if (opts.stroke !== undefined) {
    ctx.strokeStyle = opts.stroke;
    ctx.lineWidth = opts.strokeWidth ?? 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
  ctx.restore();
};

// ---------- 1) أشكال أساسية ----------

/** دائرة / بيضاوي */
export const circle = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, opts.rotation ?? 0);
  ctx.beginPath();
  ctx.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + TWO_PI * Math.min(progress, 1));
  finalize(ctx, opts, progress);
};

export const ellipse = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, rx: number, ry: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, opts.rotation ?? 0);
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, TWO_PI * Math.min(progress, 1));
  finalize(ctx, opts, progress);
};

/** مستطيل (يستخدم للمربع أيضًا عند تساوي الأبعاد) */
export const rect = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, w: number, h: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, opts.rotation ?? 0);
  const x = -w / 2, y = -h / 2;
  const r = (opts.roundness ?? 0) * Math.min(w, h) * 0.5;
  ctx.beginPath();
  if (r > 0) {
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
  } else {
    ctx.rect(x, y, w, h);
  }
  ctx.closePath();
  finalize(ctx, opts, progress);
};

/** مضلع منتظم: يغطي المثلث(3)، المعين(4)، الخماسي(5)، السداسي(6)، السباعي(7)، الثماني(8)، العشاري(10) */
export const polygon = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number, sides: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, (opts.rotation ?? 0) - Math.PI / 2);
  ctx.beginPath();
  for (let i = 0; i <= sides; i++) {
    const a = (i / sides) * TWO_PI;
    const px = Math.cos(a) * radius;
    const py = Math.sin(a) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  finalize(ctx, opts, progress);
};

/** نجمة: تغطي الرباعية(4)، الخماسية(5)، السداسية(6)، الثمانية(8) */
export const star = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, outerR: number, points: number,
  progress: number, opts: ShapeOptions = {}, innerRatio = 0.5
) => {
  applyTransform(ctx, cx, cy, (opts.rotation ?? 0) - Math.PI / 2);
  const innerR = outerR * innerRatio;
  ctx.beginPath();
  for (let i = 0; i <= points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i / (points * 2)) * TWO_PI;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  finalize(ctx, opts, progress);
};

/** انفجار نجمي (Starburst) — للعروض وتأثيرات الضرب */
export const starburst = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number, rays: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, opts.rotation ?? 0);
  ctx.beginPath();
  for (let i = 0; i <= rays * 2; i++) {
    const r = i % 2 === 0 ? radius : radius * 0.45;
    const a = (i / (rays * 2)) * TWO_PI;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  finalize(ctx, opts, progress);
};

/** حلقة (Ring/Donut) — لمؤشرات التقدم والصدمات الموجية */
export const ring = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number, thickness: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, opts.rotation ?? 0);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, TWO_PI);
  ctx.arc(0, 0, Math.max(radius - thickness, 1), 0, TWO_PI, true);
  ctx.closePath();
  finalize(ctx, opts, progress);
};

/** نصف دائرة */
export const semicircle = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, opts.rotation ?? 0);
  ctx.beginPath();
  ctx.arc(0, 0, radius, Math.PI, TWO_PI);
  ctx.closePath();
  finalize(ctx, opts, progress);
};

/** هلال */
export const crescent = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, opts.rotation ?? 0);
  ctx.beginPath();
  ctx.arc(0, 0, radius, Math.PI * 0.25, Math.PI * 1.75);
  ctx.arc(radius * 0.4, 0, radius * 0.8, Math.PI * 1.65, Math.PI * 0.35, true);
  ctx.closePath();
  finalize(ctx, opts, progress);
};

/** علامة زائد */
export const plus = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, opts.rotation ?? 0);
  const t = size * 0.18; // سماكة الذراع
  const s = size / 2;
  ctx.beginPath();
  ctx.moveTo(-t, -s);
  ctx.lineTo(t, -s);
  ctx.lineTo(t, -t);
  ctx.lineTo(s, -t);
  ctx.lineTo(s, t);
  ctx.lineTo(t, t);
  ctx.lineTo(t, s);
  ctx.lineTo(-t, s);
  ctx.lineTo(-t, t);
  ctx.lineTo(-s, t);
  ctx.lineTo(-s, -t);
  ctx.lineTo(-t, -t);
  ctx.closePath();
  finalize(ctx, opts, progress);
};

// ---------- 2) أشكال مركبة ----------

/** سهم */
export const arrow = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, length: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, opts.rotation ?? 0);
  const head = length * 0.25;
  const body = length * 0.12;
  ctx.beginPath();
  ctx.moveTo(-length / 2, -body);
  ctx.lineTo(length / 2 - head, -body);
  ctx.lineTo(length / 2 - head, -head);
  ctx.lineTo(length / 2, 0);
  ctx.lineTo(length / 2 - head, head);
  ctx.lineTo(length / 2 - head, body);
  ctx.lineTo(-length / 2, body);
  ctx.closePath();
  finalize(ctx, opts, progress);
};

/** رأس سهم (Chevron) */
export const chevron = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, opts.rotation ?? 0);
  const t = size * 0.15;
  ctx.beginPath();
  ctx.moveTo(-size / 2, -size / 2);
  ctx.lineTo(0, 0);
  ctx.lineTo(-size / 2, size / 2);
  ctx.lineTo(-size / 2 + t, size / 2);
  ctx.lineTo(t, 0);
  ctx.lineTo(-size / 2 + t, -size / 2);
  ctx.closePath();
  finalize(ctx, opts, progress);
};

/** علامة صح */
export const checkmark = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, opts.rotation ?? 0);
  ctx.beginPath();
  ctx.moveTo(-size / 2, 0);
  ctx.lineTo(-size / 6, size / 3);
  ctx.lineTo(size / 2, -size / 3);
  // نرسمها كخط مفتوح (مناسب لـ Trim)
  ctx.strokeStyle = opts.stroke ?? '#fff';
  ctx.lineWidth = opts.strokeWidth ?? 6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  // نستخدم progress للقص التدريجي
  ctx.setLineDash([size * 2]);
  ctx.lineDashOffset = size * 2 * (1 - Math.min(progress, 1));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
};

/** علامة خطأ (X) */
export const crossMark = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, opts.rotation ?? 0);
  const s = size / 2;
  ctx.beginPath();
  ctx.moveTo(-s, -s); ctx.lineTo(s, s);
  ctx.moveTo(s, -s); ctx.lineTo(-s, s);
  ctx.strokeStyle = opts.stroke ?? '#fff';
  ctx.lineWidth = opts.strokeWidth ?? 6;
  ctx.lineCap = 'round';
  ctx.setLineDash([size * 2]);
  ctx.lineDashOffset = size * 2 * (1 - Math.min(progress, 1));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
};

/** قلب */
export const heart = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, opts.rotation ?? 0);
  const s = size / 2;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(0, s * 0.15, -s * 0.5, -s * 0.5, -s, -s * 0.1);
  ctx.bezierCurveTo(-s * 1.3, s * 0.3, -s * 0.5, s * 0.9, 0, s);
  ctx.bezierCurveTo(s * 0.5, s * 0.9, s * 1.3, s * 0.3, s, -s * 0.1);
  ctx.bezierCurveTo(s * 0.5, -s * 0.5, 0, s * 0.15, 0, s * 0.35);
  ctx.closePath();
  finalize(ctx, opts, progress);
};

/** صاعقة */
export const bolt = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, opts.rotation ?? 0);
  const s = size / 2;
  ctx.beginPath();
  ctx.moveTo(s * 0.2, -s);
  ctx.lineTo(-s * 0.5, s * 0.1);
  ctx.lineTo(-s * 0.05, s * 0.1);
  ctx.lineTo(-s * 0.2, s);
  ctx.lineTo(s * 0.5, -s * 0.1);
  ctx.lineTo(s * 0.05, -s * 0.1);
  ctx.closePath();
  finalize(ctx, opts, progress);
};

/** درع */
export const shield = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, opts.rotation ?? 0);
  const s = size / 2;
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.lineTo(s * 0.8, -s * 0.6);
  ctx.lineTo(s * 0.8, s * 0.1);
  ctx.bezierCurveTo(s * 0.8, s * 0.6, s * 0.4, s * 0.9, 0, s);
  ctx.bezierCurveTo(-s * 0.4, s * 0.9, -s * 0.8, s * 0.6, -s * 0.8, s * 0.1);
  ctx.lineTo(-s * 0.8, -s * 0.6);
  ctx.closePath();
  finalize(ctx, opts, progress);
};

/** ترس */
export const gear = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number, teeth: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, opts.rotation ?? 0);
  const outer = radius;
  const inner = radius * 0.75;
  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a1 = (i / (teeth * 2)) * TWO_PI;
    const a2 = ((i + 1) / (teeth * 2)) * TWO_PI;
    ctx.arc(0, 0, r, a1, a2);
  }
  ctx.closePath();
  finalize(ctx, opts, progress);
  // ثقب المركز
  applyTransform(ctx, 0, 0, 0);
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.3, 0, TWO_PI);
  finalize(ctx, {stroke: opts.stroke, strokeWidth: opts.strokeWidth}, progress);
};

// ---------- 3) أشكال عضوية ----------

/** قطرة */
export const drop = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, opts.rotation ?? 0);
  const s = size / 2;
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.bezierCurveTo(s * 0.5, -s * 0.2, s * 0.7, s * 0.3, 0, s);
  ctx.bezierCurveTo(-s * 0.7, s * 0.3, -s * 0.5, -s * 0.2, 0, -s);
  ctx.closePath();
  finalize(ctx, opts, progress);
};

/** ورقة شجر */
export const leaf = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, (opts.rotation ?? 0) - Math.PI / 4);
  const s = size / 2;
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.bezierCurveTo(s * 0.8, -s * 0.3, s * 0.8, s * 0.5, 0, s);
  ctx.bezierCurveTo(-s * 0.8, s * 0.5, -s * 0.8, -s * 0.3, 0, -s);
  ctx.closePath();
  finalize(ctx, opts, progress);
};

/** سحابة */
export const cloud = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, opts.rotation ?? 0);
  const s = size / 2;
  ctx.beginPath();
  ctx.arc(-s * 0.4, 0, s * 0.35, Math.PI * 0.5, Math.PI * 1.5);
  ctx.arc(-s * 0.1, -s * 0.25, s * 0.4, Math.PI * 0.9, Math.PI * 1.95);
  ctx.arc(s * 0.35, -s * 0.1, s * 0.35, Math.PI * 1.2, Math.PI * 0.4);
  ctx.arc(s * 0.4, s * 0.15, s * 0.3, Math.PI * 1.5, Math.PI * 0.5);
  ctx.closePath();
  finalize(ctx, opts, progress);
};

/** لهب */
export const flame = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number,
  progress: number, opts: ShapeOptions = {}
) => {
  applyTransform(ctx, cx, cy, opts.rotation ?? 0);
  const s = size / 2;
  ctx.beginPath();
  ctx.moveTo(0, s);
  ctx.bezierCurveTo(-s * 0.7, s * 0.3, -s * 0.5, -s * 0.4, 0, -s);
  ctx.bezierCurveTo(s * 0.2, -s * 0.3, s * 0.3, -s * 0.5, s * 0.15, -s * 0.7);
  ctx.bezierCurveTo(s * 0.6, -s * 0.3, s * 0.7, s * 0.3, 0, s);
  ctx.closePath();
  finalize(ctx, opts, progress);
};

// ---------- 4) أشكال مجردة ----------

/** خط (مع دعم الرسم التدريجي) */
export const line = (
  ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number,
  progress: number, opts: ShapeOptions = {}
) => {
  const p = Math.min(progress, 1);
  const ex = x1 + (x2 - x1) * p;
  const ey = y1 + (y2 - y1) * p;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(ex, ey);
  ctx.strokeStyle = opts.stroke ?? '#fff';
  ctx.lineWidth = opts.strokeWidth ?? 4;
  ctx.lineCap = 'round';
  ctx.stroke();
};

/** خط متقطع */
export const dashedLine = (
  ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number,
  progress: number, opts: ShapeOptions = {}, dash: number[] = [10, 8]
) => {
  const p = Math.min(progress, 1);
  const ex = x1 + (x2 - x1) * p;
  const ey = y1 + (y2 - y1) * p;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(ex, ey);
  ctx.strokeStyle = opts.stroke ?? '#fff';
  ctx.lineWidth = opts.strokeWidth ?? 3;
  ctx.setLineDash(dash);
  ctx.stroke();
  ctx.setLineDash([]);
};

/** شبكة نقاط */
export const dotGrid = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, w: number, h: number,
  spacing: number, progress: number, opts: ShapeOptions = {}
) => {
  const cols = Math.floor(w / spacing);
  const rows = Math.floor(h / spacing);
  const total = cols * rows;
  const visible = Math.floor(total * Math.min(progress, 1));
  ctx.fillStyle = opts.fill ?? opts.stroke ?? '#fff';
  let count = 0;
  for (let r = 0; r < rows && count < visible; r++) {
    for (let c = 0; c < cols && count < visible; c++) {
      const x = cx - w / 2 + c * spacing + spacing / 2;
      const y = cy - h / 2 + r * spacing + spacing / 2;
      ctx.beginPath();
      ctx.arc(x, y, opts.strokeWidth ?? 2.5, 0, TWO_PI);
      ctx.fill();
      count++;
    }
  }
};

/** خطوط شعاعية */
export const radialLines = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, innerR: number, outerR: number,
  count: number, progress: number, opts: ShapeOptions = {}
) => {
  const visible = Math.floor(count * Math.min(progress, 1));
  ctx.strokeStyle = opts.stroke ?? '#fff';
  ctx.lineWidth = opts.strokeWidth ?? 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < visible; i++) {
    const a = (i / count) * TWO_PI + (opts.rotation ?? 0);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * innerR, cy + Math.sin(a) * innerR);
    ctx.lineTo(cx + Math.cos(a) * outerR, cy + Math.sin(a) * outerR);
    ctx.stroke();
  }
};

/** كرة متوهجة (Glow Orb) — للتأكيد والطاقة والذكاء الاصطناعي */
export const glowOrb = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number,
  progress: number, color = '#38BDF8'
) => {
  const p = Math.min(progress, 1);
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
  g.addColorStop(0, color);
  g.addColorStop(0.4, color + 'AA');
  g.addColorStop(1, color + '00');
  ctx.globalAlpha = p;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, TWO_PI);
  ctx.fill();
  ctx.globalAlpha = 1;
};

/** موجة */
export const wave = (
  ctx: CanvasRenderingContext2D, cx: number, cy: number, w: number, amp: number,
  progress: number, opts: ShapeOptions = {}
) => {
  const p = Math.min(progress, 1);
  const startX = cx - w / 2;
  const points = Math.floor(40 * p);
  ctx.beginPath();
  for (let i = 0; i <= points; i++) {
    const t = i / 40;
    const x = startX + t * w;
    const y = cy + Math.sin(t * Math.PI * 2) * amp;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = opts.stroke ?? '#fff';
  ctx.lineWidth = opts.strokeWidth ?? 4;
  ctx.lineCap = 'round';
  ctx.stroke();
};

// ---------- فهرس موحّد ----------
export const shapes = {
  circle, ellipse, rect, polygon, star, starburst, ring, semicircle, crescent, plus,
  arrow, chevron, checkmark, crossMark, heart, bolt, shield, gear,
  drop, leaf, cloud, flame,
  line, dashedLine, dotGrid, radialLines, glowOrb, wave,
};

export type ShapeName = keyof typeof shapes;
