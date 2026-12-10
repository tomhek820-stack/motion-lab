import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import * as icons from 'simple-icons';

// خريطة ربط دقيقة بأسماء الأيقونات في simple-icons (انتبه لأحرف Capital)
const BRAND_MAPPING: Record<string, keyof typeof icons> = {
  chatgpt: 'siOpenai',
  stablediffusion: 'siStableDiffusion', // تم تصحيح الحرف الكبير D
  whisper: 'siLinux',
  huggingface: 'siHuggingface',
  ollama: 'siOllama',
};

// نظام احتياطي مضمون 100%: إذا فشل أي اسم، نعرض أيقونة استفهام بدلاً من انهيار الفيديو
const FALLBACK_ICON = {
  path: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z",
  hex: "94A3B8"
};

interface BrandIconProps {
  brandKey: string;
  color?: string;
  size?: number;
}

export const BrandIcon: React.FC<BrandIconProps> = ({ brandKey, color, size = 180 }) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  
  const scale = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 100, mass: 0.8},
  });
  
  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const iconName = BRAND_MAPPING[brandKey];
  const iconData = iconName ? icons[iconName] : undefined;

  // الحماية المطلقة: استخدم الأيقونة الرسمية، أو الاحتياطية إذا فشلت
  const finalIconData = (iconData && 'path' in iconData) ? iconData : FALLBACK_ICON;
  const finalHex = (finalIconData as any).hex || "94A3B8";
  const svgColor = color || `#${finalHex}`;

  return (
    <div style={{
      width: size,
      height: size,
      opacity,
      transform: `scale(${scale})`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <svg 
        viewBox="0 0 24 24" 
        width="100%" 
        height="100%" 
        fill={svgColor}
        style={{filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))'}}
      >
        <path d={(finalIconData as any).path} />
      </svg>
    </div>
  );
};
