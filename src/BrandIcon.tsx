import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import * as icons from 'simple-icons';

// خريطة ربط صارمة لأسماء الأيقونات في مكتبة simple-icons
const BRAND_MAPPING: Record<string, keyof typeof icons> = {
  chatgpt: 'siOpenai',
  stablediffusion: 'siStablediffusion',
  whisper: 'siLinux', // يمثل الطبيعة مفتوحة المصدر والمحلية
  huggingface: 'siHuggingface',
  ollama: 'siOllama',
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
  const iconData = iconName ? icons[iconName] : null;

  // نظام احتياطي: إذا فشلت الأيقونة الرسمية، نعرض أيقونة "ترس" كخطة بديلة لمنع الفراغ
  const finalIconData = iconData && 'path' in iconData ? iconData : icons.siGear;
  const svgColor = color || (finalIconData as any).hex ? `#${(finalIconData as any).hex}` : '#ffffff';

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
