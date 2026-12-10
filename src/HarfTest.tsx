import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ArabicKinetic} from './ArabicKinetic';

const BG = '#0F172A';

export const HarfTest: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{backgroundColor: BG, alignItems: 'center', justifyContent: 'center', padding: 60}}>
      {/* جملة اختبار تحتوي على روابط معقدة (لا، محمد، السماء) وتشكيل كامل */}
      <ArabicKinetic 
        text="لا يُغَيِّرُ مُحَمَّدٌ مِنْ حَقِيقَةِ السَّمَاءِ شَيْئاً"
        startFrame={30}
        stagger={5}
        textColor="#F8FAFC"
        highlightColor="#FBBF24"
        size={84}
      />
      
      <ArabicKinetic 
        text="الحركة العربية المتصلة بكل سلاسة وإتقان."
        startFrame={150}
        stagger={4}
        textColor="#38BDF8"
        highlightColor="#4ADE80"
        size={64}
      />
    </AbsoluteFill>
  );
};
