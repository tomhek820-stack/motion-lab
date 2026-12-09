import {random} from 'remotion';

export type Pt = {x: number; y: number};

export const scatter = (i: number, w: number, h: number): Pt => ({
  x: random(`sx${i}`) * w,
  y: random(`sy${i}`) * h,
});

export const orbit = (i: number, frame: number, cx: number, cy: number): Pt => {
  const layer = i % 3;
  const radius = 200 + layer * 85 + random(`r${i}`) * 55;
  const ang = random(`a${i}`) * Math.PI * 2 + frame * (0.004 + random(`sp${i}`) * 0.007) * (layer === 1 ? -1 : 1);
  return {x: cx + Math.cos(ang) * radius, y: cy + Math.sin(ang) * radius * 0.42};
};

export const sampleText = (text: string, fontFamily: string, maxW: number, cx: number, cy: number, count: number, seed: string): Pt[] => {
  const c = document.createElement('canvas');
  c.width = 1080; c.height = 500;
  const g = c.getContext('2d')!;
  let size = 240;
  g.font = `900 ${size}px ${fontFamily}`;
  while (g.measureText(text).width > maxW && size > 60) {
    size -= 10;
    g.font = `900 ${size}px ${fontFamily}`;
  }
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#fff';
  g.fillText(text, 540, 250);
  const data = g.getImageData(0, 0, 1080, 500).data;
  const cand: Pt[] = [];
  for (let y = 0; y < 500; y += 3) {
    for (let x = 0; x < 1080; x += 3) {
      if (data[(y * 1080 + x) * 4 + 3] > 120) cand.push({x, y});
    }
  }
  const pts: Pt[] = [];
  for (let i = 0; i < count; i++) {
    const p = cand.length ? cand[Math.floor(random(`${seed}${i}`) * cand.length)] : {x: 540, y: 250};
    pts.push({x: cx + (p.x - 540) + (random(`jx${seed}${i}`) - 0.5) * 4, y: cy + (p.y - 250) + (random(`jy${seed}${i}`) - 0.5) * 4});
  }
  return pts;
};

export const rectOutline = (cx: number, cy: number, w: number, h: number, count: number, seed: string): Pt[] => {
  const pts: Pt[] = [];
  const per = 2 * (w + h);
  for (let i = 0; i < count; i++) {
    const t = (i / count) * per;
    let x = 0, y = 0;
    if (t < w) {x = -w / 2 + t; y = -h / 2;}
    else if (t < w + h) {x = w / 2; y = -h / 2 + (t - w);}
    else if (t < 2 * w + h) {x = w / 2 - (t - w - h); y = h / 2;}
    else {x = -w / 2; y = h / 2 - (t - 2 * w - h);}
    pts.push({x: cx + x + (random(`${seed}x${i}`) - 0.5) * 3, y: cy + y + (random(`${seed}y${i}`) - 0.5) * 3});
  }
  return pts;
};

export const triOutline = (cx: number, cy: number, s: number, count: number, seed: string): Pt[] => {
  const v = [{x: cx - s * 0.35, y: cy - s * 0.5}, {x: cx - s * 0.35, y: cy + s * 0.5}, {x: cx + s * 0.55, y: cy}];
  const lens = [0, 1, 2].map((k) => Math.hypot(v[(k + 1) % 3].x - v[k].x, v[(k + 1) % 3].y - v[k].y));
  const per = lens[0] + lens[1] + lens[2];
  const pts: Pt[] = [];
  for (let i = 0; i < count; i++) {
    let t = (i / count) * per;
    let k = 0;
    while (t > lens[k]) {t -= lens[k]; k++;}
    const a = v[k], b = v[(k + 1) % 3], u = t / lens[k];
    pts.push({x: a.x + (b.x - a.x) * u + (random(`${seed}x${i}`) - 0.5) * 3, y: a.y + (b.y - a.y) * u + (random(`${seed}y${i}`) - 0.5) * 3});
  }
  return pts;
};
