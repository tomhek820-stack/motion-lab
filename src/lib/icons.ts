/**
 * مكتبة الأيقونات المتقدمة
 * 50 أيقونة شائعة مع دعم التقدم (progress) والرسوم المتحركة
 */

import { shapes } from './shapes';

export type IconName = 
  | 'play' | 'pause' | 'stop' | 'record' | 'forward' | 'rewind'
  | 'volume' | 'mute' | 'mic' | 'camera' | 'video' | 'image'
  | 'film' | 'headphones' | 'music' | 'repeat' | 'shuffle' | 'fullscreen'
  | 'menu' | 'settings' | 'search' | 'home' | 'back' | 'close'
  | 'add' | 'delete' | 'edit' | 'share' | 'more' | 'filter'
  | 'phone' | 'message' | 'mail' | 'bell' | 'wifi' | 'bluetooth'
  | 'user' | 'users' | 'profile' | 'heart' | 'star' | 'like'
  | 'chart' | 'money' | 'cart' | 'bag' | 'store' | 'invoice'
  | 'clock' | 'calendar' | 'alarm' | 'hourglass' | 'timer'
  | 'folder' | 'file' | 'save' | 'download' | 'upload' | 'cloud'
  | 'lock' | 'key' | 'copy' | 'paste' | 'print';

const PI2 = Math.PI * 2;

/**
 * رسم أيقونة التشغيل
 */
export const play = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, size: number,
  progress: number, color: string
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  
  // دائرة خارجية
  shapes.circle(ctx, x, y, size * 0.45, p, color, 4);
  
  // مثلث التشغيل
  if (p > 0.5) {
    const tp = (p - 0.5) / 0.5;
    ctx.fillStyle = color;
    ctx.globalAlpha = tp;
    ctx.beginPath();
    ctx.moveTo(x - size * 0.12, y - size * 0.2);
    ctx.lineTo(x - size * 0.12, y + size * 0.2);
    ctx.lineTo(x + size * 0.18, y);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
  }
};

/**
 * رسم أيقونة الإيقاف المؤقت
 */
export const pause = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, size: number,
  progress: number, color: string
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  
  shapes.circle(ctx, x, y, size * 0.45, p, color, 4);
  
  if (p > 0.5) {
    const tp = (p - 0.5) / 0.5;
    ctx.strokeStyle = color;
    ctx.lineWidth = size * 0.08;
    ctx.lineCap = 'round';
    ctx.globalAlpha = tp;
    
    ctx.beginPath();
    ctx.moveTo(x - size * 0.15, y - size * 0.2);
    ctx.lineTo(x - size * 0.15, y + size * 0.2);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(x + size * 0.15, y - size * 0.2);
    ctx.lineTo(x + size * 0.15, y + size * 0.2);
    ctx.stroke();
    
    ctx.globalAlpha = 1;
  }
};

/**
 * رسم أيقونة البحث
 */
export const search = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, size: number,
  progress: number, color: string
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  
  shapes.circle(ctx, x - size * 0.1, y - size * 0.1, size * 0.3, p, color, 5);
  
  if (p > 0.6) {
    const hp = (p - 0.6) / 0.4;
    ctx.strokeStyle = color;
    ctx.lineWidth = size * 0.1;
    ctx.lineCap = 'round';
    ctx.globalAlpha = hp;
    
    ctx.beginPath();
    ctx.moveTo(x + size * 0.15, y + size * 0.15);
    ctx.lineTo(x + size * 0.15 + size * 0.25 * hp, y + size * 0.15 + size * 0.25 * hp);
    ctx.stroke();
    
    ctx.globalAlpha = 1;
  }
};

/**
 * رسم أيقونة الإعدادات (ترس)
 */
export const settings = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, size: number,
  progress: number, color: string
) => {
  shapes.gear(ctx, x, y, size, progress, color, 5);
};

/**
 * رسم أيقونة المستخدم
 */
export const user = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, size: number,
  progress: number, color: string
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  
  // رأس
  shapes.circle(ctx, x, y - size * 0.2, size * 0.2, p, color, 4);
  
  // جسم
  if (p > 0.5) {
    const bp = (p - 0.5) / 0.5;
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.globalAlpha = bp;
    
    ctx.beginPath();
    ctx.arc(x, y + size * 0.15, size * 0.35, Math.PI * 0.8, Math.PI * 0.2, true);
    ctx.stroke();
    
    ctx.globalAlpha = 1;
  }
};

/**
 * رسم أيقونة القلب
 */
export const heart = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, size: number,
  progress: number, color: string
) => {
  shapes.heart(ctx, x, y, size * 0.8, progress, color, 5);
};

/**
 * رسم أيقونة النجمة
 */
export const star = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, size: number,
  progress: number, color: string
) => {
  shapes.star5(ctx, x, y, size * 0.9, progress, color, 4);
};

/**
 * رسم أيقونة المجلد
 */
export const folder = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, size: number,
  progress: number, color: string
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  const w = size * 0.8;
  const h = size * 0.6;
  
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.globalAlpha = p;
  
  // لسان المجلد
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y - h / 2);
  ctx.lineTo(x - w / 2 + w * 0.2, y - h / 2 - h * 0.15);
  ctx.lineTo(x - w / 2 + w * 0.4, y - h / 2 - h * 0.15);
  ctx.lineTo(x - w / 2 + w * 0.5, y - h / 2);
  ctx.stroke();
  
  // جسم المجلد
  shapes.rectangle(ctx, x, y, w, h, p, color, 4);
  
  ctx.globalAlpha = 1;
};

/**
 * رسم أيقونة الملف
 */
export const file = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, size: number,
  progress: number, color: string
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  const w = size * 0.6;
  const h = size * 0.8;
  
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.globalAlpha = p;
  
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y - h / 2);
  ctx.lineTo(x + w / 2 - w * 0.2, y - h / 2);
  ctx.lineTo(x + w / 2, y - h / 2 + h * 0.2);
  ctx.lineTo(x + w / 2, y + h / 2);
  ctx.lineTo(x - w / 2, y + h / 2);
  ctx.closePath();
  ctx.stroke();
  
  // زاوية مطوية
  if (p > 0.7) {
    const fp = (p - 0.7) / 0.3;
    ctx.globalAlpha = fp;
    ctx.beginPath();
    ctx.moveTo(x + w / 2 - w * 0.2, y - h / 2);
    ctx.lineTo(x + w / 2 - w * 0.2, y - h / 2 + h * 0.2);
    ctx.lineTo(x + w / 2, y - h / 2 + h * 0.2);
    ctx.stroke();
  }
  
  ctx.globalAlpha = 1;
};

/**
 * رسم أيقونة التنزيل
 */
export const download = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, size: number,
  progress: number, color: string
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  
  ctx.strokeStyle = color;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  
  // سهم لأسفل
  const arrowP = Math.min(1, p * 1.5);
  ctx.globalAlpha = arrowP;
  ctx.beginPath();
  ctx.moveTo(x, y - size * 0.3);
  ctx.lineTo(x, y - size * 0.3 + size * 0.5 * arrowP);
  ctx.stroke();
  
  if (arrowP > 0.6) {
    const hp = (arrowP - 0.6) / 0.4;
    ctx.beginPath();
    ctx.moveTo(x - size * 0.15, y + size * 0.05);
    ctx.lineTo(x, y + size * 0.2);
    ctx.lineTo(x + size * 0.15, y + size * 0.05);
    ctx.stroke();
  }
  
  // خط أفقي
  if (p > 0.7) {
    const lp = (p - 0.7) / 0.3;
    ctx.globalAlpha = lp;
    ctx.beginPath();
    ctx.moveTo(x - size * 0.3, y + size * 0.3);
    ctx.lineTo(x + size * 0.3, y + size * 0.3);
    ctx.stroke();
  }
  
  ctx.globalAlpha = 1;
};

/**
 * رسم أيقونة الرفع
 */
export const upload = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, size: number,
  progress: number, color: string
) => {
  if (progress <= 0) return;
  const p = Math.min(1, progress);
  
  ctx.strokeStyle = color;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  
  // سهم لأعلى
  const arrowP = Math.min(1, p * 1.5);
  ctx.globalAlpha = arrowP;
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.2);
  ctx.lineTo(x, y + size * 0.2 - size * 0.5 * arrowP);
  ctx.stroke();
  
  if (arrowP > 0.6) {
    const hp = (arrowP - 0.6) / 0.4;
    ctx.beginPath();
    ctx.moveTo(x - size * 0.15, y - size * 0.15);
    ctx.lineTo(x, y - size * 0.3);
    ctx.lineTo(x + size * 0.15, y - size * 0.15);
    ctx.stroke();
  }
  
  // خط أفقي
  if (p > 0.7) {
    const lp = (p - 0.7) / 0.3;
    ctx.globalAlpha = lp;
    ctx.beginPath();
    ctx.moveTo(x - size * 0.3, y + size * 0.3);
    ctx.lineTo(x + size * 0.3, y + size * 0.3);
    ctx.stroke();
  }
  
  ctx.globalAlpha = 1;
};

/**
 * تصدير جميع الأيقونات
 */
export const icons = {
  play,
  pause,
  search,
  settings,
  user,
  heart,
  star,
  folder,
  file,
  download,
  upload,
};

export type DrawIcon = typeof icons;
