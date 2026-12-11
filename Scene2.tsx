import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T} from '../timing';
import {OUT, FONT, bn} from '../theme';
import {Character, ParcelProp} from '../components/Character';
import {Shell, Cam, kf} from '../components/Overlays';
import type {Item} from '../components/Overlays';
import {OfficeBG, Shutter, CleanBG} from '../components/Backgrounds';
import {ClockIcon, ParcelIcon, MoneyIcon, PaperIcon, Pulse} from '../components/Icons';

const t = (p: string, n = 0) => T(1, p, n);
const card: any = {background: 'rgba(255,255,255,.94)', border: `5px solid ${OUT}`, borderRadius: 30, fontFamily: FONT, fontWeight: 700, color: OUT, textAlign: 'center'};

const Grid: React.FC<{a: number; b: number}> = ({a, b}) => {
  const f = useCurrentFrame();
  const n = Math.floor(kf(f, [[a, 0], [b, 22]]));
  return (
    <div style={{...card, width: 900, padding: 24}}>
      <div style={{fontSize: 70}}>{bn(n)}টি পার্সেল</div>
      <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', minHeight: 150}}>{Array.from({length: n}).map((_, i) => <ParcelIcon key={i} s={74} />)}</div>
    </div>
  );
};
const Plates: React.FC = () => (
  <div style={{...card, padding: '24px 40px', width: 760}}>
    <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26}}>
      {['৩', '২', '১'].map((n, i) => (
        <React.Fragment key={n}>
          <div style={{width: 130, height: 130, borderRadius: 18, border: `6px solid #1d4fa8`, background: '#fff', color: '#1d4fa8', fontSize: 90, lineHeight: '120px'}}>{n}</div>
          {i < 2 && <svg width="70" height="40"><path d="M66 20 H8 M24 6 L8 20 L24 34" fill="none" stroke={OUT} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>}
        </React.Fragment>
      ))}
    </div>
    <div style={{fontSize: 40, marginTop: 12}}>বাড়ির নম্বর উল্টো দিক থেকে</div>
  </div>
);
const PocketPulse: React.FC = () => <Pulse f={useCurrentFrame()} s={130} />;

const FormMG: React.FC<{a: number; fee: number; eq: number}> = ({a, fee, eq}) => {
  const f = useCurrentFrame();
  const p = kf(f, [[a, 0], [a + 10, 1]]);
  const fp = kf(f, [[fee, 0], [fee + 8, 1]]);
  const ep = kf(f, [[eq, 0], [eq + 10, 1]]);
  return (
    <AbsoluteFill style={{opacity: p}}>
      <CleanBG />
      <div style={{position: 'absolute', left: 250, top: 330, width: 580, height: 640, background: '#fff', border: `6px solid ${OUT}`, borderRadius: 18, transform: `rotate(-3deg) scale(${0.85 + 0.15 * p})`, padding: 36, fontFamily: FONT, fontWeight: 700, color: OUT, boxShadow: '0 20px 0 rgba(0,0,0,.25)'}}>
        <div style={{fontSize: 54, textAlign: 'center'}}>কলেজ ভর্তি ফর্ম</div>
        {[0, 1, 2].map((i) => <div key={i} style={{height: 20, background: '#dde3ee', borderRadius: 10, margin: '30px 0', width: `${90 - i * 18}%`}} />)}
        <div style={{marginTop: 50, opacity: fp, transform: `scale(${0.8 + 0.2 * fp})`, fontSize: 60, color: '#e63946', textAlign: 'center', border: '6px dashed #e63946', borderRadius: 16, padding: 14}}>ভর্তি ফি: ৳ ৫,০০০</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1180, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, opacity: ep, transform: `scale(${0.8 + 0.2 * ep})`}}>
        <div style={{...card, width: 400, padding: 24, background: '#d8f5c4'}}><MoneyIcon s={120} /><div style={{fontSize: 46}}>বোনাস</div><div style={{fontSize: 58}}>৳ ৫,০০০</div></div>
        <div style={{fontSize: 110, color: '#fff', fontWeight: 700}}>=</div>
        <div style={{...card, width: 400, padding: 24, background: '#ffe4e1'}}><PaperIcon s={120} /><div style={{fontSize: 46}}>বোনের ভর্তি ফি</div><div style={{fontSize: 58}}>৳ ৫,০০০</div></div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const lift = t('ঝাঁপ');
  const shY = kf(f, [[lift - 6, 0], [lift + 40, -1920]]);
  const a = t('একটা'), b = t('নিল');
  const shaf = t('ম্যানেজার');
  const sx = kf(f, [[shaf, 1400], [shaf + 25, 790]]);
  const mg = t('কাগজটা');
  const bonus = t('বোনাস');
  const items: Item[] = [
    {k: 'pill', at: 6, to: lift + 10, text: 'সকাল ৮:০০ • মিরপুর', x: 540, y: 140, color: '#bde0fe'},
    {k: 'node', at: 6, to: lift + 8, x: 540, y: 640, node: <ClockIcon s={320} h={8} m={0} />, anim: 'float'},
    {k: 'node', at: a, to: b + 55, x: 540, y: 560, node: <Grid a={a} b={b} />, quiet: true},
    {k: 'pill', at: t('সাতাশ'), to: t('সাতাশ') + 75, text: 'নাসির • ২৭ বছর', x: 330, y: 900},
    {k: 'pill', at: t('ধরে'), to: t('ধরে') + 90, text: '৩ বছরের অভিজ্ঞতা', x: 330, y: 900, color: '#b7f0c0'},
    {k: 'node', at: t('উল্টো'), to: t('পারে') + 30, x: 540, y: 520, node: <Plates />},
    {k: 'pill', at: shaf + 10, to: t('বললেন'), text: 'ম্যানেজার ভাই শফিক', x: 760, y: 900, color: '#cdb4db', fs: 38},
    {k: 'bubble', at: t('বললেন') + 4, to: bonus - 4, x: 560, y: 600, w: 880, fs: 44, tx: 790, ty: 955, text: 'এই মাসে যার নামে *একটাও অভিযোগ* আসবে না…'},
    {k: 'stamp', at: bonus, to: t('ছুঁয়ে') + 10, x: 600, y: 600, text: '৳ ৫,০০০\nবোনাস', color: '#2a9d8f', fs: 90},
    {k: 'node', at: t('পকেটে'), to: t('ছুঁয়ে') + 25, x: 282, y: 1234, node: <PocketPulse />, anim: 'none'},
    {k: 'pill', at: mg + 8, to: 9999, text: 'ছোট বোনের কলেজ ভর্তি', x: 540, y: 160, color: '#ffd166'},
  ];
  const sfx = [{at: lift - 6, name: 'whoosh', vol: 0.4}, {at: lift + 30, name: 'thud', vol: 0.3}, {at: bonus + 3, name: 'coin', vol: 0.35}, {at: mg, name: 'paper', vol: 0.3}, {at: t('হাজার', 1), name: 'ding', vol: 0.3}]
    .concat([0, 1, 2, 3, 4].map((k) => ({at: a + k * 14, name: 'paper', vol: 0.18})));
  return (
    <Shell i={1} items={items} sfx={sfx} quiet={[[mg, 9999]]}>
      <Cam>
        <OfficeBG />
        <Character look="nasir" x={330} y={1700} scale={2.0} seed={1}
          pose={[[0, 'idle'], [a, 'hold'], [b + 10, 'idle'], [t('বুক'), 'think']]}
          holdL={f >= a && f <= b + 10 ? <ParcelProp /> : undefined}
          expr={[[0, 'neutral'], [t('সাতাশ'), 'happy'], [t('শুনে'), 'worried']]} />
        <Character look="shafiq" x={sx} y={1700} scale={2.0} flip seed={4}
          pose={[[0, 'idle'], [t('বললেন'), 'point']]} talk={[[t('বললেন'), bonus - 3]]} expr={[[0, 'neutral'], [bonus, 'happy']]} />
        <Shutter y={shY} />
      </Cam>
      {f >= mg && <FormMG a={mg} fee={t('অঙ্কটা')} eq={t('হাজার', 1)} />}
    </Shell>
  );
};
