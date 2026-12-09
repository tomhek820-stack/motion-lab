import {random} from 'remotion';

export type Particle = {
  scatterX: number; scatterY: number;
  angle0: number; speed: number; radius: number;
  delay: number; size: number; hue: number;
  wob: number; wobSpeed: number;
};

export const makeParticles = (n: number, w: number, h: number): Particle[] =>
  Array.from({length: n}, (_, i) => ({
    scatterX: random(`sx${i}`) * w,
    scatterY: random(`sy${i}`) * h,
    angle0: random(`a${i}`) * Math.PI * 2,
    speed: 0.004 + random(`sp${i}`) * 0.007,
    radius: 200 + (i % 3) * 85 + random(`r${i}`) * 55,
    delay: Math.floor(random(`d${i}`) * 40),
    size: 1.6 + random(`s${i}`) * 2.6,
    hue: random(`h${i}`),
    wob: random(`w${i}`) * Math.PI * 2,
    wobSpeed: 0.02 + random(`ws${i}`) * 0.03,
  }));
