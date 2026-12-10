import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ArabicWormText} from './ArabicWormText';

const BG = '#0F172A';

export const WormTest: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{
      backgroundColor: BG,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      gap: 80,
      padding: 60,
    }}>
      {/* اختبار 1: كلمة واحدة */}
      <ArabicWormText
        text="مُحَمَّدٌ"
        startFrame={30}
        duration={80}
        wormColor="#FBBF24"
        trailColor="#38BDF8"
        fillColor="#F8FAFC"
        fontSize={120}
      />

      {/* اختبار 2: جملة كاملة */}
      <ArabicWormText
        text="الدودة تُشكِّل الكلمات"
        startFrame={130}
        duration={100}
        wormColor="#4ADE80"
        trailColor="#F472B6"
        fillColor="#38BDF8"
        fontSize={96}
      />

      {/* اختبار 3: تتابع (Stagger) */}
      <div style={{display: 'flex', gap: 40, direction: 'rtl', marginTop: 60}}>
        <ArabicWormText text="الحركة" startFrame={250} duration={60} fontSize={72} wormColor="#FBBF24" trailColor="#FBBF24" fillColor="#FBBF24" />
        <ArabicWormText text="العربية" startFrame={270} duration={60} fontSize={72} wormColor="#4ADE80" trailColor="#4ADE80" fillColor="#4ADE80" />
        <ArabicWormText text="المُتَّصِلَة" startFrame={290} duration={60} fontSize={72} wormColor="#F472B6" trailColor="#F472B6" fillColor="#F472B6" />
      </div>
    </AbsoluteFill>
  );
};
