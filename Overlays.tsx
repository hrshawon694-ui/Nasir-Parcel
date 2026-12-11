import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT, FPS, KEYS, OUT, W, H, bn} from '../theme';
import {CAPS} from '../data/caps';
import {sceneFrom} from '../timing';
import {Character} from './Character';

export function kf(f: number, pts: number[][]): number {
  if (pts.length === 1) return pts[0][1];
  const xs = pts.map((p) => p[0]);
  for (let i = 1; i < xs.length; i++) if (xs[i] <= xs[i - 1]) xs[i] = xs[i - 1] + 0.01;
  return interpolate(f, xs, pts.map((p) => p[1]), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad)});
}

export type Item = {
  k: 'pill' | 'bubble' | 'stamp' | 'note' | 'node';
  at: number; to: number; x: number; y: number;
  text?: string; title?: string; tx?: number; ty?: number; w?: number; h?: number; fs?: number;
  color?: string; rot?: number; thought?: boolean; whisper?: boolean; node?: React.ReactNode; icon?: React.ReactNode;
  snd?: string | false; quiet?: boolean; anim?: 'pop' | 'float' | 'none' | 'slide'; style?: string;
};

export const Sfx: React.FC<{at: number; name: string; vol?: number}> = ({at, name, vol = 0.3}) => (
  <Sequence from={Math.max(0, Math.round(at))} durationInFrames={150} layout="none">
    <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} />
  </Sequence>
);

const DEF_SND: any = {pill: 'pop2', bubble: 'pop', stamp: 'stamp', note: 'ding'};
const DEF_VOL: any = {pill: 0.2, bubble: 0.26, stamp: 0.45, note: 0.28};
export const isQuiet = (it: Item) => it.k === 'bubble' || it.k === 'stamp' || it.k === 'note' || !!it.quiet;

const anim = (it: Item, f: number) => {
  const a = f - it.at, d = it.to - f;
  const p = spring({frame: a, fps: FPS, config: {damping: 11, stiffness: 170, mass: 0.6}});
  return {s: Math.max(0.001, p), o: Math.min(1, (a + 1) / 3) * Math.min(1, (d + 1) / 5), a};
};
const rich = (t: string, hl: string) =>
  t.split('*').map((s, i) => (i % 2 ? <b key={i} style={{color: hl}}>{s}</b> : <React.Fragment key={i}>{s}</React.Fragment>));

const Pill: React.FC<{it: Item; f: number}> = ({it, f}) => {
  const {s, o} = anim(it, f);
  return (
    <div style={{position: 'absolute', left: it.x, top: it.y, zIndex: 6, opacity: o, transform: `translate(-50%,-50%) translateY(${(1 - s) * -40}px) scale(${0.6 + 0.4 * s})`,
      display: 'flex', alignItems: 'center', gap: 14, padding: '14px 36px', borderRadius: 999, background: it.color || C.gold, border: `4px solid ${OUT}`,
      boxShadow: '0 8px 0 rgba(0,0,0,.25)', fontFamily: FONT, fontWeight: 700, fontSize: it.fs || 42, color: OUT, whiteSpace: 'nowrap'}}>
      {it.icon}{it.text}
    </div>
  );
};
const Stamp: React.FC<{it: Item; f: number}> = ({it, f}) => {
  const {s, o} = anim(it, f);
  const col = it.color || C.red;
  return (
    <div style={{position: 'absolute', left: it.x, top: it.y, zIndex: 7, opacity: o, transform: `translate(-50%,-50%) rotate(${it.rot ?? -7}deg) scale(${1 + (1 - s) * 1.2})`,
      border: `10px solid ${col}`, borderRadius: 26, padding: '14px 40px', color: col, background: 'rgba(255,255,255,.94)', fontFamily: FONT, fontWeight: 700,
      fontSize: it.fs || 84, whiteSpace: 'pre-line', textAlign: 'center', lineHeight: 1.15}}>
      {it.text}
    </div>
  );
};
const Note: React.FC<{it: Item; f: number}> = ({it, f}) => {
  const {s, o} = anim(it, f);
  const quote = it.style === 'quote';
  return (
    <div style={{position: 'absolute', left: it.x, top: it.y, zIndex: 6, opacity: o, transform: `translate(-50%,-50%) rotate(${it.rot ?? -2}deg) scale(${0.7 + 0.3 * s})`,
      width: it.w || 780, padding: '46px 42px 38px', borderRadius: 30, background: quote ? '#fffdf5' : it.color || '#fff3b0', border: `5px solid ${OUT}`,
      boxShadow: '0 14px 0 rgba(0,0,0,.22)', fontFamily: FONT, fontWeight: 700, fontSize: it.fs || 48, lineHeight: 1.38, color: OUT, textAlign: quote ? 'center' : 'left', whiteSpace: 'pre-line'}}>
      {!quote && <div style={{position: 'absolute', top: -22, left: '50%', width: 40, height: 40, marginLeft: -20, borderRadius: '50%', background: C.red, border: `4px solid ${OUT}`}} />}
      {quote && <div style={{fontSize: 130, lineHeight: 0.6, color: C.gold, height: 50}}>“</div>}
      {it.title && <div style={{fontSize: 34, opacity: 0.65, marginBottom: 10}}>{it.title}</div>}
      {rich(it.text || '', C.red)}
    </div>
  );
};
const NodeEl: React.FC<{it: Item; f: number}> = ({it, f}) => {
  const {s, o, a} = anim(it, f);
  const an = it.anim || 'pop';
  const ty = (an === 'float' ? Math.sin(a / 12) * 12 : 0) + (an === 'slide' ? (1 - s) * 90 : 0);
  return (
    <div style={{position: 'absolute', left: it.x, top: it.y, zIndex: 4, opacity: o, transform: `translate(-50%,-50%) translateY(${ty}px) scale(${an === 'none' ? 1 : 0.5 + 0.5 * s}) rotate(${it.rot || 0}deg)`}}>
      {it.node}
    </div>
  );
};
const Bubble: React.FC<{it: Item; f: number}> = ({it, f}) => {
  const {s, o} = anim(it, f);
  const w = it.w ?? 860, fs = it.fs ?? 44, x = it.x, y = it.y;
  const chars = (it.text || '').replace(/\*/g, '').length;
  const lines = Math.max(1, Math.ceil((chars * fs * 0.58) / (w - 90)));
  const h = it.h ?? (it.node ? 240 : lines * fs * 1.38 + 64);
  const bg = it.color || '#fff';
  const hasTail = it.tx !== undefined && it.ty !== undefined;
  const down = hasTail ? it.ty! > y : true;
  const by = down ? y + h / 2 : y - h / 2;
  const bx = hasTail ? Math.min(Math.max(it.tx!, x - w / 2 + 90), x + w / 2 - 90) : x;
  let tipX = bx, tipY = by;
  if (hasTail) {
    const dx = it.tx! - bx, dy = it.ty! - by, len = Math.hypot(dx, dy) || 1, m = Math.min(len, 170);
    tipX = bx + (dx / len) * m; tipY = by + (dy / len) * m;
  }
  const sg = down ? 1 : -1;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, zIndex: 8, opacity: o, transformOrigin: `${bx}px ${by}px`, transform: `scale(${0.55 + 0.45 * s})`}}>
      <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '0 36px', background: bg, border: `${it.whisper ? 4 : 5}px ${it.whisper ? 'dashed' : 'solid'} ${OUT}`, borderRadius: it.thought ? 90 : 44,
        boxShadow: '0 10px 0 rgba(0,0,0,.2)', fontFamily: FONT, fontWeight: 600, fontSize: fs, lineHeight: 1.36, textAlign: 'center', color: OUT, whiteSpace: 'pre-line'}}>
        {it.node || rich(it.text || '', C.red)}
      </div>
      {hasTail && !it.thought && (
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <polygon points={`${bx - 30},${by - 7 * sg} ${bx + 30},${by - 7 * sg} ${tipX},${tipY}`} fill={bg} />
          <polyline points={`${bx - 30},${by} ${tipX},${tipY} ${bx + 30},${by}`} fill="none" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        </svg>
      )}
      {hasTail && it.thought && (
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {[[0.25, 20], [0.6, 14], [0.95, 9]].map((c, i) => (
            <circle key={i} cx={bx + (tipX - bx) * c[0]} cy={by + (tipY - by) * c[0] + 14 * sg} r={c[1]} fill={bg} stroke={OUT} strokeWidth={4} />
          ))}
        </svg>
      )}
    </div>
  );
};

export const Overlays: React.FC<{items: Item[]}> = ({items}) => {
  const f = useCurrentFrame();
  return (
    <>
      {items.map((it, i) => {
        const nm = it.snd === undefined ? DEF_SND[it.k] : it.snd;
        return nm ? <Sfx key={'s' + i} at={it.at} name={nm} vol={DEF_VOL[it.k] || 0.3} /> : null;
      })}
      {items.map((it, i) => {
        if (f < it.at || f > it.to) return null;
        if (it.k === 'pill') return <Pill key={i} it={it} f={f} />;
        if (it.k === 'stamp') return <Stamp key={i} it={it} f={f} />;
        if (it.k === 'note') return <Note key={i} it={it} f={f} />;
        if (it.k === 'bubble') return <Bubble key={i} it={it} f={f} />;
        return <NodeEl key={i} it={it} f={f} />;
      })}
    </>
  );
};

const hi = (w: string) => KEYS.some((k) => w.includes(k));
export const Caption: React.FC<{i: number; items: Item[]; quiet?: number[][]}> = ({i, items, quiet = []}) => {
  const f = useCurrentFrame();
  const t = (f + sceneFrom(i)) / FPS;
  if (items.some((it) => isQuiet(it) && f >= it.at - 2 && f <= it.to + 2)) return null;
  if (quiet.some((q) => f >= q[0] && f <= q[1])) return null;
  const cap = CAPS.find((c) => t >= c[0] && t < c[1]);
  if (!cap) return null;
  const a = (t - cap[0]) * FPS;
  const sp = spring({frame: a, fps: FPS, config: {damping: 14, stiffness: 200, mass: 0.5}});
  const text = cap[2];
  const fs = Math.max(38, Math.min(56, 940 / (text.length * 0.55)));
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 250, display: 'flex', justifyContent: 'center', zIndex: 9, opacity: Math.min(1, a / 3), transform: `translateY(${(1 - Math.min(1, sp)) * 26}px) scale(${0.9 + 0.1 * Math.min(1.05, sp)})`}}>
      <div style={{padding: '10px 32px', borderRadius: 34, background: 'rgba(20,24,40,.55)', fontFamily: FONT, fontWeight: 700, fontSize: fs, whiteSpace: 'nowrap', color: '#fff'}}>
        {text.split(' ').map((w, j) => (
          <span key={j} style={{color: hi(w) ? C.gold : '#fff', textShadow: '0 3px 0 #000'}}>{w}{' '}</span>
        ))}
      </div>
    </div>
  );
};

export const Cam: React.FC<{zoom?: number[][]; shake?: number[][]; children?: React.ReactNode}> = ({zoom, shake, children}) => {
  const f = useCurrentFrame();
  let sc = 1, fx = 540, fy = 960;
  if (zoom && zoom.length) {
    sc = kf(f, zoom.map((z) => [z[0], z[1]]));
    fx = kf(f, zoom.map((z) => [z[0], z[2] ?? 540]));
    fy = kf(f, zoom.map((z) => [z[0], z[3] ?? 960]));
  }
  let dx = 0, dy = 0;
  if (shake) for (const s of shake) if (f >= s[0] && f <= s[1]) { dx += Math.sin(f * 2.7) * s[2]; dy += Math.cos(f * 3.3) * s[2]; }
  return (
    <AbsoluteFill style={{transformOrigin: `${fx}px ${fy}px`, transform: `translate(${dx}px,${dy}px) scale(${sc})`}}>{children}</AbsoluteFill>
  );
};

export const Shell: React.FC<{i: number; items: Item[]; quiet?: number[][]; sfx?: {at: number; name: string; vol?: number}[]; rain?: number; rainFrom?: number; out?: boolean; children?: React.ReactNode}> = ({i, items, quiet, sfx = [], rain, rainFrom = 0, out, children}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const r = interpolate(f, [0, 12], [0, 85], {extrapolateRight: 'clamp'});
  const fade = out ? interpolate(f, [durationInFrames - 20, durationInFrames], [1, 0], {extrapolateLeft: 'clamp'}) : 1;
  return (
    <AbsoluteFill style={{background: '#000', clipPath: i === 0 ? undefined : `circle(${r}% at 50% 55%)`, opacity: fade}}>
      {children}
      <Overlays items={items} />
      <Caption i={i} items={items} quiet={quiet} />
      {i > 0 && <Sfx at={0} name="whoosh" vol={0.3} />}
      {sfx.map((s, k) => <Sfx key={k} at={s.at} name={s.name} vol={s.vol ?? 0.3} />)}
      {rain ? <Sequence from={Math.max(0, rainFrom)} layout="none"><Audio src={staticFile('sfx/rain.wav')} loop volume={rain} /></Sequence> : null}
    </AbsoluteFill>
  );
};

export const Avatar: React.FC<{look: string; size?: number; expr?: any; talk?: number[][]; ring?: boolean}> = ({look, size = 280, expr = 'neutral', talk, ring}) => {
  const f = useCurrentFrame();
  return (
    <div style={{width: size, height: size, borderRadius: '50%', border: `8px solid ${OUT}`, background: '#cfe3ff', overflow: 'hidden', boxSizing: 'border-box',
      boxShadow: ring ? `0 0 0 ${10 + (f % 20)}px rgba(255,255,255,${0.5 - (f % 20) / 50})` : '0 10px 0 rgba(0,0,0,.2)'}}>
      <Character look={look} box={[40, 12, 160, 160]} expr={expr} talk={talk} />
    </div>
  );
};

export const Count: React.FC<{a: number; b: number; to: number}> = ({a, b, to}) => {
  const f = useCurrentFrame();
  return <>{bn(Math.round(kf(f, [[a, 0], [b, to]])))}</>;
};
