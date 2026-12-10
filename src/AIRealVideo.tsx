import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';
import {shapes} from './lib/shapes';
import {BrandIcon} from './BrandIcon';

const {fontFamily} = loadFont('normal', {weights: ['700', '900'], subsets: ['arabic', 'latin']});

const BG = '#0F172A';
const CARD_BG = 'rgba(30, 41, 59, 0.85)';
const CYAN = '#38BDF8';
const AMBER = '#FBBF24';
const GREEN = '#4ADE80';
const WHITE = '#F1F5F9';
const DIM = '#94A3B8';

const TOOLS = [
  { name: 'ChatGPT', desc: 'محادثة ذكية وكتابة', brand: 'openai' as const, color: WHITE },
  { name: 'Stable Diffusion', desc: 'توليد صور من النص', brand: 'stablediffusion' as const, color: AMBER },
  { name: 'Whisper', desc: 'تحويل الصوت إلى نص', brand: 'linux' as const, color: GREEN }, // شعار Linux يمثل الطبيعة مفتوحة المصدر والمحلية
  { name: 'Hugging Face', desc: 'آلاف النماذج المفتوحة', brand: 'huggingface' as const, color: '#F472B6' },
  { name: 'Ollama', desc: 'شغّل النماذج محليًا', brand: 'ollama' as const, color: CYAN },
];

export const AIRealVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [handle] = useState(() => delayRender('aireal'));

  useEffect(() => {
    document.fonts.ready.then(() => continueRender(handle));
  }, [handle]);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. الخلفية
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, width, height);

    // جسيمات خلفية
    for (let i = 0; i < 50; i++) {
      const x = (Math.sin(i * 132.1) * 0.5 + 0.5) * width;
      const y = ((Math.cos(i * 43.7) * 0.5 + 0.5) * height + frame * 0.4) % height;
      ctx.fillStyle = `rgba(148, 163, 184, ${0.1 + (Math.sin(i)*0.1)})`;
      ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
    }

    // 2. المشهد: العرض المتتابع للأدوات
    const introEnd = 90; // 3s
    const outroStart = 810; // 27s

    if (frame >= introEnd && frame < outroStart) {
      const toolIndex = Math.min(TOOLS.length - 1, Math.floor((frame - introEnd) / 150));
      const tool = TOOLS[toolIndex];
      const localFrame = (frame - introEnd) % 150;
      
      const cardIn = spring({frame: localFrame, fps, config: {damping: 12, stiffness: 100, mass: 0.8}});

      const cx = width / 2;
      const cy = height / 2 - 40;
      const cardW = 800;
      const cardH = 420;

      // رسم البطاقة الزجاجية
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(cardIn, cardIn);
      
      ctx.shadowColor = 'rgba(0,0,0,0.4)';
      ctx.shadowBlur = 40;
      ctx.shadowOffsetY = 20;
      
      shapes.rect(ctx, 0, 0, cardW, cardH, 1, {
        stroke: tool.color,
        fill: CARD_BG,
        strokeWidth: 3,
        roundness: 0.15
      });
      
      ctx.shadowColor = 'transparent';
      ctx.restore();

      // شارة "مجاني"
      if (localFrame > 40) {
        const badgeScale = spring({frame: localFrame - 40, fps, config: {damping: 10, stiffness: 120, mass: 0.7}});
        ctx.save();
        ctx.translate(cx + cardW/2 - 60, cy - cardH/2 + 60);
        ctx.scale(badgeScale, badgeScale);
        shapes.ring(ctx, 0, 0, 50, 8, 1, {stroke: GREEN, fill: 'rgba(74, 222, 128, 0.15)'});
        ctx.fillStyle = GREEN;
        ctx.font = `900 28px ${fontFamily}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('مجاني', 0, 0);
        ctx.restore();
      }
    }

    // 3. مشهد الخاتمة
    if (frame >= outroStart) {
      const localFrame = frame - outroStart;
      const titleIn = spring({frame: localFrame, fps, config: {damping: 10, stiffness: 100, mass: 0.8}});
      const btnIn = spring({frame: localFrame - 15, fps, config: {damping: 10, stiffness: 110, mass: 0.8}});
      const pulse = 1 + Math.sin(localFrame * 0.1) * 0.03;

      ctx.save();
      ctx.translate(width / 2, height / 2 - 60);
      ctx.scale(titleIn, titleIn);
      ctx.fillStyle = WHITE;
      ctx.font = `900 72px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.fillText('ابدأ رحلتك الآن', 0, 0);
      ctx.restore();

      ctx.save();
      ctx.translate(width / 2, height / 2 + 80);
      ctx.scale(btnIn * pulse, btnIn * pulse);
      shapes.rect(ctx, 0, 0, 500, 100, 1, {fill: CYAN, stroke: '#fff', strokeWidth: 2, roundness: 0.5});
      ctx.fillStyle = BG;
      ctx.font = `900 42px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('جرّب الأدوات مجانًا', 0, 0);
      ctx.restore();
    }

  }, [frame, width, height]);

  // === طبقة النصوص والشعارات (DOM + SVG) ===
  const introText = () => {
    if (frame >= 90) return null;
    const t1 = spring({frame, fps, config: {damping: 10, stiffness: 100, mass: 0.8}});
    const t2 = spring({frame: frame - 10, fps, config: {damping: 10, stiffness: 100, mass: 0.8}});
    return (
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 20}}>
        <div style={{color: WHITE, fontSize: 84, fontWeight: 900, opacity: t1, transform: `translateY(${(1-t1)*40}px)`}}>
          أدوات الذكاء الاصطناعي
        </div>
        <div style={{color: CYAN, fontSize: 52, fontWeight: 700, opacity: t2, transform: `translateY(${(1-t2)*30}px)`}}>
          المجانية والقوية
        </div>
      </AbsoluteFill>
    );
  };

  const toolDisplay = () => {
    if (frame < 90 || frame >= 810) return null;
    const toolIndex = Math.min(TOOLS.length - 1, Math.floor((frame - 90) / 150));
    const tool = TOOLS[toolIndex];
    const localFrame = (frame - 90) % 150;
    
    // إعادة تعيين الإطار المحلي لمكون الشعار لضمان بدء الحركة من الصفر في كل مرة
    const iconFrame = localFrame; 
    
    const textIn = Math.min(1, (localFrame - 20) / 30);
    const textOut = localFrame > 110 ? Math.max(0, 1 - (localFrame - 110) / 40) : 1;
    const opacity = textIn * textOut;

    return (
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity}}>
        {/* الشعار الرسمي هنا */}
        <div style={{marginBottom: 30}}>
          <BrandIcon brand={tool.brand} color={tool.color} size={180} key={`${tool.brand}-${toolIndex}`} />
        </div>
        <div style={{color: WHITE, fontSize: 76, fontWeight: 900, marginBottom: 16, transform: `translateY(${(1-textIn)*30}px)`}}>
          {tool.name}
        </div>
        <div style={{color: DIM, fontSize: 46, fontWeight: 700, transform: `translateY(${(1-textIn)*20}px)`}}>
          {tool.desc}
        </div>
      </AbsoluteFill>
    );
  };

  return (
    <AbsoluteFill style={{fontFamily, direction: 'rtl', backgroundColor: BG}}>
      <canvas ref={canvasRef} width={width} height={height} style={{position: 'absolute', inset: 0}} />
      {introText()}
      {toolDisplay()}
    </AbsoluteFill>
  );
};
