import {CUES} from './data/cues';
export const FPS = 30;
export const AUDIO_SEC = 346.13; // voice.mp3 এর দৈর্ঘ্য
export const TOTAL = Math.ceil(AUDIO_SEC * FPS);
// প্রতিটি সিনের শুরুর সময় (সেকেন্ড) — SRT অনুযায়ী
export const STARTS = [0, 29.4, 69.08, 112.4, 152.5, 190.9, 225.9, 258.5, 302.0];
export const sceneFrom = (i: number) => Math.round(STARTS[i] * FPS);
export const sceneDur = (i: number) => (i < STARTS.length - 1 ? sceneFrom(i + 1) : TOTAL) - sceneFrom(i);
const norm = (s: string) => s.normalize('NFC').replace(/[।,?!"'‘’“”\-–—:;]/g, ' ').replace(/\s+/g, ' ').trim();
const WORDS: {w: string; s: number}[] = [];
for (const c of CUES) {
  const ws = norm(c[2]).split(' ').filter(Boolean);
  ws.forEach((w, j) => WORDS.push({w, s: c[0] + ((c[1] - c[0]) * j) / ws.length}));
}
// সিন i এর লোকাল ফ্রেম, যেখানে phrase বলা শুরু হয় (nth = কততম বার)
export function T(i: number, phrase: string, nth = 0): number {
  const parts = norm(phrase).split(' ');
  const from = STARTS[i] - 0.05;
  let c = 0;
  for (let k = 0; k < WORDS.length; k++) {
    if (WORDS[k].s < from) continue;
    if (parts.every((p, j) => WORDS[k + j] && WORDS[k + j].w.includes(p))) {
      if (c === nth) return Math.round(WORDS[k].s * FPS) - sceneFrom(i);
      c++;
    }
  }
  throw new Error(`T(): "${phrase}" (nth ${nth}) পাওয়া যায়নি, সিন ${i + 1}`);
}
