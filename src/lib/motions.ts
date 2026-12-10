/**
 * محرك الحركة الشامل (Motion Engine)
 * ينفذ الفئات الست من أطلس الموشن جرافك عبر نظام معلمات مرن:
 * دخول (50) - خروج (20) - انتقالات (50) - مستمرة (20) - ضربات (50) - نصوص (50)
 *
 * كل حركة تُطبَّق كدالة تحول (Transform) يمكن تركيبها على أي عنصر.
 */

import {interpolate, spring, random} from 'remotion';
import {
  EasingName, applyEasing, linear,
  easeOutCubic, easeOutQuart, easeOutExpo, easeOutBack, easeOutBounce, easeOutElastic,
  easeInCubic, easeInQuad, easeInBack, easeInExpo,
  easeInOutCubic, easeInOutSine, easeInOutQuad,
} from './easings';

// ============================================================================
// نوع التحول الناتج عن أي حركة
// ============================================================================
export interface Transform {
  opacity: number;
  x: number;
  y: number;
  scaleX: number;
  scaleY: number;
  rotation: number; // بالراديان
  blur: number;
}

export const identityTransform = (): Transform => ({
  opacity: 1, x: 0, y: 0, scaleX: 1, scaleY: 1, rotation: 0, blur: 0,
});

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// ============================================================================
// دوال أساسية مرنة (تغطي عدة حركات عبر المعلمات)
// ============================================================================

/** انزلاق من اتجاه: يغطي Slide In Left/Right/Top/Bottom/Diagonal */
export const slideIn = (
  t: number,
  direction: 'left'|'right'|'top'|'bottom'|'diagonal',
  distance = 200,
  easing: EasingName = 'easeOutCubic'
): Transform => {
  const p = applyEasing(clamp01(t), easing);
  const inv = 1 - p;
  let x = 0, y = 0;
  if (direction === 'left') x = -distance * inv;
  else if (direction === 'right') x = distance * inv;
  else if (direction === 'top') y = -distance * inv;
  else if (direction === 'bottom') y = distance * inv;
  else { x = -distance * inv; y = -distance * inv; }
  return {...identityTransform(), opacity: p, x, y};
};

/** تكبير/تصغير: يغطي Zoom In, Pop In, Scale Down In, Dot Expand */
export const scaleIn = (
  t: number,
  from = 0,
  overshoot = 0,
  easing: EasingName = 'easeOutExpo'
): Transform => {
  const p = applyEasing(clamp01(t), easing);
  const target = 1 + overshoot;
  const s = from + (target - from) * p;
  // إن كان هناك تجاوز، نطبق ارتداداً بسيطاً في النهاية
  const final = overshoot > 0 && t > 0.7
    ? s - overshoot * applyEasing((t - 0.7) / 0.3, 'easeOutCubic')
    : s;
  return {...identityTransform(), opacity: clamp01(t * 3), scaleX: final, scaleY: final};
};

/** دوران مع دخول: يغطي Spin In, Spiral In */
export const rotateIn = (
  t: number,
  turns = 1,
  withScale = true,
  spiral = false,
  easing: EasingName = 'easeOutBack'
): Transform => {
  const p = applyEasing(clamp01(t), easing);
  const rotation = (1 - p) * turns * Math.PI * 2;
  const s = withScale ? p : 1;
  const dist = spiral ? (1 - p) * 150 : 0;
  return {
    ...identityTransform(), opacity: clamp01(t * 2),
    scaleX: Math.max(0.01, s), scaleY: Math.max(0.01, s),
    rotation, x: dist, y: spiral ? dist : 0,
  };
};

/** ارتداد: يغطي Bounce In, Drop In */
export const bounceIn = (t: number, dropDistance = 300): Transform => {
  const p = easeOutBounce(clamp01(t));
  return {
    ...identityTransform(), opacity: clamp01(t * 4),
    y: -dropDistance * (1 - p),
    // ضغط وتمدد عند الارتطام (مبدأ 1)
    scaleY: t > 0.5 && t < 0.6 ? 0.85 : 1,
    scaleX: t > 0.5 && t < 0.6 ? 1.15 : 1,
  };
};

/** مرونة: يغطي Elastic In, Rubber Band */
export const elasticIn = (t: number): Transform => {
  const p = easeOutElastic(clamp01(t));
  return {...identityTransform(), opacity: clamp01(t * 3), scaleX: p, scaleY: p};
};

/** قلب ثلاثي الأبعاد: يغطي Flip In X, Flip In Y */
export const flipIn = (
  t: number,
  axis: 'x'|'y',
  easing: EasingName = 'easeOutBack'
): Transform => {
  const p = applyEasing(clamp01(t), easing);
  const angle = (1 - p) * Math.PI / 2;
  // محاكاة القلب عبر تقليص أحد المحاور
  const tr: Transform = {...identityTransform(), opacity: clamp01(t * 2)};
  if (axis === 'x') { tr.scaleX = Math.max(0.01, Math.cos(angle)); }
  else { tr.scaleY = Math.max(0.01, Math.cos(angle)); }
  return tr;
};

/** تمدد: يغطي Stretch In X, Stretch In Y */
export const stretchIn = (t: number, axis: 'x'|'y', easing: EasingName = 'easeOutQuart'): Transform => {
  const p = applyEasing(clamp01(t), easing);
  const tr = {...identityTransform(), opacity: clamp01(t * 2)};
  if (axis === 'x') tr.scaleX = Math.max(0.01, p);
  else tr.scaleY = Math.max(0.01, p);
  return tr;
};

/** كشف بقناع (محاكاة عبر إزاحة + قص): يغطي Mask Reveal بأنواعه */
export const maskReveal = (
  t: number,
  direction: 'left'|'right'|'top'|'bottom'|'center',
  easing: EasingName = 'easeInOutCubic'
): Transform => {
  const p = applyEasing(clamp01(t), easing);
  const tr = {...identityTransform(), opacity: 1};
  // نحاكي الكشف بإزاحة العنصر عكس اتجاه القناع
  if (direction === 'left') tr.x = (1 - p) * -100;
  else if (direction === 'right') tr.x = (1 - p) * 100;
  else if (direction === 'top') tr.y = (1 - p) * -100;
  else if (direction === 'bottom') tr.y = (1 - p) * 100;
  else { tr.scaleX = p; tr.scaleY = p; }
  return tr;
};

/** دخول من ضبابية: يغطي Blur In, Focus Pull */
export const blurIn = (t: number, maxBlur = 20, easing: EasingName = 'easeOutQuad'): Transform => {
  const p = applyEasing(clamp01(t), easing);
  return {...identityTransform(), opacity: p, blur: maxBlur * (1 - p)};
};

/** طيّ: يغطي Unfold, Fold */
export const unfold = (t: number, easing: EasingName = 'easeOutCubic'): Transform => {
  const p = applyEasing(clamp01(t), easing);
  return {...identityTransform(), opacity: clamp01(t * 2), scaleY: Math.max(0.01, p), scaleX: 1};
};

// ============================================================================
// حركات الخروج (20)
// ============================================================================

/** تلاشٍ: Fade Out */
export const fadeOut = (t: number, easing: EasingName = 'easeInQuad'): Transform => {
  const p = applyEasing(clamp01(t), easing);
  return {...identityTransform(), opacity: 1 - p};
};

/** انزلاق للخارج: Slide Out */
export const slideOut = (
  t: number,
  direction: 'left'|'right'|'top'|'bottom',
  distance = 200,
  easing: EasingName = 'easeInCubic'
): Transform => {
  const p = applyEasing(clamp01(t), easing);
  let x = 0, y = 0;
  if (direction === 'left') x = -distance * p;
  else if (direction === 'right') x = distance * p;
  else if (direction === 'top') y = -distance * p;
  else y = distance * p;
  return {...identityTransform(), opacity: 1 - p, x, y};
};

/** انكماش: يغطي Shrink, Suck In, Zoom Out Fade */
export const shrinkOut = (t: number, zoomFade = false, easing: EasingName = 'easeInBack'): Transform => {
  const p = applyEasing(clamp01(t), easing);
  const s = zoomFade ? 1 + p * 0.5 : Math.max(0.01, 1 - p);
  return {...identityTransform(), opacity: 1 - p, scaleX: s, scaleY: s};
};

/** سقوط: Fall Out */
export const fallOut = (t: number, distance = 300, easing: EasingName = 'easeInQuad'): Transform => {
  const p = applyEasing(clamp01(t), easing);
  return {...identityTransform(), opacity: 1 - p * p, y: distance * p, rotation: p * 0.2};
};

/** ذوبان: يغطي Melt, Evaporate */
export const meltOut = (t: number, evaporate = false): Transform => {
  const p = easeInCubic(clamp01(t));
  return {
    ...identityTransform(), opacity: 1 - p,
    y: evaporate ? -60 * p : 40 * p,
    scaleY: 1 - p * 0.3, blur: p * 8,
  };
};

// ============================================================================
// الحركات المستمرة / الإيقاعية (20)
// هذه تأخذ `frame` المطلق لأنها لا تنتهي
// ============================================================================

/** نبض: يغطي Pulse, Heartbeat, Glow Pulse */
export const pulse = (frame: number, speed = 0.1, intensity = 0.08): Transform => {
  const s = 1 + Math.sin(frame * speed) * intensity;
  return {...identityTransform(), scaleX: s, scaleY: s};
};

/** طفو: يغطي Float, Bob */
export const float = (frame: number, speed = 0.05, amplitude = 10): Transform => {
  return {...identityTransform(), y: Math.sin(frame * speed) * amplitude};
};

/** دوران مستمر */
export const continuousRotation = (frame: number, speed = 0.02): Transform => {
  return {...identityTransform(), rotation: frame * speed};
};

/** تموّج: يغطي Wave, Wobble */
export const wave = (frame: number, speed = 0.1, amplitude = 5): Transform => {
  return {...identityTransform(), y: Math.sin(frame * speed) * amplitude, rotation: Math.sin(frame * speed * 0.5) * 0.03};
};

/** تنفس: تكبير بطيء جداً مع شفافية */
export const breath = (frame: number, speed = 0.02): Transform => {
  const s = 1 + Math.sin(frame * speed) * 0.03;
  return {...identityTransform(), scaleX: s, scaleY: s, opacity: 0.85 + Math.sin(frame * speed) * 0.15};
};

/** أرجحة بندول */
export const swing = (frame: number, speed = 0.06, amplitude = 0.15): Transform => {
  return {...identityTransform(), rotation: Math.sin(frame * speed) * amplitude};
};

/** اهتزاز: يغطي Shake, Jitter */
export const shake = (frame: number, seed: string, intensity = 4): Transform => {
  // استخدام random بالبذرة بدل Math.random
  const x = (random(`${seed}x${Math.floor(frame / 2)}`) - 0.5) * 2 * intensity;
  const y = (random(`${seed}y${Math.floor(frame / 2)}`) - 0.5) * 2 * intensity;
  return {...identityTransform(), x, y};
};

/** مدار: عنصر يدور حول مركز */
export const orbit = (frame: number, radius: number, speed = 0.02): Transform => {
  const a = frame * speed;
  return {...identityTransform(), x: Math.cos(a) * radius, y: Math.sin(a) * radius};
};

// ============================================================================
// حركات الضرب والتأثير اللحظي (50)
// ============================================================================

/** نبضة قوية: Pop */
export const pop = (t: number): Transform => {
  const p = easeOutBack(clamp01(t));
  return {...identityTransform(), scaleX: p, scaleY: p};
};

/** صدمة موجية: تعيد نصف قطر الحلقة المتسعة */
export const shockwave = (t: number, maxRadius = 200): {radius: number; opacity: number; width: number} => {
  const p = easeOutExpo(clamp01(t));
  return {radius: maxRadius * p, opacity: 1 - p, width: 8 * (1 - p)};
};

/** وميض: يغطي Flash, Strobe */
export const flash = (t: number, intensity = 1): number => {
  return Math.max(0, 1 - t * 3) * intensity;
};

/** زوم لكمة: Punch Zoom */
export const punchZoom = (t: number, amount = 1.12): Transform => {
  const p = easeOutExpo(clamp01(t));
  const s = 1 + (amount - 1) * (1 - Math.abs(p * 2 - 1));
  return {...identityTransform(), scaleX: s, scaleY: s};
};

/** اهتزاز كاميرا: يغطي Camera Shake, Violent Shake */
export const cameraShake = (frame: number, seed: string, intensity = 8, decay = 0.9): Transform => {
  const t = frame;
  const damp = Math.pow(decay, t);
  const x = (random(`${seed}cx${Math.floor(t)}`) - 0.5) * 2 * intensity * damp;
  const y = (random(`${seed}cy${Math.floor(t)}`) - 0.5) * 2 * intensity * damp;
  const r = (random(`${seed}cr${Math.floor(t)}`) - 0.5) * 0.02 * damp;
  return {...identityTransform(), x, y, rotation: r};
};

/** ختم: يغطي Stamp, Slam Down */
export const stamp = (t: number, dropHeight = 200): Transform => {
  // سقوط سريع ثم ارتداد بسيط
  const fall = easeInCubic(clamp01(t / 0.5));
  const bounce = t > 0.5 ? easeOutBounce((t - 0.5) / 0.5) : 0;
  const y = -dropHeight * (1 - fall) + (t > 0.5 ? -10 * (1 - bounce) : 0);
  const squash = t > 0.45 && t < 0.6 ? 0.8 : 1;
  return {...identityTransform(), opacity: clamp01(t * 3), y, scaleY: squash, scaleX: 2 - squash};
};

/** ارتداد مرن: Elastic Snap */
export const elasticSnap = (t: number): Transform => {
  const p = easeOutElastic(clamp01(t));
  return {...identityTransform(), scaleX: p, scaleY: p};
};

// ============================================================================
// حركات النصوص (50)
// ============================================================================

/** حساب تأخير كل عنصر في تتابع (Stagger / Cascade) */
export const staggerDelay = (index: number, gap = 3, wave = false): number => {
  return index * gap;
};

/** كلمة كلمة / حرف حرف: يعيد تحول كل حرف */
export const charByChar = (
  frame: number,
  charIndex: number,
  startFrame: number,
  gap: number,
  style: 'rise'|'pop'|'fade'|'bounce',
  fps: number
): Transform => {
  const local = frame - startFrame - charIndex * gap;
  if (local < 0) return {...identityTransform(), opacity: 0};
  const t = clamp01(local / 12);
  if (style === 'rise') return slideIn(t, 'bottom', 40, 'easeOutCubic');
  if (style === 'pop') return scaleIn(t, 0, 0.15, 'easeOutBack');
  if (style === 'fade') return {...identityTransform(), opacity: easeOutCubic(t)};
  if (style === 'bounce') return bounceIn(t, 60);
  return {...identityTransform(), opacity: t};
};

/** آلة كاتبة: يعيد عدد الحروف الظاهرة */
export const typewriter = (frame: number, startFrame: number, charsPerFrame = 0.5, totalChars: number): number => {
  const elapsed = Math.max(0, frame - startFrame);
  return Math.min(totalChars, Math.floor(elapsed * charsPerFrame));
};

/** عداد أرقام: يعيد القيمة الحالية */
export const counterRoll = (
  frame: number,
  startFrame: number,
  duration: number,
  from: number,
  to: number,
  easing: EasingName = 'easeOutExpo'
): number => {
  const t = clamp01((frame - startFrame) / duration);
  const p = applyEasing(t, easing);
  return from + (to - from) * p;
};

/** نص موجي: يعيد إزاحة كل حرف */
export const waveText = (frame: number, charIndex: number, speed = 0.15, amplitude = 8): number => {
  return Math.sin(frame * speed + charIndex * 0.5) * amplitude;
};

// ============================================================================
// الانتقالات بين المشاهد (50)
// تُطبَّق على مستوى المشهد كاملاً
// ============================================================================

/** ذوبان متقاطع: يعيد شفافية المشهد */
export const crossDissolve = (t: number, direction: 'in'|'out'): number => {
  return direction === 'in' ? easeInOutSine(clamp01(t)) : 1 - easeInOutSine(clamp01(t));
};

/** مسح: يعيد موضع حافة المسح كنسبة من عرض المشهد */
export const wipe = (t: number, easing: EasingName = 'easeInOutCubic'): number => {
  return applyEasing(clamp01(t), easing);
};

/** زوم انتقالي */
export const zoomTransition = (t: number, direction: 'in'|'out', easing: EasingName = 'easeInExpo'): Transform => {
  const p = applyEasing(clamp01(t), easing);
  const s = direction === 'in' ? 1 + p * 3 : Math.max(0.01, 1 - p * 0.9);
  return {...identityTransform(), scaleX: s, scaleY: s, opacity: direction === 'out' ? 1 - p : 1};
};

/** قزحية: يعيد نصف قطر الدائرة الكاشفة كنسبة */
export const iris = (t: number, direction: 'in'|'out', easing: EasingName = 'easeInOutQuad'): number => {
  const p = applyEasing(clamp01(t), easing);
  return direction === 'in' ? p : 1 - p;
};

// ============================================================================
// مُعرّف الحركة الشامل: يسمح بتطبيق أي حركة بالاسم
// ============================================================================
export type MotionPreset =
  | 'fadeIn' | 'slideInLeft' | 'slideInRight' | 'slideInTop' | 'slideInBottom'
  | 'zoomIn' | 'popIn' | 'bounceIn' | 'spinIn' | 'elasticIn'
  | 'flipInX' | 'flipInY' | 'stretchInX' | 'blurIn'
  | 'fadeOut' | 'slideOutLeft' | 'slideOutRight' | 'shrinkOut' | 'fallOut'
  | 'pulse' | 'float' | 'breath' | 'wave' | 'swing';

/**
 * تطبيق حركة جاهزة بالاسم على تقدم معيّن
 */
export const applyMotion = (preset: MotionPreset, t: number, frame = 0): Transform => {
  switch (preset) {
    case 'fadeIn': return {...identityTransform(), opacity: applyEasing(clamp01(t), 'easeOutQuad')};
    case 'slideInLeft': return slideIn(t, 'left');
    case 'slideInRight': return slideIn(t, 'right');
    case 'slideInTop': return slideIn(t, 'top');
    case 'slideInBottom': return slideIn(t, 'bottom');
    case 'zoomIn': return scaleIn(t, 0, 0, 'easeOutExpo');
    case 'popIn': return scaleIn(t, 0, 0.2, 'easeOutBack');
    case 'bounceIn': return bounceIn(t);
    case 'spinIn': return rotateIn(t, 1, true);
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
    case 'pulse': return pulse(frame);
    case 'float': return float(frame);
    case 'breath': return breath(frame);
    case 'wave': return wave(frame);
    case 'swing': return swing(frame);
    default: return identityTransform();
  }
};

/**
 * تحويل Transform إلى سلسلة style لتطبيقه على عنصر DOM
 */
export const transformToStyle = (tr: Transform): React.CSSProperties => ({
  opacity: tr.opacity,
  transform: `translate(${tr.x}px, ${tr.y}px) scale(${tr.scaleX}, ${tr.scaleY}) rotate(${tr.rotation}rad)`,
  filter: tr.blur > 0.1 ? `blur(${tr.blur}px)` : undefined,
});
