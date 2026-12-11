import React from 'react';
import {useCurrentFrame} from 'remotion';
import {OUT} from '../theme';

const SW = 1.2;
export type Expr = 'neutral' | 'happy' | 'sad' | 'angry' | 'surprised' | 'worried' | 'cry' | 'relief' | 'smirk';
export type Pose = 'idle' | 'walk' | 'phone' | 'point' | 'hold' | 'wave' | 'open' | 'think' | 'umb' | 'reach';

// [[frame, value], ...] কীফ্রেম থেকে বর্তমান মান
function pick(v: any, f: number): any {
  if (!Array.isArray(v)) return v;
  let r = v[0][1];
  for (const k of v) if (f >= k[0]) r = k[1];
  return r;
}
const inWin = (w: any, f: number) => !!w && w.some((x: number[]) => f >= x[0] && f <= x[1]);

const POSES: Record<string, {L: number[]; R: number[]}> = {
  idle: {L: [8, -4], R: [8, -4]},
  walk: {L: [8, -8], R: [8, -8]},
  phone: {L: [8, -4], R: [35, -115]},
  point: {L: [8, -4], R: [85, -4]},
  hold: {L: [28, -105], R: [28, -105]},
  wave: {L: [8, -4], R: [150, -12]},
  open: {L: [55, -35], R: [55, -35]},
  think: {L: [8, -4], R: [30, -150]},
  umb: {L: [8, -4], R: [160, -5]},
  reach: {L: [8, -4], R: [75, -30]},
};

export const LOOKS: Record<string, any> = {
  nasir: {skin: '#b98a63', hair: '#1b1b1b', hs: 'short', top: '#ffffff', pants: '#2b2b2b', shoes: '#3b3b3b', full: true, vest: true, bag: true, stache: '#2a2a2a'},
  shafiq: {skin: '#c99a76', hair: '#3a3a3a', hs: 'thin', top: '#b9bfc9', pants: '#1f2f5c', shoes: '#222', full: true, glasses: true, belly: true, id: true},
  salma: {skin: '#d9a982', hair: '#2a2a2a', hs: 'cover', top: '#b79ad6', pants: '#b79ad6', shoes: '#8a5a36', saree: true, bindi: true, bangle: '#f2c200', wide: 1.1, lash: true},
  tisha: {skin: '#f1d0b3', hair: '#1f1a1a', hs: 'braid', top: '#f6c928', pants: '#f2b705', shoes: '#8b5a2b', kameez: true, dupatta: true, bangle: '#e11d48', lash: true},
  aziz: {skin: '#c8966f', hair: '#222', hs: 'short', top: '#8a5a36', pants: '#8b8f98', shoes: '#333', full: true, plaid: true, stubble: true, sbag: true},
  kalam: {skin: '#b58662', hair: '#9a9a9a', hs: 'short', top: '#c3a45a', pants: '#b79b4e', shoes: '#2b2b2b', full: true, cap: true, stache: '#8c8c8c', belt: true},
  x1: {skin: '#d1a07a', hair: '#222', hs: 'short', top: '#4ea8de', pants: '#374151', shoes: '#222', full: true},
  x2: {skin: '#b98a63', hair: '#2a2a2a', hs: 'short', top: '#7bc47f', pants: '#1f2937', shoes: '#222', full: true, glasses: true},
  x3: {skin: '#e0b48f', hair: '#3a2a1a', hs: 'short', top: '#e76f51', pants: '#3d405b', shoes: '#222', full: true},
};

const Cap: React.FC<{len: number; w: number; fill: string}> = ({len, w, fill}) => (
  <>
    <line x1={0} y1={0} x2={0} y2={len} stroke={OUT} strokeWidth={w + SW * 2} strokeLinecap="round" />
    <line x1={0} y1={0} x2={0} y2={len} stroke={fill} strokeWidth={w} strokeLinecap="round" />
  </>
);

const ArmG: React.FC<any> = ({sx, sy, a1, a2, sign, sleeve, fore, skin, hold, bangle}) => {
  const t1 = sign * a1, t2 = sign * a2;
  return (
    <g transform={`translate(${sx} ${sy}) rotate(${t1})`}>
      <Cap len={62} w={22} fill={sleeve} />
      <g transform={`translate(0 62) rotate(${t2})`}>
        <Cap len={54} w={19} fill={fore} />
        {bangle && [30, 37, 44].map((y) => <rect key={y} x={-10.5} y={y} width={21} height={4.5} rx={2} fill={bangle} stroke={OUT} strokeWidth={0.8} />)}
        <circle cx={0} cy={56} r={12} fill={skin} stroke={OUT} strokeWidth={SW} />
        {hold && <g transform={`translate(0 56) rotate(${-(t1 + t2)})`}>{hold}</g>}
      </g>
    </g>
  );
};

const LegG: React.FC<any> = ({hx, hy, len, w, ang, fill, shoe, dir}) => (
  <g transform={`translate(${hx} ${hy}) rotate(${ang})`}>
    <Cap len={len} w={w} fill={fill} />
    <ellipse cx={dir * 5} cy={len + 11} rx={17} ry={9} fill={shoe} stroke={OUT} strokeWidth={SW} />
  </g>
);

const BROWS: Record<string, number[]> = {
  neutral: [0, 0, 0], happy: [0, 0, -3], sad: [-18, 18, 0], worried: [-14, 14, -2], angry: [20, -20, 3],
  surprised: [0, 0, -9], cry: [-20, 20, 0], relief: [-8, 8, 0], smirk: [0, -10, 0],
};

export const Character: React.FC<any> = (p) => {
  const f = useCurrentFrame();
  const L = LOOKS[p.look] || LOOKS.x1;
  const sd = p.seed || 0;
  const expr: Expr = pick(p.expr ?? 'neutral', f);
  const pose: string = pick(p.pose ?? 'idle', f);
  const talking = inWin(p.talk, f);
  const trem = inWin(p.tremble, f) || !!p.trembleAll;
  const walk = pose === 'walk';
  const bob = walk ? Math.abs(Math.sin((f + sd) / 3)) * 8 : Math.sin((f + sd * 7) / 14) * 3.5;
  const jx = trem ? Math.sin(f * 2.9) * 2.6 : 0;
  const jy = trem ? Math.cos(f * 3.7) * 1.6 : 0;
  const blink = (f + sd * 37) % 110 < 4 ? 0.1 : 1;
  const P = POSES[pose] || POSES.idle;
  let aL = p.armL || P.L, aR = p.armR || P.R;
  const sw = walk ? Math.sin(f / 3.2 + sd) * 26 : 0;
  if (walk) { aL = [10 + sw, -8]; aR = [10 - sw, -8]; }
  const legSw = walk ? Math.sin(f / 3.2 + sd) * 24 : 0;
  const gaze = p.gaze || [0, 1];
  const wd = L.wide || 1;
  const hipY = L.kameez ? 300 : 255;
  const legLen = L.kameez ? 78 : 118;
  const legW = L.kameez ? 30 : 26;
  const fore = L.full ? L.top : L.skin;
  const sleeve = L.saree ? '#9c6fd1' : L.top;
  const tint = L.plaid ? 'url(#plaid)' : L.top;

  // মুখ
  let mouth: React.ReactNode;
  if (talking) {
    const sh = [1, 2, 1, 0, 2, 1][Math.floor((f + sd) / 3) % 6];
    mouth = <ellipse cx={120} cy={115} rx={[7, 9, 10][sh]} ry={[3, 7, 12][sh]} fill="#7a2530" stroke={OUT} strokeWidth={SW} />;
  } else {
    const st = {fill: 'none', stroke: OUT, strokeWidth: 2.4, strokeLinecap: 'round' as const};
    if (expr === 'happy') mouth = <path d="M103 107 Q120 134 137 107 Q120 114 103 107Z" fill="#fff" stroke={OUT} strokeWidth={SW + 0.6} strokeLinejoin="round" />;
    else if (expr === 'sad' || expr === 'cry') mouth = <path d="M106 120 Q120 106 134 120" {...st} />;
    else if (expr === 'angry') mouth = <path d="M106 118 Q120 108 134 118" {...st} />;
    else if (expr === 'worried') mouth = <path d="M107 117 Q113 112 120 117 Q127 122 133 117" {...st} />;
    else if (expr === 'surprised') mouth = <ellipse cx={120} cy={117} rx={8} ry={11} fill="#7a2530" stroke={OUT} strokeWidth={SW} />;
    else if (expr === 'relief') mouth = <path d="M106 110 Q120 124 134 110" {...st} />;
    else if (expr === 'smirk') mouth = <path d="M108 114 Q122 117 134 108" {...st} />;
    else mouth = <path d="M107 113 Q120 115 133 113" {...st} />;
  }
  const closedEyes = expr === 'happy' || expr === 'relief';
  const eyeRy = expr === 'surprised' ? 13 : 11;
  const br = BROWS[expr] || BROWS.neutral;

  const s = p.scale ?? 2.2;
  const box = p.box;
  const style: any = box
    ? {width: '100%', height: '100%', display: 'block'}
    : {position: 'absolute', left: p.x - 120 * s, top: p.y - 400 * s, width: 240 * s, height: 440 * s, overflow: 'visible', opacity: p.opacity ?? 1,
       transform: `${p.flip ? 'scaleX(-1) ' : ''}rotate(${p.tilt || 0}deg)`, transformOrigin: '50% 90%'};

  return (
    <svg viewBox={box ? box.join(' ') : '0 0 240 440'} style={style}>
      {L.plaid && (
        <defs>
          <pattern id="plaid" width="16" height="16" patternUnits="userSpaceOnUse">
            <rect width="16" height="16" fill="#8a5a36" />
            <path d="M0 8H16M8 0V16" stroke="#5e3a1f" strokeWidth="3" opacity=".6" />
          </pattern>
        </defs>
      )}
      <g transform={`translate(${jx} ${jy - bob})`}>
        {/* ব্যাগ (পেছনে) */}
        {L.bag && <rect x={60} y={138} width={120} height={112} rx={22} fill="#2f6fd8" stroke={OUT} strokeWidth={SW} />}
        {/* পা */}
        {!L.saree && (
          <>
            <LegG hx={100} hy={hipY} len={legLen} w={legW} ang={2 + legSw} fill={L.pants} shoe={L.shoes} dir={-1} />
            <LegG hx={140} hy={hipY} len={legLen} w={legW} ang={-2 - legSw} fill={L.pants} shoe={L.shoes} dir={1} />
          </>
        )}
        {/* শরীর */}
        <g transform={`translate(120 0) scale(${wd} 1) translate(-120 0)`}>
          {L.saree ? (
            <>
              <path d="M80 195 L64 392 Q120 404 176 392 L160 195Z" fill={L.top} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
              <path d="M65.5 372 L174.5 372 L176 392 Q120 404 64 392Z" fill="#2e9d5b" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
              <ellipse cx={102} cy={398} rx={14} ry={6} fill={L.shoes} stroke={OUT} strokeWidth={SW} />
              <ellipse cx={138} cy={398} rx={14} ry={6} fill={L.shoes} stroke={OUT} strokeWidth={SW} />
              <rect x={76} y={130} width={88} height={78} rx={28} fill="#9c6fd1" stroke={OUT} strokeWidth={SW} />
              <path d="M84 132 L116 132 L176 300 L142 306Z" fill="#c9b0ec" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
              <path d="M116 132 L176 300" stroke="#2e9d5b" strokeWidth={6} />
            </>
          ) : (
            <rect x={76} y={130} width={88} height={L.kameez ? 175 : 130} rx={30} fill={tint} stroke={OUT} strokeWidth={SW} />
          )}
          {L.belly && <ellipse cx={120} cy={222} rx={54} ry={38} fill={L.top} stroke={OUT} strokeWidth={SW} />}
          {L.vest && (
            <>
              <path d="M78 134 L110 134 L112 258 L92 258 Q78 256 76 240Z" fill="#ff8a1f" stroke={OUT} strokeWidth={SW} />
              <path d="M162 134 L130 134 L128 258 L148 258 Q162 256 164 240Z" fill="#ff8a1f" stroke={OUT} strokeWidth={SW} />
              <rect x={78} y={205} width={33} height={8} fill="#ffe08a" />
              <rect x={129} y={205} width={33} height={8} fill="#ffe08a" />
              <rect x={86} y={158} width={18} height={20} rx={2} fill="#fff" stroke={OUT} strokeWidth={SW} />
              <path d="M90 156 L100 156" stroke="#bbb" strokeWidth={3} />
              <path d="M92 134 L96 190 M148 134 L144 190" stroke="#1d4fa8" strokeWidth={7} />
            </>
          )}
          {L.id && (
            <>
              <path d="M104 130 L120 176 L136 130" fill="none" stroke={OUT} strokeWidth={2.4} />
              <rect x={109} y={174} width={22} height={28} rx={3} fill="#fff" stroke={OUT} strokeWidth={SW} />
              <rect x={109} y={174} width={22} height={8} fill="#3a86ff" />
            </>
          )}
          {L.belt && (
            <>
              <rect x={76} y={238} width={88} height={10} fill="#5b4636" stroke={OUT} strokeWidth={SW} />
              <rect x={112} y={236} width={16} height={14} fill="#e0b400" stroke={OUT} strokeWidth={SW} />
              <rect x={86} y={158} width={22} height={20} fill="none" stroke={OUT} strokeWidth={SW} />
              <rect x={132} y={158} width={22} height={20} fill="none" stroke={OUT} strokeWidth={SW} />
            </>
          )}
          {L.kameez && <rect x={76} y={288} width={88} height={10} fill="#e9a400" stroke={OUT} strokeWidth={SW} />}
          {L.sbag && (
            <>
              <path d="M84 132 L162 250" stroke="#1a1a1a" strokeWidth={7} />
              <rect x={150} y={228} width={40} height={36} rx={6} fill="#1f1f1f" stroke={OUT} strokeWidth={SW} />
            </>
          )}
        </g>
        {L.dupatta && (
          <>
            <path d="M82 128 Q120 156 158 128 L162 150 Q120 182 78 150Z" fill="#fff" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M78 150 L102 156 L98 296 L72 290Z" fill="#fff" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
          </>
        )}
        {L.hs === 'braid' && <path d="M160 96 Q192 150 174 250" fill="none" stroke={OUT} strokeWidth={17} strokeLinecap="round" />}
        {L.hs === 'braid' && <path d="M160 96 Q192 150 174 250" fill="none" stroke={L.hair} strokeWidth={13} strokeLinecap="round" strokeDasharray="10 4" />}
        {/* হাত */}
        <ArmG sx={80} sy={150} a1={aL[0]} a2={aL[1]} sign={1} sleeve={sleeve} fore={fore} skin={L.skin} hold={p.holdL} bangle={L.bangle} />
        <ArmG sx={160} sy={150} a1={aR[0]} a2={aR[1]} sign={-1} sleeve={sleeve} fore={fore} skin={L.skin} hold={p.holdR} bangle={L.bangle} />
        {/* ঘাড়, মাথা */}
        <rect x={110} y={122} width={20} height={18} fill={L.skin} stroke={OUT} strokeWidth={SW} />
        <circle cx={75} cy={90} r={8} fill={L.skin} stroke={OUT} strokeWidth={SW} />
        <circle cx={165} cy={90} r={8} fill={L.skin} stroke={OUT} strokeWidth={SW} />
        <ellipse cx={120} cy={85} rx={46} ry={50} fill={L.skin} stroke={OUT} strokeWidth={SW} />
        {L.stubble && <path d="M76 92 Q80 140 120 140 Q160 140 164 92 Q150 122 120 124 Q90 122 76 92Z" fill="#3a3a3a" opacity={0.5} />}
        {/* চুল */}
        {(L.hs === 'short' || L.hs === 'braid') && !p.helmet && (
          <path d="M74 82 Q70 34 120 32 Q170 34 166 82 Q150 54 120 56 Q90 54 74 82Z" fill={L.hair} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        )}
        {L.hs === 'thin' && (
          <>
            <path d="M76 84 Q68 56 86 44 Q82 66 84 86Z" fill={L.hair} stroke={OUT} strokeWidth={SW} />
            <path d="M164 84 Q172 56 154 44 Q158 66 156 86Z" fill={L.hair} stroke={OUT} strokeWidth={SW} />
            <path d="M100 38 Q120 30 140 38" fill="none" stroke={L.hair} strokeWidth={4} strokeLinecap="round" />
          </>
        )}
        {L.hs === 'cover' && (
          <path d="M68 94 Q62 28 120 26 Q178 28 172 94 Q152 62 120 62 Q88 62 68 94Z" fill="#b79ad6" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        )}
        {L.cap && (
          <>
            <path d="M72 66 Q74 28 120 26 Q166 28 168 66 Q120 56 72 66Z" fill="#fff" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M72 66 Q120 80 168 66" fill="none" stroke={OUT} strokeWidth={3} />
          </>
        )}
        {p.helmet && (
          <>
            <path d="M68 76 Q70 22 120 20 Q170 22 172 76 Z" fill="#222" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M84 40 Q100 28 120 28" fill="none" stroke="#777" strokeWidth={4} strokeLinecap="round" />
            <path d="M70 76 Q120 92 170 76" fill="none" stroke="#111" strokeWidth={6} />
          </>
        )}
        {/* মুখ */}
        {[102, 138].map((ex, k) => (
          <g key={ex} transform={`translate(${ex} 84)`}>
            {closedEyes ? (
              <path d="M-9 3 Q0 -8 9 3" fill="none" stroke={OUT} strokeWidth={2.6} strokeLinecap="round" />
            ) : (
              <g transform={`scale(1 ${blink})`}>
                <ellipse cx={0} cy={0} rx={9} ry={eyeRy} fill="#fff" stroke={OUT} strokeWidth={SW} />
                <circle cx={gaze[0] * 3} cy={gaze[1] * 2} r={5} fill="#1a1a1a" />
                <circle cx={gaze[0] * 3 + 1.6} cy={gaze[1] * 2 - 1.6} r={1.5} fill="#fff" />
              </g>
            )}
            {L.lash && <path d={k === 0 ? 'M-9 -4 L-14 -8' : 'M9 -4 L14 -8'} stroke={OUT} strokeWidth={2} strokeLinecap="round" />}
            <line x1={-11} y1={0} x2={11} y2={0} stroke={OUT} strokeWidth={4} strokeLinecap="round"
              transform={`translate(0 ${-22 + br[2]}) rotate(${k === 0 ? br[0] : br[1]})`} />
          </g>
        ))}
        {expr === 'cry' && [98, 142].map((x, i) => {
          const ty = (f * 1.4 + i * 9) % 38;
          return <ellipse key={x} cx={x} cy={98 + ty} rx={4} ry={6} fill="#5bc0ff" stroke={OUT} strokeWidth={0.8} opacity={1 - ty / 40} />;
        })}
        {L.bindi && <circle cx={120} cy={62} r={3.6} fill="#111" />}
        {mouth}
        {L.stache && <path d="M101 105 Q111 99 120 105 Q129 99 139 105 Q129 112 120 108 Q111 112 101 105Z" fill={L.stache} />}
        {L.glasses && (
          <g fill="rgba(255,255,255,.22)" stroke={OUT} strokeWidth={3}>
            <circle cx={102} cy={84} r={16} /><circle cx={138} cy={84} r={16} />
            <path d="M118 84 H122 M86 82 L76 80 M154 82 L164 80" fill="none" />
          </g>
        )}
        {p.wet && [72, 168, 150].map((x, i) => {
          const ph = (f * 1.6 + i * 17) % 50;
          return <ellipse key={x} cx={x} cy={40 + ph * 1.7} rx={3} ry={5} fill="#5bc0ff" opacity={1 - ph / 50} />;
        })}
        {p.sweat && <path d="M170 56 Q176 68 170 74 Q164 68 170 56Z" fill="#7dd3fc" stroke={OUT} strokeWidth={1} />}
      </g>
    </svg>
  );
};

// হাতে ধরার প্রপস (হাতের স্থানাঙ্কে, সবসময় সোজা)
export const PhoneProp: React.FC<{screen?: string}> = ({screen = '#6fe7a0'}) => (
  <g><rect x={-11} y={-32} width={22} height={40} rx={5} fill="#222" /><rect x={-8} y={-28} width={16} height={30} rx={2} fill={screen} /></g>
);
export const ParcelProp: React.FC = () => (
  <g>
    <rect x={-24} y={-40} width={48} height={40} rx={4} fill="#f48fb1" stroke={OUT} strokeWidth={1.6} />
    <path d="M0 -40 V0 M-24 -20 H24" stroke="#fff" strokeWidth={5} />
  </g>
);
export const HelmetProp: React.FC = () => (
  <g><path d="M-22 -2 Q-22 -34 0 -34 Q22 -34 22 -2 Z" fill="#222" stroke={OUT} strokeWidth={1.6} /><path d="M-12 -24 Q-6 -30 2 -30" stroke="#888" strokeWidth={3} fill="none" strokeLinecap="round" /></g>
);
export const PaperProp: React.FC = () => (
  <g><rect x={-16} y={-34} width={32} height={40} rx={2} fill="#fff" stroke={OUT} strokeWidth={1.4} /><path d="M-10 -26H10M-10 -18H10M-10 -10H4" stroke="#999" strokeWidth={2} /></g>
);
export const UmbrellaProp: React.FC = () => (
  <g>
    <line x1={0} y1={6} x2={0} y2={-90} stroke={OUT} strokeWidth={4} strokeLinecap="round" />
    <path d="M-85 -88 Q0 -170 85 -88 Q64 -98 43 -88 Q21 -98 0 -88 Q-21 -98 -43 -88 Q-64 -98 -85 -88Z" fill="#2b2b2b" stroke={OUT} strokeWidth={2} strokeLinejoin="round" />
  </g>
);
