/**
 * محرك الحركة الشامل — من القسم الأول في أطلس الموشن جرافك
 * الفئات الست: دخول (50) / خروج (20) / انتقالات (50) / مستمرة (20) / ضربات (50) / نصوص (50)
 *
 * كل حركة دالة تأخذ t (التقدم بعد تطبيق المنحنى) وتعيد Transform.
 * تُركَّب مع منحنيات التسارع من `easings.ts` للتحكم الكامل في السرعة.
 */

import {EasingName, ease} from './easings';

// ============================================================================
// نوع التحول الناتج عن أي حركة
// ============================================================================
export interface Transform {
  x: number;        // إزاحة أفقية (بكسل أو نسبة)
  y: number;        // إزاحة رأسية
  scaleX: number;
  scaleY: number;
  rotation: number; // بالراديان
  opacity: number;  // 0..1
  blur: number;     // تمويه (بكسل)
}

/** تحويل محايد (لا حركة) */
export const identity = (): Transform => ({
  x: 0, y: 0, scaleX: 1, scaleY: 1, rotation: 0, opacity: 1, blur: 0,
});

/** دمج تحويلين (للتركيب) */
export const merge = (a: Transform, b: Transform): Transform => ({
  x: a.x + b.x,
  y: a.y + b.y,
  scaleX: a.scaleX * b.scaleX,
  scaleY: a.scaleY * b.scaleY,
  rotation: a.rotation + b.rotation,
  opacity: a.opacity * b.opacity,
  blur: a.blur + b.blur,
});

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// ============================================================================
// 1) حركات الدخول (50 من الأطلس — مبنية كدوال مرنة)
// ============================================================================

/** 1. ظهور تدريجي / Fade In */
export const fadeIn = (t: number): Transform => ({...identity(), opacity: clamp01(t)});

/** 2-6. انزلاق من اتجاه / Slide In (يسار/يمين/أعلى/أسفل/قطري) */
export const slideIn = (
  t: number,
  dir: 'left'|'right'|'top'|'bottom'|'diagonal',
  distance = 100
): Transform => {
  const p = clamp01(t);
  const inv = 1 - p;
  let x = 0, y = 0;
  if (dir === 'left') x = -distance * inv;
  else if (dir === 'right') x = distance * inv;
  else if (dir === 'top') y = -distance * inv;
  else if (dir === 'bottom') y = distance * inv;
  else { x = -distance * inv; y = -distance * inv; }
  return {...identity(), opacity: p, x, y};
};

/** 7. قفز وارتداد / Bounce In (طبّق منحنى bounceOut على t قبل الاستدعاء) */
export const bounceIn = (t: number, dropDistance = 200): Transform => ({
  ...identity(),
  opacity: clamp01(t * 3),
  y: -dropDistance * (1 - t),
  // ضغط وتمدد عند الارتطام (مبدأ 1: الضغط والتمدد)
  scaleY: t > 0.55 && t < 0.65 ? 0.85 : 1,
  scaleX: t > 0.55 && t < 0.65 ? 1.15 : 1,
});

/** 8. دوران أثناء الدخول / Spin In */
export const spinIn = (t: number, turns = 1): Transform => ({
  ...identity(),
  opacity: clamp01(t * 2),
  rotation: (1 - t) * turns * Math.PI * 2,
  scaleX: t,
  scaleY: t,
});

/** 9. تكبير من الصفر / Zoom In */
export const zoomIn = (t: number): Transform => ({
  ...identity(),
  opacity: clamp01(t * 2),
  scaleX: t,
  scaleY: t,
});

/** 10. تكبير مع ارتداد / Pop In (طبّق easeOutBack على t) */
export const popIn = (t: number): Transform => ({
  ...identity(),
  opacity: clamp01(t * 3),
  scaleX: Math.max(0.01, t),
  scaleY: Math.max(0.01, t),
});

/** 11. تصغير من حجم كبير / Scale Down In */
export const scaleDownIn = (t: number, from = 2): Transform => ({
  ...identity(),
  opacity: clamp01(t * 2),
  scaleX: from + (1 - from) * t,
  scaleY: from + (1 - from) * t,
});

/** 17-18. تمدد / Stretch In X أو Y */
export const stretchIn = (t: number, axis: 'x'|'y'): Transform => {
  const tr = {...identity(), opacity: clamp01(t * 2)};
  if (axis === 'x') tr.scaleX = Math.max(0.01, t);
  else tr.scaleY = Math.max(0.01, t);
  return tr;
};

/** 21-22. قلب ثلاثي الأبعاد / Flip In X أو Y (محاكاة عبر تقليص محور) */
export const flipIn = (t: number, axis: 'x'|'y'): Transform => {
  const tr = {...identity(), opacity: clamp01(t * 2)};
  const angle = (1 - t) * Math.PI / 2;
  if (axis === 'x') tr.scaleX = Math.max(0.01, Math.cos(angle));
  else tr.scaleY = Math.max(0.01, Math.cos(angle));
  return tr;
};

/** 33. دخول من الضبابية / Blur In */
export const blurIn = (t: number, maxBlur = 20): Transform => ({
  ...identity(),
  opacity: clamp01(t),
  blur: maxBlur * (1 - t),
});

/** 26. مرونة المطاط / Elastic In (طبّق elasticOut على t) */
export const elasticIn = (t: number): Transform => ({
  ...identity(),
  opacity: clamp01(t * 3),
  scaleX: Math.max(0.01, t),
  scaleY: Math.max(0.01, t),
});

/** 24. سقوط ثقيل / Drop In (طبّق easeIn على النصف الأول، ثم bounce) */
export const dropIn = (t: number, height = 300): Transform => ({
  ...identity(),
  opacity: clamp01(t * 4),
  y: -height * (1 - t),
  scaleY: t > 0.7 && t < 0.8 ? 0.8 : 1,
  scaleX: t > 0.7 && t < 0.8 ? 1.2 : 1,
});

/** 25. صعود عائم / Float Up In */
export const floatUpIn = (t: number, distance = 60): Transform => ({
  ...identity(),
  opacity: clamp01(t),
  y: distance * (1 - t),
});

// ============================================================================
// 2) حركات الخروج (20 من الأطلس)
// ============================================================================

/** 1. تلاشٍ تدريجي / Fade Out */
export const fadeOut = (t: number): Transform => ({...identity(), opacity: 1 - clamp01(t)});

/** 2. انزلاق للخارج / Slide Out */
export const slideOut = (
  t: number,
  dir: 'left'|'right'|'top'|'bottom',
  distance = 100
): Transform => {
  const p = clamp01(t);
  let x = 0, y = 0;
  if (dir === 'left') x = -distance * p;
  else if (dir === 'right') x = distance * p;
  else if (dir === 'top') y = -distance * p;
  else y = distance * p;
  return {...identity(), opacity: 1 - p, x, y};
};

/** 3. انكماش / Shrink */
export const shrinkOut = (t: number): Transform => ({
  ...identity(),
  opacity: 1 - clamp01(t),
  scaleX: Math.max(0.01, 1 - t),
  scaleY: Math.max(0.01, 1 - t),
});

/** 4. تكبير وتلاشٍ / Zoom Out Fade */
export const zoomOutFade = (t: number): Transform => ({
  ...identity(),
  opacity: 1 - clamp01(t),
  scaleX: 1 + t,
  scaleY: 1 + t,
});

/** 9. سقوط / Fall Out */
export const fallOut = (t: number, distance = 300): Transform => ({
  ...identity(),
  opacity: 1 - clamp01(t * t),
  y: distance * t,
  rotation: t * 0.2,
});

/** 6. ذوبان / Melt Out */
export const meltOut = (t: number): Transform => ({
  ...identity(),
  opacity: 1 - clamp01(t),
  y: 40 * t,
  scaleY: 1 - t * 0.3,
  blur: t * 6,
});

/** 8. تبخّر / Evaporate */
export const evaporate = (t: number): Transform => ({
  ...identity(),
  opacity: 1 - clamp01(t),
  y: -60 * t,
  blur: t * 8,
});

// ============================================================================
// 3) حركات الانتقال بين المشاهد (50 من الأطلس)
// تُطبَّق على مستوى المشهد كاملاً. هذه دوال تُعيد قيمة/معاملات الانتقال.
// ============================================================================

/** 2. ذوبان متقاطع / Cross Dissolve — يعيد شفافية المشهد */
export const crossDissolve = (t: number, direction: 'in'|'out'): number =>
  direction === 'in' ? clamp01(t) : 1 - clamp01(t);

/** 5-9. مسح / Wipe — يعيد موضع حافة المسح (0..1 من العرض) */
export const wipe = (t: number): number => clamp01(t);

/** 11. قزحية / Iris — يعيد نصف قطر الدائرة الكاشفة (نسبة من قطر المشهد) */
export const iris = (t: number, direction: 'in'|'out'): number =>
  direction === 'in' ? clamp01(t) : 1 - clamp01(t);

/** 18-19. زوم انتقالي / Zoom Transition — يضيف تحوّلاً للمشهد */
export const zoomTransition = (t: number, direction: 'in'|'out'): Transform => {
  const p = clamp01(t);
  if (direction === 'in') {
    return {...identity(), scaleX: 1 + p * 3, scaleY: 1 + p * 3, opacity: 1};
  }
  return {...identity(), scaleX: Math.max(0.01, 1 - p * 0.9), scaleY: Math.max(0.01, 1 - p * 0.9), opacity: 1 - p};
};

/** 21. دوران انتقالي / Spin Transition */
export const spinTransition = (t: number): Transform => ({
  ...identity(),
  rotation: t * Math.PI * 2,
  scaleX: 1 + Math.sin(t * Math.PI) * 0.3,
  scaleY: 1 + Math.sin(t * Math.PI) * 0.3,
});

// ============================================================================
// 4) حركات مستمرة وإيقاعية (20 من الأطلس)
// هذه تأخذ `frame` المطلق أو زمنًا مستمرًا لأنها لا تنتهي.
// ============================================================================

/** 1. نبض / Pulse */
export const pulse = (time: number, speed = 0.1, intensity = 0.08): Transform => {
  const s = 1 + Math.sin(time * speed) * intensity;
  return {...identity(), scaleX: s, scaleY: s};
};

/** 2. اهتزاز / Shake — يحتاج بذرة عشوائية ثابتة، نمرر قيمة عشوائية */
export const shake = (time: number, intensity = 4, randX: number, randY: number): Transform => ({
  ...identity(),
  x: (randX - 0.5) * 2 * intensity,
  y: (randY - 0.5) * 2 * intensity,
});

/** 3. طفو / Float */
export const float = (time: number, speed = 0.05, amplitude = 10): Transform => ({
  ...identity(),
  y: Math.sin(time * speed) * amplitude,
});

/** 4. دوران مستمر / Continuous Rotation */
export const continuousRotation = (time: number, speed = 0.02): Transform => ({
  ...identity(),
  rotation: time * speed,
});

/** 5. تموّج / Wave — يضيف إزاحة رأسية دورية */
export const wave = (time: number, speed = 0.1, amplitude = 5): Transform => ({
  ...identity(),
  y: Math.sin(time * speed) * amplitude,
  rotation: Math.sin(time * speed * 0.5) * 0.03,
});

/** 6. تنفس / Breath */
export const breath = (time: number, speed = 0.02): Transform => ({
  ...identity(),
  scaleX: 1 + Math.sin(time * speed) * 0.03,
  scaleY: 1 + Math.sin(time * speed) * 0.03,
  opacity: 0.85 + Math.sin(time * speed) * 0.15,
});

/** 10. أرجحة بندول / Swing */
export const swing = (time: number, speed = 0.06, amplitude = 0.15): Transform => ({
  ...identity(),
  rotation: Math.sin(time * speed) * amplitude,
});

/** 12. مدار / Orbit — عنصر يدور حول مركز */
export const orbit = (time: number, radius: number, speed = 0.02): Transform => {
  const a = time * speed;
  return {...identity(), x: Math.cos(a) * radius, y: Math.sin(a) * radius};
};

// ============================================================================
// 5) حركات الضرب والتأثير اللحظي (50 من الأطلس)
// ============================================================================

/** 1. نبضة قوية / Pop (طبّق easeOutBack على t) */
export const pop = (t: number): Transform => ({
  ...identity(),
  scaleX: Math.max(0.01, t),
  scaleY: Math.max(0.01, t),
});

/** 2. صدمة موجية / Shockwave — يعيد نصف قطر الحلقة المتسعة */
export const shockwave = (t: number, maxRadius = 200): {radius: number; opacity: number; width: number} => {
  const p = clamp01(t);
  return {
    radius: maxRadius * (1 - Math.pow(1 - p, 3)),
    opacity: 1 - p,
    width: 8 * (1 - p),
  };
};

/** 4. وميض أبيض / Flash — يعيد شدة الوميض (0..1) */
export const flash = (t: number, intensity = 1): number =>
  Math.max(0, 1 - t * 3) * intensity;

/** 9. زوم لكمة / Punch Zoom */
export const punchZoom = (t: number, amount = 1.12): Transform => {
  const p = clamp01(t);
  const s = 1 + (amount - 1) * Math.sin(p * Math.PI);
  return {...identity(), scaleX: s, scaleY: s};
};

/** 16. ختم / Stamp (طبّق مزيج easeIn ثم bounce على t) */
export const stamp = (t: number, dropHeight = 200): Transform => {
  const fall = clamp01(t / 0.5);
  const bounce = t > 0.5 ? clamp01((t - 0.5) / 0.5) : 0;
  const y = -dropHeight * (1 - fall) + (t > 0.5 ? -10 * (1 - bounce) : 0);
  const squash = t > 0.45 && t < 0.6 ? 0.8 : 1;
  return {...identity(), opacity: clamp01(t * 3), y, scaleY: squash, scaleX: 2 - squash};
};

/** 7. ارتداد مرن / Elastic Snap (طبّق elasticOut على t) */
export const elasticSnap = (t: number): Transform => ({
  ...identity(),
  scaleX: Math.max(0.01, t),
  scaleY: Math.max(0.01, t),
});

// ============================================================================
// 6) حركات النصوص (50 من الأطلس)
// ============================================================================

/** حساب تأخير تتابع / Stagger (مبدأ: فارق 40-100ms بين العناصر) */
export const staggerDelay = (index: number, gapFrames = 3): number => index * gapFrames;

/** 1-2. كلمة كلمة / حرف حرف — يضيف تحولاً لكل عنصر نصي */
export const textElement = (
  localT: number,
  style: 'rise'|'pop'|'fade'|'bounce',
): Transform => {
  const t = clamp01(localT);
  if (style === 'rise') return slideIn(t, 'bottom', 40);
  if (style === 'pop') return popIn(t);
  if (style === 'fade') return fadeIn(t);
  if (style === 'bounce') return bounceIn(t, 60);
  return fadeIn(t);
};

/** 8. آلة كاتبة / Typewriter — يعيد عدد الحروف الظاهرة */
export const typewriter = (elapsedFrames: number, charsPerFrame = 0.5, totalChars: number): number =>
  Math.min(totalChars, Math.floor(Math.max(0, elapsedFrames) * charsPerFrame));

/** 37. عداد أرقام / Counter Roll — يعيد القيمة الحالية */
export const counterRoll = (
  t: number,
  from: number,
  to: number,
): number => from + (to - from) * clamp01(t);

/** 13. نص موجي / Wave Text — يضيف إزاحة رأسية لكل حرف */
export const waveText = (time: number, charIndex: number, speed = 0.15, amplitude = 8): number =>
  Math.sin(time * speed + charIndex * 0.5) * amplitude;

// ============================================================================
// فهرس موحّد للحركات الجاهزة بالاسم
// ============================================================================
export type MotionPreset =
  | 'fadeIn' | 'slideInLeft' | 'slideInRight' | 'slideInTop' | 'slideInBottom'
  | 'zoomIn' | 'popIn' | 'bounceIn' | 'spinIn' | 'elasticIn'
  | 'flipInX' | 'flipInY' | 'stretchInX' | 'blurIn'
  | 'fadeOut' | 'slideOutLeft' | 'slideOutRight' | 'shrinkOut' | 'fallOut'
  | 'pulse' | 'float' | 'breath' | 'wave' | 'swing' | 'pop';

/** تطبيق حركة جاهزة بالاسم على تقدم معيّن */
export const applyMotion = (preset: MotionPreset, t: number, time = 0): Transform => {
  switch (preset) {
    case 'fadeIn': return fadeIn(t);
    case 'slideInLeft': return slideIn(t, 'left');
    case 'slideInRight': return slideIn(t, 'right');
    case 'slideInTop': return slideIn(t, 'top');
    case 'slideInBottom': return slideIn(t, 'bottom');
    case 'zoomIn': return zoomIn(t);
    case 'popIn': return popIn(t);
    case 'bounceIn': return bounceIn(t);
    case 'spinIn': return spinIn(t);
    case 'elasticIn': return elasticIn(t);
    case 'flipInX': return flipIn(t, 'x');
    case 'flipInY': return flipIn(t, 'y');
    case 'stretchInX': return stretchIn(t, 'x');
    case 'blurIn': return blurIn(t);
    case 'fadeOut': return fadeOut(t);
    case 'slideOutLeft': return slideOut(t, 'left');
    case 'slideOutRight': return slideOut(t, 'right');
    case 'shrinkOut': return shrinkOut(t);
    case 'fallOut': return fallOut(t);
    case 'pulse': return pulse(time);
    case 'float': return float(time);
    case 'breath': return breath(time);
    case 'wave': return wave(time);
    case 'swing': return swing(time);
    case 'pop': return pop(t);
    default: return identity();
  }
};
