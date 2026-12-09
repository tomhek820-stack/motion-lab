import {writeFileSync, mkdirSync} from 'fs';
const SR = 44100;
let s = 12345;
const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
const wav = (name, dur, fn) => {
  const n = Math.floor(SR * dur);
  const buf = Buffer.alloc(44 + n * 2);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write('WAVE', 8);
  buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write('data', 36); buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const v = Math.max(-1, Math.min(1, fn(i / SR)));
    buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  mkdirSync('public/sfx', {recursive: true});
  writeFileSync(`public/sfx/${name}.wav`, buf);
};
wav('hit', 0.5, (t) => (Math.sin(2 * Math.PI * (60 + 40 * Math.exp(-t * 18)) * t) * 0.8 + (rnd() * 2 - 1) * 0.35 * Math.exp(-t * 30)) * Math.exp(-t * 7));
wav('whoosh', 0.7, (t) => (rnd() * 2 - 1) * Math.sin(Math.PI * t / 0.7) ** 2 * 0.5 * (0.5 + 0.5 * Math.sin(2 * Math.PI * (300 + 900 * t / 0.7) * t)));
wav('riser', 1.6, (t) => {const p = t / 1.6; return (Math.sin(2 * Math.PI * (180 + 540 * p * p) * t) * 0.35 + (rnd() * 2 - 1) * 0.25 * p) * Math.min(1, p * 3) * (0.3 + 0.7 * p);});
wav('chime', 0.9, (t) => (Math.sin(2 * Math.PI * 880 * t) * 0.5 + Math.sin(2 * Math.PI * 1320 * t) * 0.3 + Math.sin(2 * Math.PI * 1760 * t) * 0.2) * Math.exp(-t * 5));
wav('pen', 0.35, (t) => (rnd() * 2 - 1) * 0.4 * Math.exp(-t * 6) * (0.5 + 0.5 * Math.sin(2 * Math.PI * 28 * t)));
wav('snap', 0.12, (t) => ((rnd() * 2 - 1) * 0.6 + Math.sin(2 * Math.PI * 1800 * t) * 0.4) * Math.exp(-t * 45));
wav('flood', 1.4, (t) => {const p = t / 1.4; return (rnd() * 2 - 1) * 0.45 * Math.sin(Math.PI * p) ** 1.5 * (0.4 + 0.6 * p);});
wav('stamp', 0.4, (t) => (Math.sin(2 * Math.PI * (75 + 30 * Math.exp(-t * 20)) * t) * 0.85 + (rnd() * 2 - 1) * 0.3 * Math.exp(-t * 25)) * Math.exp(-t * 9));
console.log('sfx ready');
wav('erase', 0.4, (t) => (rnd() * 2 - 1) * 0.35 * Math.sin(Math.PI * t / 0.4) * (0.4 + 0.6 * Math.sin(2 * Math.PI * 120 * t)));
wav('page', 0.4, (t) => ((rnd() * 2 - 1) * 0.5 + Math.sin(2 * Math.PI * 400 * t) * 0.3) * Math.exp(-t * 15));
wav('dot', 0.1, (t) => (Math.sin(2 * Math.PI * 1200 * t) * 0.5 + Math.sin(2 * Math.PI * 1760 * t) * 0.3) * Math.exp(-t * 40));
wav('tick', 0.08, (t) => ((rnd() * 2 - 1) * 0.4 + Math.sin(2 * Math.PI * 2400 * t) * 0.5) * Math.exp(-t * 80));
wav('pop', 0.18, (t) => (Math.sin(2 * Math.PI * (400 - 120 * t * 5) * t) * 0.7 + (rnd() * 2 - 1) * 0.2) * Math.exp(-t * 18));
wav('subbass', 0.8, (t) => Math.sin(2 * Math.PI * 55 * t) * 0.9 * Math.exp(-t * 3) * Math.min(1, t * 30));
wav('scan', 0.8, (t) => Math.sin(2 * Math.PI * (800 + 400 * t) * t) * 0.3 * Math.sin(Math.PI * t / 0.8));
wav('card', 0.3, (t) => (rnd() * 2 - 1) * 0.3 * Math.sin(Math.PI * t / 0.3) * (0.5 + 0.5 * Math.sin(2 * Math.PI * 600 * t)));
