import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T} from '../timing';
import {OUT, FONT} from '../theme';
import {Character, HelmetProp, UmbrellaProp} from '../components/Character';
import {Shell, Cam, kf} from '../components/Overlays';
import type {Item} from '../components/Overlays';
import {StreetBG, Rain, RideBG, GabtoliBG} from '../components/Backgrounds';
import {BusIcon, ParcelIcon} from '../components/Icons';
import {headTop} from '../components/util';

const t = (p: string, n = 0) => T(6, p, n);
const stop: any = {background: '#fff', border: `5px solid ${OUT}`, borderRadius: 20, fontFamily: FONT, fontWeight: 700, color: OUT, fontSize: 56, padding: '10px 0', width: 380, textAlign: 'center'};

const Route: React.FC<{a: number; gol: number}> = ({a, gol}) => {
  const f = useCurrentFrame();
  const p = kf(f, [[a, 0], [a + 70, 1]]);
  const arrow = <svg width="40" height="50"><path d="M20 4 V44 M6 30 L20 46 L34 30" fill="none" stroke={OUT} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  return (
    <div style={{position: 'relative', width: 760, padding: '20px 0', background: 'rgba(255,255,255,.9)', border: `5px solid ${OUT}`, borderRadius: 30, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
      <div style={{...stop, background: p > 0 ? '#ffe066' : '#fff'}}>মিরপুর</div>{arrow}
      <div style={{...stop, background: p > 0.4 ? '#ffe066' : '#fff'}}>গাবতলী</div>{arrow}
      <div style={{...stop, background: p > 0.9 ? '#ffe066' : '#fff'}}>রাজশাহী</div>
      <div style={{position: 'absolute', right: 40, top: 40 + p * 330}}><BusIcon s={110} /></div>
      {f >= gol && <div style={{position: 'absolute', left: 30, top: 250}}><ParcelIcon s={130} /></div>}
    </div>
  );
};

const Bike: React.FC = () => {
  const f = useCurrentFrame();
  const wheel = (cx: number) => (
    <g transform={`translate(${cx} 1660)`}>
      <circle r="92" fill="#222" stroke={OUT} strokeWidth="6" /><circle r="58" fill="#bbb" stroke={OUT} strokeWidth="4" />
      {[0, 60, 120].map((r) => <line key={r} x1="-58" y1="0" x2="58" y2="0" stroke={OUT} strokeWidth="5" transform={`rotate(${r + f * 26})`} />)}
    </g>
  );
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice">
        {[0, 1, 2, 3, 4, 5].map((i) => { const x = (f * 42 + i * 190) % 1300; return <line key={i} x1={1100 - x} y1={1380 + i * 60} x2={1100 - x + 170} y2={1380 + i * 60} stroke="#fff" strokeWidth="5" opacity=".5" />; })}
        {wheel(380)}{wheel(700)}
        <path d="M380 1660 L470 1550 L640 1550 L700 1660" fill="none" stroke="#e63946" strokeWidth="30" strokeLinejoin="round" strokeLinecap="round" />
        <rect x="440" y="1500" width="190" height="36" rx="12" fill="#222" stroke={OUT} strokeWidth="4" />
        <path d="M650 1550 L685 1440 L760 1430" fill="none" stroke="#333" strokeWidth="14" strokeLinecap="round" />
        <circle cx="772" cy="1434" r="20" fill="#ffe066" stroke={OUT} strokeWidth="4" />
      </svg>
    </AbsoluteFill>
  );
};

export const Scene7: React.FC = () => {
  const f = useCurrentFrame();
  const cutB = t('নাসির', 1) - 4, cutC = t('কাউন্টারে') - 8;
  const kh = headTop(290, 1700);
  const ch = headTop(800, 1700, 1.9);
  const gabtoli = t('গাবতলী');
  const items: Item[] = [
    {k: 'pill', at: 4, to: 100, text: 'বারো নম্বর বাড়ির গেট', x: 540, y: 140, color: '#bde0fe'},
    {k: 'pill', at: t('দারোয়ান'), to: t('ওই') - 6, text: 'দারোয়ান চাচা কালাম', x: 300, y: 890, fs: 38, color: '#e9c46a'},
    {k: 'bubble', at: t('ওই') - 4, to: t('গেলেন') + 15, x: 540, y: 640, w: 880, fs: 44, tx: kh[0], ty: kh[1] - 10, text: 'ওই *আজিজ সাহেব* তো দুপুরেই ব্যাগ নিয়ে বেরিয়ে গেলেন।'},
    {k: 'node', at: gabtoli, to: t('দেবেন') + 25, x: 540, y: 600, node: <Route a={gabtoli} gol={t('গোলাপি')} />, quiet: true},
    {k: 'pill', at: cutB + 4, to: cutB + 110, text: 'মিরপুর ➜ গাবতলী', x: 540, y: 140, color: '#ffd166'},
    {k: 'stamp', at: t('জ্যাম'), to: t('ঘেঁষে') + 15, x: 540, y: 640, text: 'জ্যাম!', color: '#e63946', fs: 110},
    {k: 'pill', at: cutC + 6, to: cutC + 100, text: 'গাবতলী বাস কাউন্টার', x: 540, y: 140, color: '#bde0fe'},
    {k: 'bubble', at: t('শুনল'), to: t('আধ') - 2, x: 560, y: 640, w: 860, fs: 44, tx: ch[0], ty: ch[1] - 10, text: 'রাজশাহীর বাস তো *বৃষ্টির জন্য* আগেই ছেড়ে গেছে!'},
    {k: 'stamp', at: t('আধ'), to: 9999, x: 540, y: 560, text: '৩০ মিনিট আগেই\nছেড়ে গেছে', color: '#f08c00', fs: 66},
  ];
  const sfx = [{at: cutB, name: 'whoosh', vol: 0.3}, {at: cutB + 6, name: 'engine', vol: 0.3}, {at: t('বাইক'), name: 'engine', vol: 0.3}, {at: cutC, name: 'whoosh', vol: 0.3}, {at: t('আধ'), name: 'sad', vol: 0.3}, {at: t('আধ') + 20, name: 'sigh', vol: 0.3}];
  return (
    <Shell i={6} items={items} sfx={sfx} rain={0.16}>
      <Cam shake={[[cutB, cutC, 2]]}>
        {f < cutB && (
          <>
            <StreetBG plate="১২" dark={0.25} />
            <Character look="kalam" x={290} y={1700} scale={2.0} pose="umb" holdR={<UmbrellaProp />} talk={[[t('ওই') - 2, t('দেবেন') + 10]]} seed={3} />
            <Character look="nasir" x={860} y={1700} scale={2.0} flip wet seed={9} expr={[[0, 'worried'], [t('গেলেন'), 'surprised']]} />
            <Rain />
          </>
        )}
        {f >= cutB && f < cutC && (
          <>
            <RideBG />
            <Character look="nasir" x={540} y={1570 + Math.sin(f / 9) * 10} scale={1.9} helmet pose="hold" expr="angry" tremble={[[0, 9999]]} seed={2} />
            <Bike />
            <Rain amt={0.7} />
          </>
        )}
        {f >= cutC && (
          <>
            <GabtoliBG />
            <Character look="nasir" x={330} y={1700} scale={2.0} seed={2} wet expr={[[0, 'worried'], [t('আধ'), 'sad']]} />
            <Character look="x2" x={800} y={1700} scale={1.9} flip seed={5} talk={[[t('শুনল'), t('আধ') - 4]]} />
            <Rain />
          </>
        )}
      </Cam>
    </Shell>
  );
};
