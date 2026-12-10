/**
 * مكتبة منحنيات التسارع — من القسم الثاني في أطلس الموشن جرافك
 * كل دالة: تأخذ t (0..1) وتعيد التقدم (قد يتجاوز 1 في Back وElastic)
 */

export type EasingName =
  | 'linear'
  | 'easeInSine' | 'easeOutSine' | 'easeInOutSine'
  | 'easeInQuad' | 'easeOutQuad' | 'easeInOutQuad'
  | 'easeInCubic' | 'easeOutCubic' | 'easeInOutCubic'
  | 'easeInQuart' | 'easeOutQuart' | 'easeInOutQuart'
  | 'easeInQuint' | 'easeOutQuint' | 'easeInOutQuint'
  | 'easeInExpo' | 'easeOutExpo' | 'easeInOutExpo'
  | 'easeInCirc' | 'easeOutCirc' | 'easeInOutCirc'
  | 'easeInBack' | 'easeOutBack' | 'easeInOutBack'
  | 'elasticIn' | 'elasticOut' | 'elasticInOut'
  | 'bounceIn' | 'bounceOut' | 'bounceInOut';

const PI = Math.PI;

// ---------- Linear ----------
export const linear = (t: number): number => t;

// ---------- Sine ----------
export const easeInSine = (t: number): number => 1 - Math.cos((t * PI) / 2);
export const easeOutSine = (t: number): number => Math.sin((t * PI) / 2);
export const easeInOutSine = (t: number): number => -(Math.cos(PI * t) - 1) / 2;

// ---------- Quad ----------
export const easeInQuad = (t: number): number => t * t;
export const easeOutQuad = (t: number): number => 1 - (1 - t) * (1 - t);
export const easeInOutQuad = (t: number): number =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

// ---------- Cubic ----------
export const easeInCubic = (t: number): number => t * t * t;
export const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);
export const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

// ---------- Quart ----------
export const easeInQuart = (t: number): number => t * t * t * t;
export const easeOutQuart = (t: number): number => 1 - Math.pow(1 - t, 4);
export const easeInOutQuart = (t: number): number =>
  t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

// ---------- Quint ----------
export const easeInQuint = (t: number): number => t * t * t * t * t;
export const easeOutQuint = (t: number): number => 1 - Math.pow(1 - t, 5);
export const easeInOutQuint = (t: number): number =>
  t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;

// ---------- Expo ----------
export const easeInExpo = (t: number): number => (t === 0 ? 0 : Math.pow(2, 10 * t - 10));
export const easeOutExpo = (t: number): number => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
export const easeInOutExpo = (t: number): number => {
  if (t === 0) return 0;
  if (t === 1) return 1;
  return t < 0.5
    ? Math.pow(2, 20 * t - 10) / 2
    : (2 - Math.pow(2, -20 * t + 10)) / 2;
};

// ---------- Circ ----------
export const easeInCirc = (t: number): number => 1 - Math.sqrt(1 - Math.pow(t, 2));
export const easeOutCirc = (t: number): number => Math.sqrt(1 - Math.pow(t - 1, 2));
export const easeInOutCirc = (t: number): number =>
  t < 0.5
    ? (1 - Math.sqrt(1 - Math.pow(2 * t, 2))) / 2
    : (Math.sqrt(1 - Math.pow(-2 * t + 2, 2)) + 1) / 2;

// ---------- Back ----------
const c1 = 1.70158;
const c2 = c1 * 1.525;
const c3 = c1 + 1;

export const easeInBack = (t: number): number => c3 * t * t * t - c1 * t * t;
export const easeOutBack = (t: number): number =>
  1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
export const easeInOutBack = (t: number): number =>
  t < 0.5
    ? (Math.pow(2 * t, 2) * ((c2 + 1) * 2 * t - c2)) / 2
    : (Math.pow(2 * t - 2, 2) * ((c2 + 1) * (t * 2 - 2) + c2) + 2) / 2;

// ---------- Elastic ----------
const c4 = (2 * PI) / 3;
const c5 = (2 * PI) / 4.5;

export const elasticIn = (t: number): number => {
  if (t === 0) return 0;
  if (t === 1) return 1;
  return -Math.pow(2, 10 * t - 10) * Math.sin((t * 10 - 10.75) * c4);
};
export const elasticOut = (t: number): number => {
  if (t === 0) return 0;
  if (t === 1) return 1;
  return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
};
export const elasticInOut = (t: number): number => {
  if (t === 0) return 0;
  if (t === 1) return 1;
  return t < 0.5
    ? -(Math.pow(2, 20 * t - 10) * Math.sin((20 * t - 11.125) * c5)) / 2
    : (Math.pow(2, -20 * t + 10) * Math.sin((20 * t - 11.125) * c5)) / 2 + 1;
};

// ---------- Bounce ----------
export const bounceOut = (t: number): number => {
  const n1 = 7.5625;
  const d1 = 2.75;
  if (t < 1 / d1) return n1 * t * t;
  if (t < 2 / d1) return n1 * (t -= 1.5 / d1) * t + 0.75;
  if (t < 2.5 / d1) return n1 * (t -= 2.25 / d1) * t + 0.9375;
  return n1 * (t -= 2.625 / d1) * t + 0.984375;
};
export const bounceIn = (t: number): number => 1 - bounceOut(1 - t);
export const bounceInOut = (t: number): number =>
  t < 0.5 ? (1 - bounceOut(1 - 2 * t)) / 2 : (1 + bounceOut(2 * t - 1)) / 2;

// ---------- Steps (للتشويش والكتابة الحرفية) ----------
export const steps = (n: number) => (t: number): number => Math.floor(t * n) / n;

// ---------- Damped Sine (اهتزاز متخامد) ----------
// A·e^(-kt)·sin(ωt)
export const dampedSine = (k = 4, omega = 20) => (t: number): number =>
  Math.exp(-k * t) * Math.sin(omega * t);

// ---------- فهرس موحّد ----------
export const easings: Record<EasingName, (t: number) => number> = {
  linear,
  easeInSine, easeOutSine, easeInOutSine,
  easeInQuad, easeOutQuad, easeInOutQuad,
  easeInCubic, easeOutCubic, easeInOutCubic,
  easeInQuart, easeOutQuart, easeInOutQuart,
  easeInQuint, easeOutQuint, easeInOutQuint,
  easeInExpo, easeOutExpo, easeInOutExpo,
  easeInCirc, easeOutCirc, easeInOutCirc,
  easeInBack, easeOutBack, easeInOutBack,
  elasticIn, elasticOut, elasticInOut,
  bounceIn, bounceOut, bounceInOut,
};

/**
 * استدعاء موحّد:
 *   ease('easeOutExpo', 0.5)
 */
export const ease = (name: EasingName, t: number): number => easings[name](t);

/**
 * قاعدة الاختيار السريعة من الأطلس:
 *  دخول → Ease Out | خروج → Ease In | انتقال → Ease In Out | ضربة → Expo/Back | مرح → Elastic/Bounce
 */
export const pickFor = {
  entrance: ['easeOutCubic', 'easeOutQuart', 'easeOutExpo'] as EasingName[],
  exit: ['easeInQuad', 'easeInCubic'] as EasingName[],
  transition: ['easeInOutCubic', 'easeInOutQuart'] as EasingName[],
  impact: ['easeOutExpo', 'easeOutBack'] as EasingName[],
  playful: ['elasticOut', 'bounceOut'] as EasingName[],
};
