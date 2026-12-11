import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {OUT, FONT} from '../theme';

const Sv: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill><svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice">{children}</svg></AbsoluteFill>
);
const ol: any = {stroke: OUT, strokeWidth: 5, strokeLinejoin: 'round'};

export const OfficeBG: React.FC<{night?: boolean; door?: boolean}> = ({night, door}) => (
  <Sv>
    <defs><linearGradient id="of-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf3da" /><stop offset="1" stopColor="#f1dcb4" /></linearGradient></defs>
    <rect width="1080" height="1920" fill="url(#of-w)" />
    <rect y="1230" width="1080" height="690" fill="#c9a579" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M0 ${1310 + i * 100}H1080`} stroke="#b08a5f" strokeWidth="4" />)}
    <path d="M0 1230H1080" {...ol} />
    <rect x="70" y="250" width="300" height="380" rx="14" fill={night ? '#16224f' : '#bfe6ff'} {...ol} />
    <path d="M220 250V630M70 440H370" {...ol} />
    {night ? <circle cx="300" cy="330" r="26" fill="#fff6c8" /> : <ellipse cx="150" cy="340" rx="55" ry="26" fill="#fff" />}
    <rect x="620" y="240" width="380" height="440" rx="10" fill="#fff" {...ol} />
    <rect x="650" y="270" width="320" height="46" fill="#ffd166" stroke={OUT} strokeWidth="3" />
    {[0, 1, 2, 3].map((i) => <g key={i}><rect x="660" y={350 + i * 80} width={120 + ((i * 70) % 160)} height="26" fill={['#4ea8de', '#7bc47f', '#e76f51', '#b79ad6'][i]} stroke={OUT} strokeWidth="3" /><path d={`M660 ${396 + i * 80}H950`} stroke="#ddd" strokeWidth="3" /></g>)}
    <rect x="60" y="866" width="470" height="16" fill="#8a5a36" {...ol} />
    {[[80, 790, 110, 76, '#d9a066'], [210, 806, 90, 60, '#c98a50'], [320, 780, 120, 86, '#e0b27a'], [450, 812, 70, 54, '#d9a066']].map((b, i) => <rect key={i} x={b[0] as number} y={b[1] as number} width={b[2] as number} height={b[3] as number} fill={b[4] as string} stroke={OUT} strokeWidth="4" />)}
    <rect x="60" y="1000" width="470" height="16" fill="#8a5a36" {...ol} />
    {[[90, 930, 120, 70, '#f48fb1'], [240, 944, 100, 56, '#d9a066'], [370, 924, 130, 76, '#c98a50']].map((b, i) => <rect key={i} x={b[0] as number} y={b[1] as number} width={b[2] as number} height={b[3] as number} fill={b[4] as string} stroke={OUT} strokeWidth="4" />)}
    <rect x="0" y="1090" width="1080" height="160" fill="#9a6a3f" {...ol} />
    <rect x="0" y="1066" width="1080" height="30" fill="#b98350" {...ol} />
    {door && <g><rect x="800" y="640" width="230" height="590" rx="10" fill="#bfe6ff" {...ol} /><path d="M915 640V1230" {...ol} /><circle cx="900" cy="940" r="9" fill={OUT} /><circle cx="930" cy="940" r="9" fill={OUT} /></g>}
    {night && <rect width="1080" height="1920" fill="#0b1030" opacity=".42" />}
  </Sv>
);

export const RoomBG: React.FC = () => (
  <Sv>
    <rect width="1080" height="1920" fill="#cfd6e4" />
    <rect y="1250" width="1080" height="670" fill="#8d97ad" />
    <path d="M0 1250H1080" {...ol} />
    <rect x="70" y="330" width="260" height="330" fill="#fff" {...ol} />
    <rect x="90" y="350" width="220" height="60" fill="#e63946" stroke={OUT} strokeWidth="3" />
    {[0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3, 4, 5].map((c) => <rect key={r + '-' + c} x={96 + c * 34} y={430 + r * 40} width="26" height="30" fill="#eee" stroke="#999" strokeWidth="2" />))}
    <rect x="700" y="1000" width="330" height="40" fill="#8a5a36" {...ol} />
    <rect x="720" y="1040" width="24" height="210" fill="#8a5a36" {...ol} /><rect x="990" y="1040" width="24" height="210" fill="#8a5a36" {...ol} />
    <path d="M840 1000 L860 900 L930 900 L950 1000Z" fill="#ffd166" {...ol} />
    <rect x="880" y="1000" width="12" height="0" />
    <rect width="1080" height="1920" fill="#0b1030" opacity=".25" />
  </Sv>
);

const Bld: React.FC<{x: number; w: number; h: number; c: string; base?: number}> = ({x, w, h, c, base = 1250}) => (
  <g>
    <rect x={x} y={base - h} width={w} height={h} fill={c} {...ol} />
    {Array.from({length: Math.floor(h / 120)}).map((_, r) => Array.from({length: Math.floor(w / 90)}).map((__, k) => (
      <rect key={r + '-' + k} x={x + 24 + k * 90} y={base - h + 30 + r * 120} width="48" height="64" fill="#ffe9a8" opacity=".55" stroke={OUT} strokeWidth="3" />
    )))}
  </g>
);

export const StreetBG: React.FC<{plate?: string; dark?: number}> = ({plate, dark = 0.2}) => {
  const f = useCurrentFrame();
  return (
    <Sv>
      <defs><linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f4b63" /><stop offset="1" stopColor="#9db0c8" /></linearGradient></defs>
      <rect width="1080" height="1920" fill="url(#st-sky)" />
      {[0, 1, 2].map((i) => <ellipse key={i} cx={(i * 420 + f * 0.6) % 1500 - 200} cy={170 + i * 90} rx="260" ry="70" fill="#2f3a52" opacity=".75" />)}
      <Bld x={-20} w={280} h={760} c="#6b7a96" /><Bld x={250} w={310} h={940} c="#7f8fae" /><Bld x={560} w={250} h={640} c="#5f6e8a" /><Bld x={800} w={300} h={820} c="#74839f" />
      {plate ? (
        <g>
          <rect x="0" y="1090" width="1080" height="190" fill="#d9cbb0" {...ol} />
          <rect x="60" y="1030" width="90" height="250" fill="#b9a78a" {...ol} /><rect x="930" y="1030" width="90" height="250" fill="#b9a78a" {...ol} />
          <rect x="330" y="1110" width="420" height="150" rx="16" fill="#fff" stroke="#1d4fa8" strokeWidth="8" />
          <text x="540" y="1228" textAnchor="middle" fontSize="130" fontWeight="700" fill="#1d4fa8" fontFamily={FONT}>{plate}</text>
        </g>
      ) : null}
      <rect y="1280" width="1080" height="70" fill="#9aa3b2" {...ol} />
      <rect y="1350" width="1080" height="570" fill="#5b6372" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={i * 300 + 40} y="1640" width="150" height="14" fill="#e8e8e8" opacity=".8" />)}
      <ellipse cx="260" cy="1790" rx="170" ry="26" fill="#8fa3bd" opacity=".55" /><ellipse cx="800" cy="1730" rx="140" ry="22" fill="#8fa3bd" opacity=".55" />
      <rect width="1080" height="1920" fill={`rgba(20,30,60,${dark})`} />
    </Sv>
  );
};

export const Rain: React.FC<{amt?: number}> = ({amt = 1}) => {
  const f = useCurrentFrame();
  const n = Math.round(70 * amt);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice">
        {Array.from({length: n}).map((_, i) => {
          const x = (i * 97) % 1100 - 10, y = ((i * 211 + f * 44) % 2000) - 60;
          return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 62} stroke="#d6ebff" strokeWidth={3} opacity={0.55} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

const Rick: React.FC<{x: number; c: string}> = ({x, c}) => (
  <g transform={`translate(${x} 1480)`}>
    <path d="M0 0 Q60 -90 150 -20 L150 0Z" fill={c} {...ol} /><rect x="10" y="0" width="140" height="40" fill="#ffd166" {...ol} />
    <circle cx="30" cy="48" r="30" fill="#444" {...ol} /><circle cx="130" cy="48" r="30" fill="#444" {...ol} />
  </g>
);
export const RideBG: React.FC = () => {
  const f = useCurrentFrame();
  const o = (v: number) => -((f * v) % 1080);
  const far = (x: number) => <g transform={`translate(${x} 0)`}><Bld x={0} w={260} h={640} c="#6b7a96" /><Bld x={280} w={300} h={820} c="#7f8fae" /><Bld x={600} w={220} h={560} c="#5f6e8a" /><Bld x={840} w={240} h={760} c="#74839f" /></g>;
  const poles = (x: number) => <g transform={`translate(${x} 0)`}>{[100, 560].map((px) => <g key={px}><rect x={px} y="900" width="16" height="400" fill="#555" {...ol} /><path d={`M${px - 60} 920 H${px + 80}`} stroke={OUT} strokeWidth="5" /></g>)}</g>;
  return (
    <Sv>
      <defs><linearGradient id="rd-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a5873" /><stop offset="1" stopColor="#a9bbd2" /></linearGradient></defs>
      <rect width="1080" height="1920" fill="url(#rd-sky)" />
      <g transform={`translate(${o(2)} 0)`}>{far(0)}{far(1080)}</g>
      <rect y="1250" width="1080" height="670" fill="#5b6372" /><rect y="1250" width="1080" height="40" fill="#9aa3b2" {...ol} />
      <g transform={`translate(${o(10)} 0)`}>{poles(0)}{poles(1080)}</g>
      <g transform={`translate(${-((f * 6) % 1500) + 1100} 0)`}><Rick x={0} c="#e76f51" /><Rick x={360} c="#2a9d8f" /><Rick x={720} c="#e9c46a" /></g>
      <g transform={`translate(${o(30)} 0)`}>{[0, 1, 2, 3].map((i) => <rect key={i} x={i * 300 + 40} y="1780" width="150" height="16" fill="#e8e8e8" />)}{[0, 1, 2, 3].map((i) => <rect key={'b' + i} x={1080 + i * 300 + 40} y="1780" width="150" height="16" fill="#e8e8e8" />)}</g>
      <rect width="1080" height="1920" fill="rgba(20,30,60,.2)" />
    </Sv>
  );
};

export const GabtoliBG: React.FC = () => (
  <Sv>
    <defs><linearGradient id="gb-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a5873" /><stop offset="1" stopColor="#a9bbd2" /></linearGradient></defs>
    <rect width="1080" height="1920" fill="url(#gb-sky)" />
    <rect x="40" y="620" width="560" height="360" rx="30" fill="#ff6b6b" {...ol} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={80 + i * 130} y="660" width="100" height="110" fill="#cfeaff" stroke={OUT} strokeWidth="4" />)}
    <circle cx="150" cy="990" r="52" fill="#333" {...ol} /><circle cx="480" cy="990" r="52" fill="#333" {...ol} />
    <rect x="0" y="1000" width="1080" height="260" fill="#d9cbb0" {...ol} />
    <rect x="260" y="1060" width="560" height="190" fill="#8a5a36" {...ol} />
    <rect x="180" y="860" width="720" height="140" rx="20" fill="#1d4fa8" {...ol} />
    <text x="540" y="950" textAnchor="middle" fontSize="70" fontWeight="700" fill="#fff" fontFamily={FONT}>গাবতলী বাস কাউন্টার</text>
    <rect y="1250" width="1080" height="670" fill="#5b6372" /><path d="M0 1250H1080" {...ol} />
    <ellipse cx="300" cy="1780" rx="190" ry="26" fill="#8fa3bd" opacity=".55" /><ellipse cx="820" cy="1690" rx="150" ry="22" fill="#8fa3bd" opacity=".55" />
    <rect width="1080" height="1920" fill="rgba(20,30,60,.22)" />
  </Sv>
);

export const BridgeBG: React.FC = () => {
  const f = useCurrentFrame();
  const lights: any[] = [];
  [[330, 1240, 70], [380, 1180, 56], [430, 1130, 44], [470, 1090, 34], [500, 1060, 26]].forEach((l, i) => {
    lights.push(<circle key={'l' + i} cx={l[0] - 160} cy={l[1]} r={l[2] / 2} fill="#ff2d2d" opacity={0.7 + 0.3 * Math.sin(f / 5 + i)} />);
    lights.push(<circle key={'r' + i} cx={1080 - l[0] + 160} cy={l[1]} r={l[2] / 2} fill="#ff2d2d" opacity={0.7 + 0.3 * Math.sin(f / 5 + i + 2)} />);
  });
  return (
    <Sv>
      <defs>
        <linearGradient id="br-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b2540" /><stop offset="1" stopColor="#56688a" /></linearGradient>
        <radialGradient id="br-glow"><stop offset="0" stopColor="#ff3b3b" stopOpacity=".5" /><stop offset="1" stopColor="#ff3b3b" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="1080" height="1920" fill="url(#br-sky)" />
      <path d="M0 700 Q540 380 1080 700" fill="none" stroke="#9aa7bf" strokeWidth="22" /><path d="M0 760 Q540 440 1080 760" fill="none" stroke="#9aa7bf" strokeWidth="10" />
      {[120, 300, 480, 660, 840, 1000].map((x, i) => <path key={i} d={`M${x} ${700 - Math.sin((x / 1080) * Math.PI) * 280 + 60} V780`} stroke="#9aa7bf" strokeWidth="6" />)}
      <path d="M0 1000 L1080 1000 L1080 1920 L0 1920Z" fill="#3a4152" />
      <path d="M440 1000 L640 1000 L1080 1920 L0 1920Z" fill="#2b303d" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={525 + 0} y={1040 + i * i * 36} width={30 + i * 10} height={20 + i * 8} fill="#eee" opacity=".75" transform={`translate(${-(15 + i * 5)} 0)`} />)}
      <ellipse cx="540" cy="1150" rx="520" ry="220" fill="url(#br-glow)" />
      {lights}
      <g>
        <rect x="330" y="880" width="420" height="500" rx="26" fill="#7a8aa8" {...ol} />
        <rect x="370" y="920" width="340" height="170" rx="14" fill="#1d2640" {...ol} />
        <rect x="400" y="1120" width="280" height="70" rx="10" fill="#fff" stroke={OUT} strokeWidth="4" />
        <text x="540" y="1172" textAnchor="middle" fontSize="48" fontWeight="700" fill={OUT} fontFamily={FONT}>রাজশাহী</text>
        <rect x="346" y="1240" width="64" height="36" rx="8" fill="#ff2d2d" {...ol} opacity={0.8 + 0.2 * Math.sin(f / 4)} /><rect x="670" y="1240" width="64" height="36" rx="8" fill="#ff2d2d" {...ol} opacity={0.8 + 0.2 * Math.sin(f / 4)} />
      </g>
      <rect width="1080" height="1920" fill="rgba(10,20,50,.25)" />
    </Sv>
  );
};

export const CleanBG: React.FC<{c1?: string; c2?: string}> = ({c1 = '#2d3f7a', c2 = '#10173a'}) => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 38%, ${c1}, ${c2} 78%)`}} />
);

export const Bench: React.FC = () => (
  <Sv>
    <rect x="30" y="1500" width="700" height="90" rx="14" fill="#a8723f" {...ol} />
    <rect x="70" y="1590" width="26" height="150" fill="#8a5a36" {...ol} /><rect x="660" y="1590" width="26" height="150" fill="#8a5a36" {...ol} />
  </Sv>
);

export const Shutter: React.FC<{y: number}> = ({y}) => (
  <Sv>
    <g transform={`translate(0 ${y})`}>
      <rect width="1080" height="1920" fill="#9aa3b2" />
      {Array.from({length: 24}).map((_, i) => <path key={i} d={`M0 ${i * 80}H1080`} stroke="#6b7385" strokeWidth="6" />)}
      <rect x="440" y="1760" width="200" height="40" rx="10" fill="#555" {...ol} />
    </g>
  </Sv>
);
