/**
 * مكتبة الأشكال الهندسية الشاملة
 * كل دالة ترسم الشكل مع دعم التقدم (progress 0→1) للرسوم المتحركة
 * 
 * الاستخدام:
 * drawShape.circle(ctx, x, y, radius, progress, color);
 * drawShape.arrow(ctx, x, y, width, height, progress, color);
 */

export type ShapeName = 
  | 'circle' | 'ellipse' | 'square' | 'rectangle' | 'roundedRect'
  | 'triangle' | 'rightTriangle' | 'diamond' | 'parallelogram' | 'trapezoid'
  | 'pentagon' | 'hexagon' | 'heptagon' | 'octagon' | 'decagon'
  | 'star4' | 'star5' | 'star6' | 'star8' | 'starburst'
  | 'ring' | 'semicircle' | 'quarterCircle' | 'crescent' | 'plus'
  | 'arrow' | 'doubleArrow' | 'curvedArrow' | 'circularArrow' | 'chevron'
  | 'speechBubble' | 'ribbon' | 'label' | 'badge' | 'shield'
  | 'checkmark' | 'crossMark' | 'heart' | 'bolt' | 'target'
  | 'progressRing' | 'gear';

const PI2 = Math.PI * 2;

/**
 * رسم دائرة مع تقدم
 */
export const circle = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, r: number,
  progress: number, color: string, lineWidth = 4
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + PI2 * p);
  ctx.stroke();
};

/**
 * رسم بيضاوي
 */
export const ellipse = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, rx: number, ry: number,
  progress: number, color: string, lineWidth = 4
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, -Math.PI / 2, -Math.PI / 2 + PI2 * p);
  ctx.stroke();
};

/**
 * رسم مربع
 */
export const square = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, size: number,
  progress: number, color: string, lineWidth = 4
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  const per = size * 4;
  const len = per * p;
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x - size / 2, y - size / 2);
  
  const corners = [
    [x + size / 2, y - size / 2],
    [x + size / 2, y + size / 2],
    [x - size / 2, y + size / 2],
    [x - size / 2, y - size / 2],
  ];
  
  let drawn = 0;
  let px = x - size / 2, py = y - size / 2;
  for (const [nx, ny] of corners) {
    const segLen = Math.hypot(nx - px, ny - py);
    if (drawn + segLen <= len) {
      ctx.lineTo(nx, ny);
      drawn += segLen;
    } else {
      const remain = len - drawn;
      const ratio = remain / segLen;
      ctx.lineTo(px + (nx - px) * ratio, py + (ny - py) * ratio);
      break;
    }
    px = nx; py = ny;
  }
  ctx.stroke();
};

/**
 * رسم مستطيل
 */
export const rectangle = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number,
  progress: number, color: string, lineWidth = 4
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  const per = 2 * (w + h);
  const len = per * p;
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y - h / 2);
  
  const corners = [
    [x + w / 2, y - h / 2],
    [x + w / 2, y + h / 2],
    [x - w / 2, y + h / 2],
    [x - w / 2, y - h / 2],
  ];
  
  let drawn = 0;
  let px = x - w / 2, py = y - h / 2;
  for (const [nx, ny] of corners) {
    const segLen = Math.hypot(nx - px, ny - py);
    if (drawn + segLen <= len) {
      ctx.lineTo(nx, ny);
      drawn += segLen;
    } else {
      const remain = len - drawn;
      const ratio = remain / segLen;
      ctx.lineTo(px + (nx - px) * ratio, py + (ny - py) * ratio);
      break;
    }
    px = nx; py = ny;
  }
  ctx.stroke();
};

/**
 * رسم مستطيل مدور الزوايا
 */
export const roundedRect = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number, r: number,
  progress: number, color: string, lineWidth = 4
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - w / 2 + r, y - h / 2);
  ctx.lineTo(x + w / 2 - r, y - h / 2);
  ctx.quadraticCurveTo(x + w / 2, y - h / 2, x + w / 2, y - h / 2 + r);
  ctx.lineTo(x + w / 2, y + h / 2 - r);
  ctx.quadraticCurveTo(x + w / 2, y + h / 2, x + w / 2 - r, y + h / 2);
  ctx.lineTo(x - w / 2 + r, y + h / 2);
  ctx.quadraticCurveTo(x - w / 2, y + h / 2, x - w / 2, y + h / 2 - r);
  ctx.lineTo(x - w / 2, y - h / 2 + r);
  ctx.quadraticCurveTo(x - w / 2, y - h / 2, x - w / 2 + r, y - h / 2);
  ctx.closePath();
  ctx.globalAlpha = p;
  ctx.stroke();
  ctx.globalAlpha = 1;
};

/**
 * رسم مثلث
 */
export const triangle = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, size: number,
  progress: number, color: string, lineWidth = 4
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  const h = size * Math.sqrt(3) / 2;
  const vertices = [
    [x, y - h / 2],
    [x - size / 2, y + h / 2],
    [x + size / 2, y + h / 2],
    [x, y - h / 2],
  ];
  
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  
  const per = size * 3;
  const len = per * p;
  let drawn = 0;
  
  ctx.beginPath();
  ctx.moveTo(vertices[0][0], vertices[0][1]);
  
  for (let i = 1; i < vertices.length; i++) {
    const [px, py] = vertices[i - 1];
    const [nx, ny] = vertices[i];
    const segLen = Math.hypot(nx - px, ny - py);
    if (drawn + segLen <= len) {
      ctx.lineTo(nx, ny);
      drawn += segLen;
    } else {
      const remain = len - drawn;
      const ratio = remain / segLen;
      ctx.lineTo(px + (nx - px) * ratio, py + (ny - py) * ratio);
      break;
    }
  }
  ctx.stroke();
};

/**
 * رسم نجمة خماسية
 */
export const star5 = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, size: number,
  progress: number, color: string, lineWidth = 4
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  const outer = size / 2;
  const inner = outer * 0.382;
  
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  
  for (let i = 0; i <= 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const angle = (i / 10) * PI2 - Math.PI / 2;
    const px = x + Math.cos(angle) * r;
    const py = y + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  
  ctx.globalAlpha = p;
  ctx.stroke();
  ctx.globalAlpha = 1;
};

/**
 * رسم سداسي
 */
export const hexagon = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, size: number,
  progress: number, color: string, lineWidth = 4
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  
  for (let i = 0; i <= 6; i++) {
    const angle = (i / 6) * PI2 - Math.PI / 2;
    const px = x + Math.cos(angle) * size / 2;
    const py = y + Math.sin(angle) * size / 2;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  
  ctx.globalAlpha = p;
  ctx.stroke();
  ctx.globalAlpha = 1;
};

/**
 * رسم سهم
 */
export const arrow = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number,
  progress: number, color: string, lineWidth = 4
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  
  const shaftLen = w * 0.6;
  const headSize = h * 0.4;
  
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y);
  ctx.lineTo(x - w / 2 + shaftLen * p, y);
  ctx.stroke();
  
  if (p > 0.6) {
    const headP = (p - 0.6) / 0.4;
    ctx.beginPath();
    ctx.moveTo(x + w / 2 - headSize, y - headSize);
    ctx.lineTo(x + w / 2 - headSize + headSize * headP, y);
    ctx.lineTo(x + w / 2 - headSize, y + headSize);
    ctx.stroke();
  }
};

/**
 * رسم علامة صح
 */
export const checkmark = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, size: number,
  progress: number, color: string, lineWidth = 6
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  
  ctx.beginPath();
  ctx.moveTo(x - size * 0.35, y);
  if (p < 0.4) {
    const pp = p / 0.4;
    ctx.lineTo(x - size * 0.35 + size * 0.25 * pp, y + size * 0.25 * pp);
  } else {
    ctx.lineTo(x - size * 0.1, y + size * 0.25);
    const pp = (p - 0.4) / 0.6;
    ctx.lineTo(x - size * 0.1 + size * 0.45 * pp, y + size * 0.25 - size * 0.5 * pp);
  }
  ctx.stroke();
};

/**
 * رسم علامة خطأ
 */
export const crossMark = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, size: number,
  progress: number, color: string, lineWidth = 6
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  
  const half = size / 2;
  if (p < 0.5) {
    const pp = p / 0.5;
    ctx.beginPath();
    ctx.moveTo(x - half, y - half);
    ctx.lineTo(x - half + size * pp, y - half + size * pp);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(x - half, y - half);
    ctx.lineTo(x + half, y + half);
    ctx.stroke();
    
    const pp = (p - 0.5) / 0.5;
    ctx.beginPath();
    ctx.moveTo(x + half, y - half);
    ctx.lineTo(x + half - size * pp, y - half + size * pp);
    ctx.stroke();
  }
};

/**
 * رسم قلب
 */
export const heart = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, size: number,
  progress: number, color: string, lineWidth = 4
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.beginPath();
  
  ctx.moveTo(x, y + size * 0.3);
  ctx.bezierCurveTo(
    x - size * 0.5, y - size * 0.1,
    x - size * 0.3, y - size * 0.5,
    x, y - size * 0.2
  );
  ctx.bezierCurveTo(
    x + size * 0.3, y - size * 0.5,
    x + size * 0.5, y - size * 0.1,
    x, y + size * 0.3
  );
  
  ctx.globalAlpha = p;
  ctx.stroke();
  ctx.globalAlpha = 1;
};

/**
 * رسم صاعقة
 */
export const bolt = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, size: number,
  progress: number, color: string, lineWidth = 4
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  
  ctx.moveTo(x + size * 0.1, y - size * 0.5);
  ctx.lineTo(x - size * 0.2, y + size * 0.05);
  ctx.lineTo(x + size * 0.05, y + size * 0.05);
  ctx.lineTo(x - size * 0.1, y + size * 0.5);
  ctx.lineTo(x + size * 0.25, y - size * 0.05);
  ctx.lineTo(x, y - size * 0.05);
  ctx.closePath();
  
  ctx.globalAlpha = p;
  ctx.stroke();
  ctx.globalAlpha = 1;
};

/**
 * رسم ترس
 */
export const gear = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, size: number,
  progress: number, color: string, lineWidth = 4
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  const teeth = 8;
  const outer = size / 2;
  const inner = outer * 0.7;
  
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.beginPath();
  
  for (let i = 0; i <= teeth * 2; i++) {
    const angle = (i / (teeth * 2)) * PI2;
    const r = i % 2 === 0 ? outer : inner;
    const px = x + Math.cos(angle) * r;
    const py = y + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  
  ctx.globalAlpha = p;
  ctx.stroke();
  ctx.globalAlpha = 1;
  
  if (p > 0.6) {
    const cp = (p - 0.6) / 0.4;
    ctx.beginPath();
    ctx.arc(x, y, size * 0.2, 0, PI2 * cp);
    ctx.stroke();
  }
};

/**
 * رسم حلقة تقدم
 */
export const progressRing = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, r: number,
  progress: number, color: string, lineWidth = 8
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  
  // خلفية
  ctx.strokeStyle = 'rgba(255,255,255,0.1)';
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, PI2);
  ctx.stroke();
  
  // التقدم
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + PI2 * p);
  ctx.stroke();
};

/**
 * تصدير جميع الدوال
 */
export const shapes = {
  circle,
  ellipse,
  square,
  rectangle,
  roundedRect,
  triangle,
  star5,
  hexagon,
  arrow,
  checkmark,
  crossMark,
  heart,
  bolt,
  gear,
  progressRing,
};

export type DrawShape = typeof shapes;
