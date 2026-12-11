import React from 'react';
import {OUT, FONT} from '../theme';

const Ic: React.FC<{s?: number; children: React.ReactNode}> = ({s = 120, children}) => (
  <svg width={s} height={s} viewBox="0 0 100 100" style={{overflow: 'visible'}}>{children}</svg>
);
const K: any = {stroke: OUT, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round'};

export const ClockIcon: React.FC<{s?: number; h?: number; m?: number; mrot?: number}> = ({s = 200, h = 8, m = 0, mrot = 0}) => (
  <Ic s={s}>
    <circle cx="50" cy="50" r="44" fill="#fff" {...K} />
    {[...Array(12)].map((_, i) => <line key={i} x1="50" y1="9" x2="50" y2={i % 3 === 0 ? 19 : 14} stroke={OUT} strokeWidth="3" transform={`rotate(${i * 30} 50 50)`} />)}
    <line x1="50" y1="50" x2="50" y2="34" {...K} strokeWidth="7" transform={`rotate(${(h % 12 + m / 60) * 30 + mrot / 12} 50 50)`} />
    <line x1="50" y1="50" x2="50" y2="20" {...K} strokeWidth="5" transform={`rotate(${m * 6 + mrot} 50 50)`} />
    <circle cx="50" cy="50" r="4.5" fill={OUT} />
  </Ic>
);
export const ParcelIcon: React.FC<{s?: number; c?: string}> = ({s = 120, c = '#f48fb1'}) => (
  <Ic s={s}>
    <path d="M10 34 L50 18 L90 34 L90 78 L50 93 L10 78Z" fill={c} {...K} />
    <path d="M50 18 V93 M10 34 L50 50 L90 34" fill="none" {...K} />
    <path d="M30 26 L70 42" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
  </Ic>
);
export const PhoneIcon: React.FC<{s?: number; screen?: string; label?: string; ring?: boolean}> = ({s = 160, screen = '#6fe7a0', label, ring}) => (
  <Ic s={s}>
    <rect x="26" y="6" width="48" height="88" rx="10" fill="#2b2b2b" {...K} />
    <rect x="31" y="16" width="38" height="66" rx="4" fill={screen} />
    {label && <text x="50" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fill={OUT} fontFamily={FONT}>{label}</text>}
    {ring && <><path d="M12 30 Q4 50 12 70M88 30 Q96 50 88 70" fill="none" {...K} /><path d="M2 22 Q-10 50 2 78M98 22 Q110 50 98 78" fill="none" {...K} /></>}
  </Ic>
);
export const MoneyIcon: React.FC<{s?: number}> = ({s = 140}) => (
  <Ic s={s}>
    <rect x="6" y="24" width="88" height="52" rx="8" fill="#9be15d" {...K} />
    <circle cx="50" cy="50" r="15" fill="#d9f7b0" {...K} />
    <text x="50" y="58" textAnchor="middle" fontSize="22" fontWeight="700" fill={OUT} fontFamily={FONT}>৳</text>
    <circle cx="18" cy="50" r="3" fill={OUT} /><circle cx="82" cy="50" r="3" fill={OUT} />
  </Ic>
);
export const CoinIcon: React.FC<{s?: number}> = ({s = 80}) => (
  <Ic s={s}><circle cx="50" cy="50" r="40" fill="#ffd54a" {...K} /><text x="50" y="64" textAnchor="middle" fontSize="42" fontWeight="700" fill={OUT} fontFamily={FONT}>৳</text></Ic>
);
export const CheckIcon: React.FC<{s?: number}> = ({s = 120}) => (
  <Ic s={s}><circle cx="50" cy="50" r="42" fill="#52c41a" {...K} /><path d="M28 52 L44 68 L74 34" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" /></Ic>
);
export const CrossIcon: React.FC<{s?: number}> = ({s = 120}) => (
  <Ic s={s}><circle cx="50" cy="50" r="42" fill="#e63946" {...K} /><path d="M32 32 L68 68 M68 32 L32 68" stroke="#fff" strokeWidth="11" strokeLinecap="round" /></Ic>
);
export const QMark: React.FC<{s?: number; c?: string}> = ({s = 120, c = '#3a86ff'}) => (
  <Ic s={s}><circle cx="50" cy="50" r="42" fill={c} {...K} /><text x="50" y="72" textAnchor="middle" fontSize="64" fontWeight="700" fill="#fff" fontFamily={FONT}>?</text></Ic>
);
export const WarnIcon: React.FC<{s?: number}> = ({s = 120}) => (
  <Ic s={s}><path d="M50 8 L94 88 L6 88Z" fill="#ffcc00" {...K} /><path d="M50 36 V62" stroke={OUT} strokeWidth="8" strokeLinecap="round" /><circle cx="50" cy="76" r="5" fill={OUT} /></Ic>
);
export const HeartIcon: React.FC<{s?: number}> = ({s = 100}) => (
  <Ic s={s}><path d="M50 86 C10 56 10 22 32 20 C42 19 48 26 50 32 C52 26 58 19 68 20 C90 22 90 56 50 86Z" fill="#ff4d6d" {...K} /></Ic>
);
export const RainIcon: React.FC<{s?: number}> = ({s = 120}) => (
  <Ic s={s}>
    <path d="M26 56 Q10 56 10 42 Q10 30 24 30 Q28 14 46 16 Q62 14 66 30 Q90 28 90 44 Q90 56 74 56Z" fill="#9db4d0" {...K} />
    <path d="M30 66 L24 84 M50 66 L44 84 M70 66 L64 84" stroke="#3a86ff" strokeWidth="6" strokeLinecap="round" />
  </Ic>
);
export const InkIcon: React.FC<{s?: number}> = ({s = 120}) => (
  <Ic s={s}><path d="M50 10 Q80 40 72 62 Q66 90 40 86 Q16 80 24 54 Q30 36 50 10Z" fill="#3b5bdb" {...K} /><circle cx="42" cy="62" r="6" fill="#748ffc" /></Ic>
);
export const PaperIcon: React.FC<{s?: number}> = ({s = 140}) => (
  <Ic s={s}>
    <path d="M18 8 H64 L84 28 V92 H18Z" fill="#fff" {...K} /><path d="M64 8 V28 H84" fill="none" {...K} />
    <path d="M30 44 H70 M30 58 H70 M30 72 H54" stroke="#9aa" strokeWidth="5" strokeLinecap="round" />
  </Ic>
);
export const BusIcon: React.FC<{s?: number}> = ({s = 150}) => (
  <Ic s={s}>
    <rect x="6" y="20" width="88" height="56" rx="10" fill="#ff6b6b" {...K} />
    <rect x="14" y="28" width="20" height="18" fill="#cfeaff" {...K} /><rect x="40" y="28" width="20" height="18" fill="#cfeaff" {...K} /><rect x="66" y="28" width="20" height="18" fill="#cfeaff" {...K} />
    <circle cx="28" cy="78" r="9" fill="#333" {...K} /><circle cx="72" cy="78" r="9" fill="#333" {...K} />
  </Ic>
);
export const Pulse: React.FC<{f: number; s?: number}> = ({f, s = 120}) => (
  <svg width={s} height={s} viewBox="0 0 100 100" style={{overflow: 'visible'}}>
    <circle cx="50" cy="50" r={20 + (f % 30)} fill="none" stroke="#ffd166" strokeWidth="6" opacity={1 - (f % 30) / 30} />
    <circle cx="50" cy="50" r="12" fill="#ffd166" stroke={OUT} strokeWidth="3" />
  </svg>
);
export const Sign: React.FC<{p: number}> = ({p}) => (
  <svg width="300" height="130" viewBox="0 0 160 70">
    <rect x="2" y="2" width="156" height="66" rx="8" fill="#fff" stroke={OUT} strokeWidth="3" />
    <path d="M14 44 C26 8 36 62 50 28 S74 50 92 20 L140 44" fill="none" stroke="#1d4fa8" strokeWidth="4" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
  </svg>
);
