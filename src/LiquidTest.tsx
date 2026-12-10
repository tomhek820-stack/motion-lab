import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ArabicLiquidText} from './ArabicLiquidText';

const BG = '#0F172A';

export const LiquidTest: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{
      backgroundColor: BG, 
      alignItems: 'center', 
      justifyContent: 'center', 
      flexDirection: 'column',
      gap: 60,
      padding: 60
    }}>
      {/* اختبار 1: كلمات بروابط معقدة وتشكيل كامل */}
      <ArabicLiquidText 
        text="مُحَمَّدٌ لَا يُغَيِّرُ الحَقَائِقَ"
        startFrame={30}
        duration={70}
        strokeColor="#FBBF24"
        fillColor="#F8FAFC"
        fontSize={84}
      />
      
      {/* اختبار 2: كلمة واحدة طويلة متصلة */}
      <ArabicLiquidText 
        text="فَاسْتَقِمْ كَمَا أُمِرْتَ"
        startFrame={120}
        duration={80}
        strokeColor="#4ADE80"
        fillColor="#38BDF8"
        fontSize={96}
      />

      {/* اختبار 3: جملة تظهر بتتابع (Stagger) */}
      <div style={{display: 'flex', gap: 20, direction: 'rtl', marginTop: 40}}>
        <ArabicLiquidText text="الحركة" startFrame={210} duration={50} fontSize={72} strokeColor="#F472B6" fillColor="#F472B6" />
        <ArabicLiquidText text="العربية" startFrame={230} duration={50} fontSize={72} strokeColor="#F472B6" fillColor="#F472B6" />
        <ArabicLiquidText text="المتصلة" startFrame={250} duration={50} fontSize={72} strokeColor="#F472B6" fillColor="#F472B6" />
      </div>
    </AbsoluteFill>
  );
};
