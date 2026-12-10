import React, {useEffect, useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';
import {easings, EasingName} from './lib/easings';
import {shapes} from './lib/shapes';
import {icons} from './lib/icons';
import {applyMotion, MotionPreset} from './lib/motions';

const {fontFamily} = loadFont('normal', {weights: ['700', '900'], subsets: ['arabic', 'latin']});

const BG = '#0A0E1A';
const CYAN = '#38BDF8';
const AMBER = '#FBBF24';
const GREEN = '#4ADE80';
const WHITE = '#F1F5F9';

export const KitTest: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // مسح الخلفية
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, width, height);

    // ===== المشهد 1: منحنيات التسارع (0-5s) =====
    if (frame < 150) {
      const localFrame = frame;
      // الأسماء الصحيحة المطابقة للمكتبة
      const easingNames: EasingName[] = ['easeOutCubic', 'easeOutBack', 'elasticOut'];
      const colors = [CYAN, AMBER, GREEN];
      const labels = ['Ease Out Cubic', 'Ease Out Back', 'Elastic Out'];

      ctx.fillStyle = WHITE;
      ctx.font = `900 64px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.fillText('منحنيات التسارع', width / 2, 120);

      easingNames.forEach((name, i) => {
        const cx = width / 2;
        const cy = 300 + i * 280;
        const boxW = 600;
        const boxH = 200;

        ctx.strokeStyle = 'rgba(148,163,184,0.3)';
        ctx.lineWidth = 2;
        ctx.strokeRect(cx - boxW / 2, cy - boxH / 2, boxW, boxH);

        ctx.strokeStyle = colors[i];
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let t = 0; t <= 1; t += 0.02) {
          const easingFn = easings[name];
          const v = easingFn ? easingFn(t) : t; // حماية احتياطية
          const px = cx - boxW / 2 + t * boxW;
          const py = cy + boxH / 2 - v * boxH;
          if (t === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const moveT = Math.min(1, localFrame / 120);
        const easingFn = easings[name];
        const mv = easingFn ? easingFn(moveT) : moveT;
        const mpx = cx - boxW / 2 + moveT * boxW;
        const mpy = cy + boxH / 2 - mv * boxH;
        ctx.fillStyle = WHITE;
        ctx.beginPath();
        ctx.arc(mpx, mpy, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = colors[i];
        ctx.font = `700 36px ${fontFamily}`;
        ctx.textAlign = 'center';
        ctx.fillText(labels[i], cx, cy + boxH / 2 + 50);
      });
    }

    // ===== المشهد 2: الأشكال (5-10s) =====
    else if (frame >= 150 && frame < 300) {
      const localFrame = frame - 150;
      const shapeList = ['circle', 'star', 'heart'] as const;
      const colors = [CYAN, AMBER, GREEN];
      const labels = ['دائرة', 'نجمة', 'قلب'];

      ctx.fillStyle = WHITE;
      ctx.font = `900 64px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.fillText('الأشكال', width / 2, 120);

      shapeList.forEach((name, i) => {
        const cx = 250 + i * 300;
        const cy = height / 2;
        const progress = Math.min(1, localFrame / 100);
        const size = 150;

        if (name === 'circle') {
          shapes.circle(ctx, cx, cy, size / 2, progress, {stroke: colors[i], strokeWidth: 6});
        } else if (name === 'star') {
          shapes.star(ctx, cx, cy, size / 2, 5, progress, {stroke: colors[i], strokeWidth: 6});
        } else if (name === 'heart') {
          shapes.heart(ctx, cx, cy, size, progress, {stroke: colors[i], strokeWidth: 6});
        }

        ctx.fillStyle = colors[i];
        ctx.font = `700 36px ${fontFamily}`;
        ctx.textAlign = 'center';
        ctx.fillText(labels[i], cx, cy + size / 2 + 60);
      });
    }

    // ===== المشهد 3: الأيقونات (10-15s) =====
    else if (frame >= 300 && frame < 450) {
      const localFrame = frame - 300;
      const iconList = ['play', 'search', 'bell'] as const;
      const colors = [CYAN, AMBER, GREEN];
      const labels = ['تشغيل', 'بحث', 'جرس'];

      ctx.fillStyle = WHITE;
      ctx.font = `900 64px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.fillText('الأيقونات', width / 2, 120);

      iconList.forEach((name, i) => {
        const cx = 250 + i * 300;
        const cy = height / 2;
        const progress = Math.min(1, localFrame / 100);
        const size = 150;

        const iconFn = (icons as any)[name];
        if (iconFn) {
          iconFn(ctx, cx, cy, size, progress, colors[i]);
        }

        ctx.fillStyle = colors[i];
        ctx.font = `700 36px ${fontFamily}`;
        ctx.textAlign = 'center';
        ctx.fillText(labels[i], cx, cy + size / 2 + 60);
      });
    }

    // ===== المشهد 4: حركات الدخول (15-20s) =====
    else if (frame >= 450) {
      const localFrame = frame - 450;
      const motionList: MotionPreset[] = ['fadeIn', 'slideInLeft', 'popIn'];
      const colors = [CYAN, AMBER, GREEN];
      const labels = ['Fade In', 'Slide In Left', 'Pop In'];

      ctx.fillStyle = WHITE;
      ctx.font = `900 64px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.fillText('حركات الدخول', width / 2, 120);

      motionList.forEach((name, i) => {
        const cx = 250 + i * 300;
        const cy = height / 2;
        const t = Math.min(1, localFrame / 80);
        const tr = applyMotion(name, t, localFrame);
        const size = 120;

        ctx.save();
        ctx.translate(cx + tr.x, cy + tr.y);
        ctx.scale(tr.scaleX, tr.scaleY);
        ctx.rotate(tr.rotation);
        ctx.globalAlpha = tr.opacity;

        ctx.fillStyle = colors[i];
        ctx.fillRect(-size / 2, -size / 2, size, size);

        ctx.restore();

        ctx.fillStyle = colors[i];
        ctx.font = `700 36px ${fontFamily}`;
        ctx.textAlign = 'center';
        ctx.fillText(labels[i], cx, cy + size / 2 + 60);
      });
    }
  }, [frame, width, height]);

  return (
    <AbsoluteFill style={{fontFamily, direction: 'rtl', backgroundColor: BG}}>
      <canvas ref={canvasRef} width={width} height={height} style={{position: 'absolute', inset: 0}} />
    </AbsoluteFill>
  );
};
