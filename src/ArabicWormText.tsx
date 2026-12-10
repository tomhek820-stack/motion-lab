import React, {useRef, useEffect} from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';

const {fontFamily} = loadFont('normal', {weights: ['700', '900'], subsets: ['arabic', 'latin']});

interface ArabicWormTextProps {
  text: string;
  startFrame: number;
  duration?: number;
  wormColor?: string;
  trailColor?: string;
  fillColor?: string;
  fontSize?: number;
}

export const ArabicWormText: React.FC<ArabicWormTextProps> = ({
  text,
  startFrame,
  duration = 90, // 3 ثوانٍ عند 30fps
  wormColor = '#FBBF24',
  trailColor = '#38BDF8',
  fillColor = '#F1F5F9',
  fontSize = 96,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGTextPathElement>(null);
  const textElementRef = useRef<SVGTextElement>(null);

  // تقدم الدودة على المسار (0 إلى 1)
  const wormProgress = interpolate(
    frame,
    [startFrame, startFrame + duration],
    [0, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  // تقدم تعبئة اللون (يبدأ بعد الدودة بقليل)
  const fillProgress = interpolate(
    frame,
    [startFrame + duration * 0.3, startFrame + duration * 1.2],
    [0, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  // حركة تموج الدودة (squash & stretch)
  const wormSquash = 1 + Math.sin(frame * 0.3) * 0.15;
  const wormStretch = 1 - Math.sin(frame * 0.3) * 0.1;

  // طول المسار التقريبي (سنحسبه ديناميكياً)
  const pathLength = 2000;
  const dashOffset = pathLength * (1 - wormProgress);

  // موقع الدودة الحالي على المسار
  const wormX = interpolate(wormProgress, [0, 1], [100, 0]); // RTL: من اليمين لليسار

  return (
    <div style={{
      fontFamily,
      fontSize,
      fontWeight: 900,
      direction: 'rtl',
      position: 'relative',
      width: '100%',
      height: fontSize * 1.5,
    }}>
      <svg
        ref={svgRef}
        width="100%"
        height="100%"
        viewBox={`0 0 1000 ${fontSize * 1.5}`}
        style={{position: 'absolute', inset: 0}}
      >
        <defs>
          {/* مسار النص المخفي */}
          <path
            id="textPath"
            d={`M 950 ${fontSize} L 50 ${fontSize}`}
            fill="none"
          />
        </defs>

        {/* الطبقة 1: حدود النص (الأثر الذي تتركه الدودة) */}
        <text
          ref={textElementRef}
          style={{
            fontSize,
            fontWeight: 900,
            fontFamily,
          }}
        >
          <textPath
            ref={pathRef}
            href="#textPath"
            startOffset="0%"
            fill="none"
            stroke={trailColor}
            strokeWidth={Math.max(3, fontSize * 0.04)}
            strokeDasharray={pathLength}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          >
            {text}
          </textPath>
        </text>

        {/* الطبقة 2: تعبئة اللون (تظهر بعد الدودة) */}
        <text
          style={{
            fontSize,
            fontWeight: 900,
            fontFamily,
            opacity: fillProgress,
          }}
        >
          <textPath
            href="#textPath"
            startOffset="0%"
            fill={fillColor}
          >
            {text}
          </textPath>
        </text>

        {/* الدودة نفسها */}
        {wormProgress < 1 && (
          <g
            transform={`translate(${wormX * 10}, ${fontSize}) scale(${wormStretch}, ${wormSquash})`}
            style={{
              transformOrigin: 'center',
            }}
          >
            {/* جسم الدودة (بيضاوي متموج) */}
            <ellipse
              cx="0"
              cy="0"
              rx={fontSize * 0.15}
              ry={fontSize * 0.1}
              fill={wormColor}
              style={{
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
              }}
            />
            {/* عين الدودة */}
            <circle
              cx={fontSize * 0.08}
              cy={-fontSize * 0.02}
              r={fontSize * 0.025}
              fill="#000"
            />
            {/* ذيل الدودة المتموج */}
            <path
              d={`M ${-fontSize * 0.15} 0 Q ${-fontSize * 0.25} ${Math.sin(frame * 0.5) * fontSize * 0.05} ${-fontSize * 0.35} 0`}
              stroke={wormColor}
              strokeWidth={fontSize * 0.08}
              fill="none"
              strokeLinecap="round"
            />
          </g>
        )}
      </svg>
    </div>
  );
};
