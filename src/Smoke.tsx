import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';

const {fontFamily} = loadFont('normal', {weights: ['700', '900'], subsets: ['arabic', 'latin']});

const Word: React.FC<{text: string; delay: number}> = ({text, delay}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - delay, fps, config: {damping: 11, stiffness: 150, mass: 0.7}});
  return (
    <span style={{display: 'inline-block', margin: '0 12px', opacity: Math.min(1, s), transform: `translateY(${(1 - s) * 70}px)`}}>
      {text}
    </span>
  );
};

export const Smoke: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const pop = spring({frame, fps, config: {damping: 8, stiffness: 120, mass: 0.9}});
  const bar = interpolate(frame, [15, durationInFrames - 15], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const outro = interpolate(frame, [durationInFrames - 10, durationInFrames - 1], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: 'radial-gradient(120% 80% at 50% 18%, #10314A 0%, #081826 55%, #04090F 100%)', fontFamily, direction: 'rtl', opacity: outro}}>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 100}}>
        <div style={{width: 380, height: 380, borderRadius: '50%', border: '12px solid #2DD4BF', boxShadow: '0 0 140px rgba(45,212,191,0.35), inset 0 0 80px rgba(45,212,191,0.15)', transform: `scale(${0.4 + pop * 0.6})`, opacity: Math.min(1, pop)}} />
        <div style={{color: '#F4EFE6', fontSize: 86, fontWeight: 900, textAlign: 'center'}}>
          <Word text="خط" delay={12} />
          <Word text="الإنتاج" delay={18} />
          <Word text="جاهز" delay={24} />
        </div>
      </AbsoluteFill>
      <div style={{position: 'absolute', bottom: 240, right: 160, left: 160, height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.12)'}}>
        <div style={{width: `${bar * 100}%`, height: '100%', borderRadius: 5, background: '#F5A623'}} />
      </div>
    </AbsoluteFill>
  );
};
