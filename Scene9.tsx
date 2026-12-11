import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T} from '../timing';
import {OUT, FONT} from '../theme';
import {Character, ParcelProp} from '../components/Character';
import {Shell, Cam, kf, Avatar} from '../components/Overlays';
import type {Item} from '../components/Overlays';
import {OfficeBG, CleanBG, Bench} from '../components/Backgrounds';
import {ClockIcon, HeartIcon, MoneyIcon, CrossIcon, CoinIcon, CheckIcon, ParcelIcon, PaperIcon} from '../components/Icons';
import {headTop} from '../components/util';

const t = (p: string, n = 0) => T(8, p, n);
const card: any = {background: '#fff', border: `5px solid ${OUT}`, borderRadius: 30, fontFamily: FONT, fontWeight: 700, color: OUT, textAlign: 'center', boxShadow: '0 12px 0 rgba(0,0,0,.28)'};

const FeeMG: React.FC<{a: number; fee: number; lost: number; fill0: number; fill1: number; crew: number}> = ({a, fee, lost, fill0, fill1, crew}) => {
  const f = useCurrentFrame();
  const pa = kf(f, [[a, 0], [a + 10, 1]]);
  const pb = kf(f, [[fee, 0], [fee + 10, 1]]);
  const bar = kf(f, [[fill0, 0], [fill1, 100]]);
  return (
    <AbsoluteFill>
      <CleanBG />
      <div style={{...card, position: 'absolute', left: 90, top: 280, width: 900, padding: 26, opacity: pa, transform: `scale(${0.85 + 0.15 * pa})`, display: 'flex', alignItems: 'center', gap: 30, background: f >= lost ? '#e5e5e5' : '#d8f5c4'}}>
        <MoneyIcon s={140} /><div style={{fontSize: 62, flex: 1}}>বোনাস<div style={{fontSize: 56}}>৳ ৫,০০০</div></div>
        {f >= lost && <CrossIcon s={120} />}
      </div>
      <div style={{...card, position: 'absolute', left: 90, top: 640, width: 900, padding: 26, opacity: pb, transform: `scale(${0.85 + 0.15 * pb})`}}>
        <div style={{fontSize: 54, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20}}><PaperIcon s={90} />বোনের ভর্তির ফি ৳ ৫,০০০</div>
        <div style={{height: 54, marginTop: 22, background: '#e6e9f2', borderRadius: 27, border: `4px solid ${OUT}`, overflow: 'hidden'}}>
          <div style={{height: '100%', width: `${bar}%`, background: 'linear-gradient(90deg,#52c41a,#a0e86a)'}} />
        </div>
        <div style={{fontSize: 40, marginTop: 8}}>{Math.round(bar)}%</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1100, display: 'flex', justifyContent: 'center', gap: 26}}>
        {['x1', 'x2', 'x3', 'shafiq'].map((l, i) => {
          const p = kf(f, [[crew + i * 7, 0], [crew + i * 7 + 9, 1]]);
          return <div key={l} style={{opacity: p, transform: `scale(${0.6 + 0.4 * p}) translateY(${-Math.sin(f / 8 + i) * 8}px)`, textAlign: 'center'}}><Avatar look={l} size={190} expr="happy" /><CoinIcon s={80} /></div>;
        })}
      </div>
    </AbsoluteFill>
  );
};

const Lanes: React.FC<{a: number; b: number}> = ({a, b}) => {
  const f = useCurrentFrame();
  const p1 = kf(f, [[a, 0], [a + 45, 1]]);
  const p2 = kf(f, [[b, 0], [b + 45, 1]]);
  const lane = (y: number, label: string, col: string) => (
    <div style={{position: 'absolute', left: 80, right: 80, top: y, height: 190, borderRadius: 30, background: 'rgba(255,255,255,.12)', border: '4px dashed rgba(255,255,255,.6)'}}>
      <div style={{position: 'absolute', left: 24, top: 8, fontFamily: FONT, fontWeight: 700, fontSize: 40, color: '#fff', background: col, padding: '4px 22px', borderRadius: 22, border: `3px solid ${OUT}`}}>{label}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <CleanBG c1="#3a2d7a" c2="#120d2e" />
      {lane(1010, 'ঠিকানা ভুল', '#2a9d8f')}{lane(1330, 'মিথ্যা', '#e63946')}
      <div style={{position: 'absolute', left: 80 + 650 - p1 * 560, top: 1050}}><ParcelIcon s={130} /></div>
      <div style={{position: 'absolute', left: 120 + p2 * 560, top: 1370, opacity: 1 - 0.65 * p2, transform: `scale(${1 - 0.5 * p2})`}}><PaperIcon s={130} /></div>
    </AbsoluteFill>
  );
};

const Road: React.FC<{truth: number; lie: number}> = ({truth, lie}) => {
  const f = useCurrentFrame();
  const pt = kf(f, [[truth, 0], [truth + 30, 1]]);
  const pl = kf(f, [[lie, 0], [lie + 45, 1]]);
  return (
    <AbsoluteFill>
      <CleanBG c1="#2b3f7a" c2="#0e1534" />
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice">
        <path d="M540 1700 C 140 1600 140 1450 540 1380 C 940 1310 940 1180 540 1110 C 300 1070 360 1000 540 960" fill="none" stroke="#9aa3b8" strokeWidth="18" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pl} opacity={pl > 0 ? 0.9 : 0} />
        <path d="M540 1700 V 960" fill="none" stroke="#ffd166" strokeWidth="26" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pt} />
        <circle cx="540" cy="1710" r="26" fill="#fff" stroke={OUT} strokeWidth="5" />
        <path d="M540 960 V 880 L 640 910 L 540 940" fill="#2a9d8f" stroke={OUT} strokeWidth="5" opacity={pt > 0.95 ? 1 : 0} />
        <text x="540" y="1780" textAnchor="middle" fontSize="42" fontWeight="700" fill="#fff" fontFamily={FONT}>ভুল ধরা পড়ল</text>
        <text x="190" y="1250" textAnchor="middle" fontSize="44" fontWeight="700" fill="#cfd4e4" fontFamily={FONT} opacity={pl > 0.5 ? 1 : 0}>মিথ্যা: লম্বা পথ</text>
        <text x="740" y="1560" textAnchor="middle" fontSize="54" fontWeight="700" fill="#ffd166" fontFamily={FONT} opacity={pt > 0.6 ? 1 : 0}>সত্যি: সবচেয়ে ছোট</text>
      </svg>
    </AbsoluteFill>
  );
};

export const Scene9: React.FC = () => {
  const f = useCurrentFrame();
  const cutB = t('বোনাসটা') - 5, cutC = t('ঠিকানা') - 4, q2 = t('আমি') - 3;
  const sx = kf(f, [[t('শফিক'), 1300], [t('শফিক') + 28, 990]]);
  const sh = headTop(470, 1740);
  const fh = headTop(990, 1700, 1.9);
  const heart = (i: number, x: number): Item => ({k: 'node', at: t('মাথা') + i * 8, to: t('মাথা') + i * 8 + 85, x, y: 960 - i * 40, node: <HeartIcon s={110} />, anim: 'float', snd: false});
  const items: Item[] = [
    {k: 'pill', at: 6, to: 130, text: 'রাত ৮:০০ • কুরিয়ার অফিস', x: 540, y: 140, color: '#bde0fe'},
    {k: 'node', at: 6, to: 110, x: 540, y: 430, node: <ClockIcon s={240} h={8} m={0} />, anim: 'float'},
    heart(0, 230), heart(1, 340), heart(2, 280),
    {k: 'bubble', at: t('কাল সকালে') - 4, to: t('রইল') + 25, x: 540, y: 650, w: 900, fs: 46, tx: sh[0], ty: sh[1] - 10, text: 'কাল সকালে এসো বাবা। *গায়ে হলুদে* তোমার *দাওয়াত* রইল।'},
    {k: 'bubble', at: t('মিথ্যা'), to: t('হবে') + 30, x: 540, y: 650, w: 920, fs: 44, tx: fh[0], ty: fh[1] - 10, text: 'মিথ্যা রিপোর্ট লিখতে *আমিই* বলেছিলাম। এখন থেকে কোনো *ভুল চাপা* দেওয়া হবে না।'},
    {k: 'pill', at: t('সপ্তাহের'), to: cutC + 40, text: 'সপ্তাহের শেষে', x: 540, y: 140, color: '#ffd166'},
    {k: 'stamp', at: t('জমা'), to: cutC - 3, x: 540, y: 1560, text: 'ফি জমা হলো ✓', color: '#2a9d8f', fs: 76},
    {k: 'pill', at: t('বলত') - 4, to: q2 - 4, text: 'নাসির পরে বন্ধুদের বলত', x: 540, y: 140, color: '#ffb066'},
    {k: 'note', at: cutC + 6, to: q2 - 6, x: 540, y: 520, w: 920, fs: 50, style: 'quote', rot: 0, text: 'ঠিকানা ভুল হলে পার্সেল ফেরানো যায়, কিন্তু ভুল লুকোতে গিয়ে একটা *মিথ্যা* লিখলে সেটা আরও দূরে সরে যায়।'},
    {k: 'note', at: q2, to: 9999, x: 540, y: 520, w: 920, fs: 52, style: 'quote', rot: 0, text: 'আমি সেদিন শিখলাম, ভুল ধরা পড়ার পর সবচেয়ে ছোট রাস্তাটা *সত্যি কথাটাই।*'},
    {k: 'pill', at: t('সত্যি'), to: 9999, text: 'আপনি হলে কী করতেন?', x: 540, y: 1830, color: '#ffd166'},
  ];
  const sfx = [{at: t('মাথা'), name: 'heart', vol: 0.35}, {at: cutB, name: 'whoosh', vol: 0.3}, {at: cutC, name: 'whoosh', vol: 0.3}, {at: t('পায়নি'), name: 'sad', vol: 0.25}, {at: t('জমা') + 3, name: 'success', vol: 0.3}, {at: t('সত্যি'), name: 'ding', vol: 0.3}]
    .concat([0, 1, 2, 3].map((k) => ({at: t('সবাই') + k * 7, name: 'coin', vol: 0.22})))
    .concat([0, 1, 2, 3, 4].map((k) => ({at: t('চাঁদা') + k * 10, name: 'tick', vol: 0.25})));
  return (
    <Shell i={8} items={items} sfx={sfx} out quiet={[[cutB, cutC]]}>
      {f < cutB && (
        <Cam>
          <OfficeBG night door />
          <Character look="tisha" x={210} y={1740} scale={2.0} seed={8} pose={f >= t('প্যাকেটটা') ? 'hold' : 'idle'} holdR={f >= t('প্যাকেটটা') ? <ParcelProp /> : undefined}
            expr={[[0, 'worried'], [t('প্যাকেটটা'), 'relief'], [t('মাথা'), 'happy']]} />
          <Character look="salma" x={470} y={1740} scale={2.0} seed={7} pose={[[0, 'idle'], [t('রেখে'), 'point']]} talk={[[t('কাল সকালে'), t('রইল') + 8]]}
            expr={[[0, 'worried'], [t('মাথা'), 'relief'], [t('রেখে'), 'happy']]} />
          <Bench />
          <Character look="nasir" x={760} y={1700} scale={2.1} flip wet seed={2} expr={[[0, 'sad'], [t('রেখে'), 'relief']]} />
          <Character look="shafiq" x={sx} y={1700} scale={1.9} flip seed={4} talk={[[t('মিথ্যা'), t('হবে') + 10]]} expr={[[0, 'sad'], [t('মিথ্যা'), 'worried'], [t('হবে'), 'relief']]} />
        </Cam>
      )}
      {f >= cutB && f < cutC && <FeeMG a={cutB} fee={t('সপ্তাহের')} lost={t('পায়নি')} fill0={t('চাঁদা')} fill1={t('জমা')} crew={t('সবাই')} />}
      {f >= cutC && f < q2 && <Lanes a={t('ফেরানো')} b={t('দূরে')} />}
      {f >= q2 && <Road truth={t('রাস্তাটা')} lie={q2 + 6} />}
    </Shell>
  );
};
