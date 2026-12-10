/**
 * مكتبة أيقونات العلامات التجارية الحقيقية
 * تستخدم Path2D مع تأثير الرسم التدريجي (Trim Path) من أطلس الموشن جرافك
 */

// مسارات SVG مبسطة ودقيقة للشعارات
const PATHS = {
  chatgpt: "M 50 15 C 30 15 15 30 15 50 C 15 70 30 85 50 85 C 55 85 60 84 64 82 L 75 93 L 75 78 C 85 73 90 62 90 50 C 90 30 75 15 50 15 Z M 50 25 C 69 25 80 36 80 50 C 80 58 76 65 70 69 L 70 80 L 60 70 C 57 71 54 72 50 72 C 36 72 25 61 25 50 C 25 36 36 25 50 25 Z",
  
  stablediffusion: "M 50 10 L 85 30 L 85 70 L 50 90 L 15 70 L 15 30 Z M 50 25 L 30 37 L 30 63 L 50 75 L 70 63 L 70 37 Z M 50 40 C 55 40 58 44 58 50 C 58 56 55 60 50 60 C 45 60 42 56 42 50 C 42 44 45 40 50 40 Z",
  
  whisper: "M 50 20 C 40 20 32 28 32 38 L 32 50 C 32 64 40 75 50 75 C 60 75 68 64 68 50 L 68 38 C 68 28 60 20 50 20 Z M 42 38 C 42 33 46 30 50 30 C 54 30 58 33 58 38 L 58 50 C 58 58 55 65 50 65 C 45 65 42 58 42 50 Z M 25 50 L 25 55 C 25 70 36 82 50 82 C 64 82 75 70 75 55 L 75 50 L 65 50 L 65 55 C 65 64 58 72 50 72 C 42 72 35 64 35 55 L 35 50 Z M 50 82 L 50 90 M 40 90 L 60 90",
  
  huggingface: "M 50 10 C 28 10 10 28 10 50 C 10 72 28 90 50 90 C 72 90 90 72 90 50 C 90 28 72 10 50 10 Z M 35 40 C 38 40 40 42 40 45 C 40 48 38 50 35 50 C 32 50 30 48 30 45 C 30 42 32 40 35 40 Z M 65 40 C 68 40 70 42 70 45 C 70 48 68 50 65 50 C 62 50 60 48 60 45 C 60 42 62 40 65 40 Z M 50 70 C 40 70 35 60 35 60 L 38 58 C 38 58 42 65 50 65 C 58 65 62 58 62 58 L 65 60 C 65 60 60 70 50 70 Z",
  
  ollama: "M 30 80 L 30 40 C 30 25 40 15 50 15 C 60 15 70 25 70 40 L 70 80 L 60 80 L 60 50 C 60 40 55 35 50 35 C 45 35 40 40 40 50 L 40 80 Z M 45 25 L 45 10 L 55 10 L 55 25 M 35 35 L 25 25 M 65 35 L 75 25"
};

/**
 * رسم مسار SVG بتأثير الرسم التدريجي (Trim Path)
 * يتوافق مع مبدأ "رسم الخطوط" في أطلس الموشن جرافك
 */
export const drawBrandIcon = (
  ctx: CanvasRenderingContext2D,
  name: keyof typeof PATHS,
  x: number,
  y: number,
  size: number,
  progress: number,
  color: string
) => {
  if (progress <= 0) return;
  
  ctx.save();
  ctx.translate(x, y);
  
  // تحجيم المسار ليناسب الحجم المطلوب (المسارات الأصلية مصممة حول 50,50 بحجم 100x100)
  const scale = size / 100;
  ctx.scale(scale, scale);
  ctx.translate(-50, -50);

  const path = new Path2D(PATHS[name]);
  const pathLength = 400; // طول تقريبي للـ dash
  
  // 1. رسم الحدود تدريجياً
  ctx.strokeStyle = color;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.setLineDash([pathLength]);
  ctx.lineDashOffset = pathLength * (1 - Math.min(progress * 1.2, 1)); // تسريع الرسم قليلاً
  ctx.stroke(path);
  ctx.setLineDash([]); // إعادة التعيين

  // 2. تعبئة الشكل بعد اكتمال الرسم بنسبة 85%
  if (progress > 0.85) {
    const fillAlpha = (progress - 0.85) / 0.15;
    ctx.globalAlpha = fillAlpha;
    ctx.fillStyle = color;
    ctx.fill(path);
    ctx.globalAlpha = 1;
  }

  ctx.restore();
};

export type BrandName = keyof typeof PATHS;
export const BRAND_NAMES = Object.keys(PATHS) as BrandName[];
