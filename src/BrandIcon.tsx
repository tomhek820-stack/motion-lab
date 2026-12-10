import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import * as icons from 'simple-icons';

type BrandName = 'openai' | 'stablediffusion' | 'huggingface' | 'ollama' | 'linux';

interface BrandIconProps {
  brand: BrandName;
  color?: string;
  size?: number;
}

export const BrandIcon: React.FC<BrandIconProps> = ({ brand, color, size = 180 }) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  
  // حركة ظهور احترافية للشعارات (Spring مع تجاوز بسيط)
  const scale = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 100, mass: 0.8},
  });
  
  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // الحصول على بيانات الشعار الرسمي من المكتبة
  const iconData = icons[`si${brand.charAt(0).toUpperCase() + brand.slice(1)}` as keyof typeof icons];
  
  if (!iconData || !('path' in iconData)) {
    return null;
  }

  const svgColor = color || iconData.hex ? `#${iconData.hex}` : '#ffffff';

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
        <path d={iconData.path} />
      </svg>
    </div>
  );
};
