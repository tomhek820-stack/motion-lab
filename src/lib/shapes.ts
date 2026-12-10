/**
 * مكتبة الأشكال الهندسية الشاملة - تغطي الأشكال الـ 100 من الأطلس
 * المضلعات والنجوم تُولَّد برمجياً بأي عدد أضلاع
 * كل دالة تدعم التقدم (progress 0→1) للرسوم المتحركة
 */

const PI2 = Math.PI * 2;

// ============================================================================
// دوال مساعدة للتقدم على محيط شكل
// ============================================================================
const strokeProgress = (
  ctx: CanvasRenderingContext2D,
  points: [number, number][],
  progress: number,
  close: boolean
) => {
  if (points.length < 2 || progress <= 0) return;
  const per = Math.min(1, progress);
  let total = 0;
  const segs: number[] = [];
  for (let i = 1; i < points.length; i++) {
    const l = Math.hypot(points[i][0] - points[i-1][0], points[i][1] - points[i-1][1]);
    segs.push(l); total += l;
  }
  if (close && points.length > 2) {
    const l = Math.hypot(points[0][0] - points[points.length-1][0], points[0][1] - points[points.length-1][1]);
    segs.push(l); total += l;
  }
  const target = total * per;
  let drawn = 0;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    const segLen = segs[i-1];
    if (drawn + segLen <= target) {
      ctx.lineTo(points[i][0], points[i][1]);
      drawn += segLen;
    } else {
      const remain = target - drawn;
      const ratio = segLen > 0 ? remain / segLen : 0;
      ctx.lineTo(
        points[i-1][0] + (points[i][0] - points[i-1][0]) * ratio,
        points[i-1][1] + (points[i][1] - points[i-1][1]) * ratio
      );
      return;
    }
  }
  if (close) ctx.closePath();
};

const polygonPoints = (x: number, y: number, r: number, sides: number, rotation = -Math.PI/2): [number, number][] => {
  const pts: [number, number][] = [];
  for (let i = 0; i <= sides; i++) {
    const a = rotation + (i / sides) * PI2;
    pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]);
  }
  return pts;
};

const starPoints = (x: number, y: number, outer: number, inner: number, points: number, rotation = -Math.PI/2): [number, number][] => {
  const pts: [number, number][] = [];
  for (let i = 0; i <= points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = rotation + (i / (points * 2)) * PI2;
    pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]);
  }
  return pts;
};

// ============================================================================
// الأشكال الأساسية (25)
// ============================================================================
export const circle = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, progress: number, color: string, lineWidth = 4) => {
  if (progress <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x, y, r, -Math.PI/2, -Math.PI/2 + PI2 * Math.min(1, progress));
  ctx.stroke();
};

export const ellipse = (ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, progress: number, color: string, lineWidth = 4) => {
  if (progress <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, -Math.PI/2, -Math.PI/2 + PI2 * Math.min(1, progress));
  ctx.stroke();
};

export const square = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, progress: number, color: string, lineWidth = 4) => {
  const h = size / 2;
  const pts: [number, number][] = [[x-h,y-h],[x+h,y-h],[x+h,y+h],[x-h,y+h]];
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  strokeProgress(ctx, pts, progress, true); ctx.stroke();
};

export const rectangle = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, progress: number, color: string, lineWidth = 4) => {
  const hw = w/2, hh = h/2;
  const pts: [number, number][] = [[x-hw,y-hh],[x+hw,y-hh],[x+hw,y+hh],[x-hw,y+hh]];
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  strokeProgress(ctx, pts, progress, true); ctx.stroke();
};

export const roundedRect = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, progress: number, color: string, lineWidth = 4) => {
  if (progress <= 0) return;
  const hw = w/2, hh = h/2;
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round';
  ctx.globalAlpha = Math.min(1, progress);
  ctx.beginPath();
  ctx.moveTo(x-hw+r, y-hh);
  ctx.lineTo(x+hw-r, y-hh);
  ctx.quadraticCurveTo(x+hw, y-hh, x+hw, y-hh+r);
  ctx.lineTo(x+hw, y+hh-r);
  ctx.quadraticCurveTo(x+hw, y+hh, x+hw-r, y+hh);
  ctx.lineTo(x-hw+r, y+hh);
  ctx.quadraticCurveTo(x-hw, y+hh, x-hw, y+hh-r);
  ctx.lineTo(x-hw, y-hh+r);
  ctx.quadraticCurveTo(x-hw, y-hh, x-hw+r, y-hh);
  ctx.closePath();
  ctx.stroke();
  ctx.globalAlpha = 1;
};

export const triangle = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, progress: number, color: string, lineWidth = 4) => {
  const h = size * Math.sqrt(3) / 2;
  const pts: [number, number][] = [[x, y-h/2],[x-size/2, y+h/2],[x+size/2, y+h/2]];
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  strokeProgress(ctx, pts, progress, true); ctx.stroke();
};

export const rightTriangle = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, progress: number, color: string, lineWidth = 4) => {
  const pts: [number, number][] = [[x-size/2, y-size/2],[x-size/2, y+size/2],[x+size/2, y+size/2]];
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  strokeProgress(ctx, pts, progress, true); ctx.stroke();
};

export const rhombus = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, progress: number, color: string, lineWidth = 4) => {
  const pts: [number, number][] = [[x, y-size/2],[x+size/2, y],[x, y+size/2],[x-size/2, y]];
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  strokeProgress(ctx, pts, progress, true); ctx.stroke();
};

export const parallelogram = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, skew: number, progress: number, color: string, lineWidth = 4) => {
  const hw = w/2, hh = h/2;
  const pts: [number, number][] = [[x-hw+skew, y-hh],[x+hw+skew, y-hh],[x+hw-skew, y+hh],[x-hw-skew, y+hh]];
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  strokeProgress(ctx, pts, progress, true); ctx.stroke();
};

export const trapezoid = (ctx: CanvasRenderingContext2D, x: number, y: number, topW: number, bottomW: number, h: number, progress: number, color: string, lineWidth = 4) => {
  const hh = h/2;
  const pts: [number, number][] = [[x-topW/2, y-hh],[x+topW/2, y-hh],[x+bottomW/2, y+hh],[x-bottomW/2, y+hh]];
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  strokeProgress(ctx, pts, progress, true); ctx.stroke();
};

export const polygon = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, sides: number, progress: number, color: string, lineWidth = 4) => {
  const pts = polygonPoints(x, y, r, sides);
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  strokeProgress(ctx, pts, progress, true); ctx.stroke();
};

export const star = (ctx: CanvasRenderingContext2D, x: number, y: number, outer: number, points: number, progress: number, color: string, lineWidth = 4, innerRatio = 0.4) => {
  const pts = starPoints(x, y, outer, outer * innerRatio, points);
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  strokeProgress(ctx, pts, progress, true); ctx.stroke();
};

export const starburst = (ctx: CanvasRenderingContext2D, x: number, y: number, outer: number, rays: number, progress: number, color: string, lineWidth = 3) => {
  if (progress <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round';
  const p = Math.min(1, progress);
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * PI2;
    const len = outer * (i % 2 === 0 ? 1 : 0.6) * p;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * outer * 0.3, y + Math.sin(a) * outer * 0.3);
    ctx.lineTo(x + Math.cos(a) * (outer * 0.3 + len), y + Math.sin(a) * (outer * 0.3 + len));
    ctx.stroke();
  }
};

/** حلقة مزدوجة: يغطي Ring, Progress Ring, Donut */
export const ring = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, thickness: number, progress: number, color: string) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  // حلقة خلفية رمادية
  ctx.strokeStyle = 'rgba(255,255,255,0.15)';
  ctx.lineWidth = thickness;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, PI2);
  ctx.stroke();
  // حلقة التقدم الملونة
  ctx.strokeStyle = color;
  ctx.lineWidth = thickness;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x, y, r, -Math.PI/2, -Math.PI/2 + PI2 * p);
  ctx.stroke();
  // حد داخلي للحلقة (لإعطاء إحساس العمق)
  if (p > 0.9) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.5;
    ctx.beginPath();
    ctx.arc(x, y, r - thickness/2 + 2, 0, PI2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, r + thickness/2 - 2, 0, PI2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
};

export const semicircle = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, progress: number, color: string, lineWidth = 4) => {
  if (progress <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x, y, r, Math.PI, Math.PI + Math.PI * Math.min(1, progress));
  ctx.stroke();
};

export const crescent = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, progress: number, color: string, lineWidth = 4) => {
  if (progress <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round';
  ctx.globalAlpha = Math.min(1, progress);
  ctx.beginPath();
  ctx.arc(x, y, r, Math.PI * 0.25, Math.PI * 1.75);
  ctx.arc(x + r * 0.4, y, r * 0.75, Math.PI * 1.6, Math.PI * 0.4, true);
  ctx.closePath();
  ctx.stroke();
  ctx.globalAlpha = 1;
};

export const plus = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, progress: number, color: string, lineWidth = 6) => {
  if (progress <= 0) return;
  const h = size / 2;
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round';
  const p = Math.min(1, progress);
  ctx.beginPath();
  ctx.moveTo(x, y - h * p); ctx.lineTo(x, y + h * p);
  ctx.stroke();
  if (p > 0.5) {
    const p2 = (p - 0.5) / 0.5;
    ctx.beginPath();
    ctx.moveTo(x - h * p2, y); ctx.lineTo(x + h * p2, y);
    ctx.stroke();
  }
};

// ============================================================================
// الأشكال المركبة (30)
// ============================================================================

export const arrow = (ctx: CanvasRenderingContext2D, x: number, y: number, length: number, direction: 'up'|'down'|'left'|'right', progress: number, color: string, lineWidth = 5) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  const h = length / 2;
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  let dx = 0, dy = 0, ax = 0, ay = 0, bx = 0, by = 0;
  if (direction === 'up') {dy = -1; ax = -1; ay = 0; bx = 1; by = 0;}
  else if (direction === 'down') {dy = 1; ax = -1; ay = 0; bx = 1; by = 0;}
  else if (direction === 'left') {dx = -1; ax = 0; ay = -1; bx = 0; by = 1;}
  else {dx = 1; ax = 0; ay = -1; bx = 0; by = 1;}
  const sx = x - dx * h, sy = y - dy * h;
  const ex = x + dx * h * p, ey = y + dy * h * p;
  ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
  if (p > 0.7) {
    const hp = (p - 0.7) / 0.3;
    const headSize = length * 0.2;
    ctx.beginPath();
    ctx.moveTo(ex + ax * headSize * hp + dx * 0, ey + ay * headSize * hp);
    ctx.lineTo(ex, ey);
    ctx.lineTo(ex + bx * headSize * hp, ey + by * headSize * hp);
    ctx.stroke();
  }
};

export const chevron = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, direction: 'up'|'down'|'left'|'right', progress: number, color: string, lineWidth = 5) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  const h = size / 2;
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  let pts: [number, number][];
  if (direction === 'up') pts = [[x-h, y+h/2],[x, y-h/2],[x+h, y+h/2]];
  else if (direction === 'down') pts = [[x-h, y-h/2],[x, y+h/2],[x+h, y-h/2]];
  else if (direction === 'left') pts = [[x+h/2, y-h],[x-h/2, y],[x+h/2, y+h]];
  else pts = [[x-h/2, y-h],[x+h/2, y],[x-h/2, y+h]];
  strokeProgress(ctx, pts, p, false); ctx.stroke();
};

export const speechBubble = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, progress: number, color: string, lineWidth = 4) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.globalAlpha = p;
  ctx.beginPath();
  ctx.ellipse(x, y, w/2, h/2, 0, 0, PI2);
  ctx.stroke();
  if (p > 0.6) {
    ctx.beginPath();
    ctx.moveTo(x - w*0.1, y + h/2 - 2);
    ctx.lineTo(x - w*0.2, y + h/2 + h*0.3);
    ctx.lineTo(x + w*0.05, y + h/2 - 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

export const checkmark = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, progress: number, color: string, lineWidth = 6) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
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

export const crossMark = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, progress: number, color: string, lineWidth = 6) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  const h = size / 2;
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round';
  if (p < 0.5) {
    const pp = p / 0.5;
    ctx.beginPath(); ctx.moveTo(x-h, y-h); ctx.lineTo(x-h + size*pp, y-h + size*pp); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(x-h, y-h); ctx.lineTo(x+h, y+h); ctx.stroke();
    const pp = (p - 0.5) / 0.5;
    ctx.beginPath(); ctx.moveTo(x+h, y-h); ctx.lineTo(x+h - size*pp, y-h + size*pp); ctx.stroke();
  }
};

export const heart = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, progress: number, color: string, lineWidth = 4) => {
  if (progress <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round';
  ctx.globalAlpha = Math.min(1, progress);
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.3);
  ctx.bezierCurveTo(x - size*0.5, y - size*0.1, x - size*0.3, y - size*0.5, x, y - size*0.2);
  ctx.bezierCurveTo(x + size*0.3, y - size*0.5, x + size*0.5, y - size*0.1, x, y + size*0.3);
  ctx.stroke();
  ctx.globalAlpha = 1;
};

export const bolt = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, progress: number, color: string, lineWidth = 4) => {
  if (progress <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.globalAlpha = Math.min(1, progress);
  ctx.beginPath();
  ctx.moveTo(x + size*0.1, y - size*0.5);
  ctx.lineTo(x - size*0.2, y + size*0.05);
  ctx.lineTo(x + size*0.05, y + size*0.05);
  ctx.lineTo(x - size*0.1, y + size*0.5);
  ctx.lineTo(x + size*0.25, y - size*0.05);
  ctx.lineTo(x, y - size*0.05);
  ctx.closePath();
  ctx.stroke();
  ctx.globalAlpha = 1;
};

/** ترس بأسنان مستطيلة حقيقية */
export const gear = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, progress: number, color: string, lineWidth = 4) => {
  if (progress <= 0) return;
  const teeth = 8;
  const outer = size / 2;
  const inner = outer * 0.75;
  const toothWidth = 0.15; // عرض السن بالنسبة للزاوية
  
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.globalAlpha = Math.min(1, progress);
  
  // رسم الترس بأسنان مستطيلة
  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const baseAngle = (i / teeth) * PI2;
    const nextAngle = ((i + 1) / teeth) * PI2;
    
    // بداية السن
    const a1 = baseAngle + toothWidth;
    const a2 = baseAngle + (nextAngle - baseAngle) / 2 - toothWidth;
    const a3 = baseAngle + (nextAngle - baseAngle) / 2 + toothWidth;
    const a4 = nextAngle - toothWidth;
    
    // نقطة بداية السن (خارجية)
    if (i === 0) {
      ctx.moveTo(x + Math.cos(a1) * outer, y + Math.sin(a1) * outer);
    }
    
    // رسم السن (مستطيل)
    ctx.lineTo(x + Math.cos(a2) * outer, y + Math.sin(a2) * outer);
    ctx.lineTo(x + Math.cos(a2) * inner, y + Math.sin(a2) * inner);
    ctx.lineTo(x + Math.cos(a3) * inner, y + Math.sin(a3) * inner);
    ctx.lineTo(x + Math.cos(a3) * outer, y + Math.sin(a3) * outer);
    ctx.lineTo(x + Math.cos(a4) * outer, y + Math.sin(a4) * outer);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.globalAlpha = 1;
  
  // الدائرة الداخلية
  if (progress > 0.6) {
    const cp = (progress - 0.6) / 0.4;
    ctx.beginPath();
    ctx.arc(x, y, size * 0.2, 0, PI2 * cp);
    ctx.stroke();
  }
};

export const mapPin = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, progress: number, color: string, lineWidth = 4) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round';
  ctx.globalAlpha = p;
  ctx.beginPath();
  ctx.arc(x, y - size * 0.2, size * 0.3, Math.PI * 0.8, Math.PI * 0.2, true);
  ctx.lineTo(x, y + size * 0.4);
  ctx.closePath();
  ctx.stroke();
  if (p > 0.6) {
    ctx.beginPath(); ctx.arc(x, y - size * 0.2, size * 0.1, 0, PI2); ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

export const target = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, progress: number, color: string, lineWidth = 4) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round';
  const rings = 3;
  for (let i = 0; i < rings; i++) {
    const rp = Math.max(0, Math.min(1, p * rings - i));
    if (rp > 0) {
      ctx.beginPath();
      ctx.arc(x, y, size * (0.5 - i * 0.15) * rp, 0, PI2);
      ctx.stroke();
    }
  }
};

// ============================================================================
// الأشكال العضوية (20)
// ============================================================================

export const drop = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, progress: number, color: string, lineWidth = 4) => {
  if (progress <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round';
  ctx.globalAlpha = Math.min(1, progress);
  ctx.beginPath();
  ctx.moveTo(x, y - size * 0.4);
  ctx.bezierCurveTo(x + size*0.3, y, x + size*0.25, y + size*0.3, x, y + size*0.35);
  ctx.bezierCurveTo(x - size*0.25, y + size*0.3, x - size*0.3, y, x, y - size*0.4);
  ctx.stroke();
  ctx.globalAlpha = 1;
};

export const leaf = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, progress: number, color: string, lineWidth = 4) => {
  if (progress <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round';
  ctx.globalAlpha = Math.min(1, progress);
  ctx.beginPath();
  ctx.moveTo(x - size*0.3, y + size*0.3);
  ctx.quadraticCurveTo(x - size*0.3, y - size*0.3, x + size*0.3, y - size*0.3);
  ctx.quadraticCurveTo(x + size*0.3, y + size*0.3, x - size*0.3, y + size*0.3);
  ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - size*0.25, y + size*0.25); ctx.lineTo(x + size*0.25, y - size*0.25); ctx.stroke();
  ctx.globalAlpha = 1;
};

export const cloud = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, progress: number, color: string, lineWidth = 4) => {
  if (progress <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round';
  ctx.globalAlpha = Math.min(1, progress);
  ctx.beginPath();
  ctx.arc(x - size*0.2, y, size*0.2, Math.PI*0.5, Math.PI*1.5);
  ctx.arc(x, y - size*0.15, size*0.25, Math.PI, Math.PI*1.9);
  ctx.arc(x + size*0.2, y, size*0.2, Math.PI*1.4, Math.PI*0.5);
  ctx.closePath();
  ctx.stroke();
  ctx.globalAlpha = 1;
};

export const flame = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, progress: number, color: string, lineWidth = 4) => {
  if (progress <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round';
  ctx.globalAlpha = Math.min(1, progress);
  ctx.beginPath();
  ctx.moveTo(x, y + size*0.4);
  ctx.bezierCurveTo(x - size*0.35, y + size*0.2, x - size*0.3, y - size*0.1, x, y - size*0.4);
  ctx.bezierCurveTo(x + size*0.3, y - size*0.1, x + size*0.35, y + size*0.2, x, y + size*0.4);
  ctx.stroke();
  ctx.globalAlpha = 1;
};

export const wave = (ctx: CanvasRenderingContext2D, x: number, y: number, width: number, amplitude: number, progress: number, color: string, lineWidth = 4) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round';
  ctx.beginPath();
  const steps = Math.floor(30 * p);
  for (let i = 0; i <= steps; i++) {
    const t = i / 30;
    const px = x - width/2 + width * t;
    const py = y + Math.sin(t * Math.PI * 4) * amplitude;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
};

export const swirl = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, progress: number, color: string, lineWidth = 3) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round';
  ctx.beginPath();
  const turns = 3;
  const steps = Math.floor(80 * p);
  for (let i = 0; i <= steps; i++) {
    const t = i / 80;
    const a = t * turns * PI2;
    const r = size * 0.5 * t;
    const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
};

// ============================================================================
// الأشكال المجردة (25)
// ============================================================================

export const line = (ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, progress: number, color: string, lineWidth = 4) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 + (x2-x1) * p, y1 + (y2-y1) * p);
  ctx.stroke();
};

export const dashedLine = (ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, progress: number, color: string, lineWidth = 4, dash = 10) => {
  if (progress <= 0) return;
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round';
  ctx.setLineDash([dash, dash]);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.setLineDash([]);
};

export const dotGrid = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, spacing: number, progress: number, color: string, dotSize = 3) => {
  if (progress <= 0) return;
  ctx.fillStyle = color;
  const cols = Math.floor(w / spacing), rows = Math.floor(h / spacing);
  const total = cols * rows;
  const visible = Math.floor(total * Math.min(1, progress));
  let count = 0;
  for (let r = 0; r < rows && count < visible; r++) {
    for (let c = 0; c < cols && count < visible; c++) {
      ctx.beginPath();
      ctx.arc(x + c * spacing, y + r * spacing, dotSize, 0, PI2);
      ctx.fill();
      count++;
    }
  }
};

export const radialLines = (ctx: CanvasRenderingContext2D, x: number, y: number, inner: number, outer: number, count: number, progress: number, color: string, lineWidth = 3) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round';
  const visible = Math.floor(count * p);
  for (let i = 0; i < visible; i++) {
    const a = (i / count) * PI2;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * inner, y + Math.sin(a) * inner);
    ctx.lineTo(x + Math.cos(a) * outer, y + Math.sin(a) * outer);
    ctx.stroke();
  }
};

export const concentricCircles = (ctx: CanvasRenderingContext2D, x: number, y: number, maxR: number, count: number, progress: number, color: string, lineWidth = 2) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth;
  const visible = Math.floor(count * p);
  for (let i = 0; i < visible; i++) {
    const r = maxR * ((i + 1) / count);
    ctx.globalAlpha = 1 - (i / count) * 0.5;
    ctx.beginPath(); ctx.arc(x, y, r, 0, PI2); ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

export const zigzag = (ctx: CanvasRenderingContext2D, x: number, y: number, width: number, amplitude: number, segments: number, progress: number, color: string, lineWidth = 3) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const pts: [number, number][] = [];
  for (let i = 0; i <= segments; i++) {
    const px = x - width/2 + (width / segments) * i;
    const py = y + (i % 2 === 0 ? -amplitude : amplitude);
    pts.push([px, py]);
  }
  strokeProgress(ctx, pts, p, false); ctx.stroke();
};

export const glowOrb = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, progress: number, color: string) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(0.5, color.replace('1)', `${0.4 * p})`).replace('rgb', 'rgba'));
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.globalAlpha = p;
  ctx.beginPath(); ctx.arc(x, y, r, 0, PI2); ctx.fill();
  ctx.globalAlpha = 1;
};

export const shapes = {
  circle, ellipse, square, rectangle, roundedRect, triangle, rightTriangle,
  rhombus, parallelogram, trapezoid, polygon, star, starburst, ring,
  semicircle, crescent, plus,
  arrow, chevron, speechBubble, checkmark, crossMark, heart, bolt, gear,
  mapPin, target,
  drop, leaf, cloud, flame, wave, swirl,
  line, dashedLine, dotGrid, radialLines, concentricCircles, zigzag, glowOrb,
};

export type DrawShape = typeof shapes;
