import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';

const {fontFamily} = loadFont('normal', {weights: ['700', '900'], subsets: ['arabic', 'latin']});

interface ArabicKineticProps {
  text: string;
  startFrame: number;
  stagger?: number; // الفارق بين كل كلمة (بالإطارات)
  textColor?: string;
  highlightColor?: string;
  size?: number;
}

export const ArabicKinetic: React.FC<ArabicKineticProps> = ({
  text,
  startFrame,
  stagger = 4, // 4 إطارات = ~130ms عند 30fps (مطابق للأطلس: 40-100ms)
  textColor = '#F1F5F9',
  highlightColor = '#38BDF8',
  size = 72,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  
  // تقسيم النص إلى كلمات (آمن تماماً للروابط العربية والتشكيل)
  const words = text.split(' ');

  return (
    <div style={{fontFamily, direction: 'rtl', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.4em'}}>
      {words.map((word, index) => {
        const wordStart = startFrame + index * stagger;
        
        // حركة الدخول: انزلاق من الأسفل مع ارتداد مرن (Atlas: Word Pop + Elastic)
        const springProps = spring({
          frame: frame - wordStart,
          fps,
          config: {damping: 12, stiffness: 120, mass: 0.8},
        });
        
        // شفافية الكلمة
        const opacity = interpolate(frame, [wordStart, wordStart + 5], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        // حركة قلم التمييز خلف الكلمة (Atlas: Highlighter Swipe)
        const highlightWidth = interpolate(frame, [wordStart + 2, wordStart + 12], [0, 100], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: t => 1 - Math.pow(1 - t, 3), // Ease Out Cubic
        });

        return (
          <div key={index} style={{position: 'relative', display: 'inline-block'}}>
            {/* طبقة التمييز الخلفية */}
            <div style={{
              position: 'absolute',
              bottom: '10%',
              left: 0,
              width: `${highlightWidth}%`,
              height: '40%',
              backgroundColor: highlightColor,
              opacity: 0.3,
              borderRadius: 4,
              zIndex: 0,
            }} />
            
            {/* النص نفسه */}
            <span style={{
              position: 'relative',
              zIndex: 1,
              color: textColor,
              fontSize: size,
              fontWeight: 900,
              opacity,
              transform: `translateY(${(1 - springProps) * 40}px) scale(${0.8 + springProps * 0.2})`,
              display: 'inline-block',
            }}>
              {word}
            </span>
          </div>
        );
      })}
    </div>
  );
};
