import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';

const {fontFamily} = loadFont('normal', {weights: ['700', '900'], subsets: ['arabic', 'latin']});

interface ArabicLiquidTextProps {
  text: string;
  startFrame: number;
  duration?: number;
  strokeColor?: string;
  fillColor?: string;
  fontSize?: number;
}

export const ArabicLiquidText: React.FC<ArabicLiquidTextProps> = ({
  text,
  startFrame,
  duration = 60, // 2 ثانية عند 30fps
  strokeColor = '#38BDF8',
  fillColor = '#F1F5F9',
  fontSize = 96,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // 1. حركة الربيع للكتلة كاملة (إحساس بالوزن والطفو)
  const springProps = spring({
    frame: frame - startFrame,
    fps,
    config: {damping: 12, stiffness: 100, mass: 0.9},
  });

  // 2. تقدم رسم الحدود (كأنها خيط ماء يرسم الحروف)
  const strokeProgress = interpolate(
    frame,
    [startFrame, startFrame + duration * 0.7],
    [0, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: t => 1 - Math.pow(1 - t, 3)} // Ease Out Cubic
  );

  // 3. تقدم تعبئة اللون (كأن الماء يملأ الحروف من اليمين لليسار)
  const fillProgress = interpolate(
    frame,
    [startFrame + duration * 0.3, startFrame + duration],
    [0, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: t => 1 - Math.pow(1 - t, 4)} // Ease Out Quart
  );

  // حساب إزاحة الخط المتقطع لرسم الحدود (قيمة كبيرة لتغطية أطول كلمة)
  const dashLength = 1000;
  const dashOffset = dashLength * (1 - strokeProgress);

  // قناع الكشف من اليمين لليسار (RTL) للحفاظ على تسلسل القراءة العربية
  const clipPath = `inset(0 0 0 ${100 - fillProgress * 100}%)`;

  return (
    <div style={{
      position: 'relative',
      display: 'inline-block',
      fontFamily,
      fontSize,
      fontWeight: 900,
      direction: 'rtl',
      transform: `scale(${0.9 + springProps * 0.1}) translateY(${(1 - springProps) * 30}px)`,
      opacity: springProps,
    }}>
      {/* الطبقة الأولى: حدود مرسومة تدريجياً (شفافة من الداخل) */}
      <div style={{
        position: 'absolute',
        inset: 0,
        color: 'transparent',
        WebkitTextStroke: `${Math.max(2, fontSize * 0.03)}px ${strokeColor}`,
        paintOrder: 'stroke fill',
        strokeDasharray: dashLength,
        strokeDashoffset: dashOffset,
        transition: 'stroke-dashoffset 0.1s linear', // لتحسين سلاسة الرسم في بعض المتصفحات
      }}>
        {text}
      </div>

      {/* الطبقة الثانية: التعبئة اللونية التي تنكشف كالماء من اليمين لليسار */}
      <div style={{
        position: 'absolute',
        inset: 0,
        color: fillColor,
        clipPath: clipPath,
        // إضافة ظل داخلي خفيف لإعطاء إحساس بعمق السائل
        textShadow: `0 4px 8px rgba(0,0,0,0.3)`,
      }}>
        {text}
      </div>

      {/* طبقة وهمية لحجز المساحة الصحيحة لأن الطبقات المطلقة لا تحجز مساحة */}
      <div style={{visibility: 'hidden'}}>{text}</div>
    </div>
  );
};
