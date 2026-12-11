import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T} from '../timing';
import {OUT, FONT} from '../theme';
import {Character, PhoneProp} from '../components/Character';
import {Shell, Cam, kf} from '../components/Overlays';
import type {Item} from '../components/Overlays';
import {OfficeBG, RoomBG} from '../components/Backgrounds';
import {ClockIcon, PhoneIcon, Pulse} from '../components/Icons';
import {headTop} from '../components/util';

const t = (p: string, n = 0) => T(3, p, n);
const MSG = 'গ্রাহক ঠিকানায় পার্সেল বুঝে পেয়েছেন';

const Report: React.FC<{ta: number; tb: number; jama: number}> = ({ta, tb, jama}) => {
  const f = useCurrentFrame();
  const n = Math.floor(kf(f, [[ta, 0], [tb, MSG.length]]));
  const press = f >= jama ? 0.92 : 1;
  return (
    <div style={{width: 700, background: '#fff', border: `5px solid ${OUT}`, borderRadius: 26, overflow: 'hidden', fontFamily: FONT, fontWeight: 700, color: OUT, boxShadow: '0 14px 0 rgba(0,0,0,.25)'}}>
      <div style={{background: '#3a86ff', color: '#fff', fontSize: 44, padding: '16px 28px'}}>ডেলিভারি রিপোর্ট</div>
      <div style={{padding: '24px 28px'}}>
        <div style={{fontSize: 34, opacity: 0.6}}>অবস্থা</div>
        <div style={{minHeight: 150, border: `4px solid ${OUT}`, borderRadius: 14, padding: 16, fontSize: 46, background: '#f7f9ff'}}>
          {MSG.slice(0, n)}{f % 16 < 9 && n < MSG.length ? '|' : ''}
        </div>
        <div style={{marginTop: 22, textAlign: 'center', transform: `scale(${press})`, background: f >= jama ? '#2a9d8f' : '#52c41a', color: '#fff', fontSize: 48, borderRadius: 16, padding: 12, border: `4px solid ${OUT}`}}>জমা দিন</div>
      </div>
    </div>
  );
};
const PP: React.FC = () => <Pulse f={useCurrentFrame()} s={130} />;

export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const cut = t('ছোট') - 5;
  const door = kf(f, [[t('ভেজিয়ে') - 4, 0], [t('ভেজিয়ে') + 10, 1]]);
  const rep = t('রিপোর্ট'), ta = t('লিখল'), jama = t('জমা');
  const sh = headTop(790, 1700);
  const items: Item[] = [
    {k: 'pill', at: 2, to: cut, text: 'দুপুর ২:০০', x: 540, y: 140, color: '#bde0fe'},
    {k: 'node', at: 2, to: t('কেটে') - 4, x: 540, y: 480, node: <ClockIcon s={300} h={2} m={0} />, anim: 'float'},
    {k: 'node', at: t('কেটে'), to: cut - 2, x: 540, y: 480, node: <PhoneIcon s={300} screen="#ff9a9a" label="কল শেষ" />, anim: 'pop'},
    {k: 'pill', at: cut + 8, to: cut + 100, text: 'অফিসের পেছনের কামরা', x: 540, y: 140, color: '#cdb4db'},
    {k: 'bubble', at: t('ফিসফিস'), to: t('নেব') + 20, x: 540, y: 600, w: 920, fs: 42, whisper: true, tx: sh[0], ty: sh[1] - 10,
      text: 'রেকর্ডে সই আছে। তুমি শুধু লিখে দাও—গ্রাহক ঠিক জায়গাতেই *পার্সেল বুঝে পেয়েছেন।* বাকিটা আমি সামলে নেব।'},
    {k: 'bubble', at: t('নইলে'), to: t('থাকবে') + 30, x: 540, y: 620, w: 860, fs: 46, whisper: true, tx: sh[0], ty: sh[1] - 10,
      text: 'নইলে এই মাসের *বোনাস* তো গেলই, আমার *চাকরিও* থাকবে না।'},
    {k: 'node', at: rep, to: jama + 50, x: 540, y: 520, node: <Report ta={ta} tb={jama - 6} jama={jama} />},
    {k: 'node', at: t('ভর্তির'), to: t('চেপে') + 30, x: 272, y: 1234, node: <PP />, anim: 'none'},
    {k: 'stamp', at: jama, to: jama + 55, x: 540, y: 380, text: 'মিথ্যা রিপোর্ট\nজমা হলো', color: '#e63946', fs: 66},
    {k: 'bubble', at: t('ভালো') - 10, to: 9999, x: 580, y: 640, w: 560, fs: 56, tx: sh[0], ty: sh[1] - 10, text: 'ভালো করেছ।'},
  ];
  const sfx = [{at: cut, name: 'whoosh', vol: 0.3}, {at: t('ভেজিয়ে') + 8, name: 'thud', vol: 0.35}, {at: ta, name: 'typing', vol: 0.2}, {at: jama + 30, name: 'sad', vol: 0.25}, {at: t('কেটে'), name: 'busy', vol: 0.2}];
  const inB = f >= cut;
  return (
    <Shell i={3} items={items} sfx={sfx} quiet={[[ta, jama + 55]]}>
      <Cam>
        {!inB ? (
          <>
            <OfficeBG />
            <Character look="nasir" x={330} y={1700} scale={2.0} pose="phone" holdR={<PhoneProp />} expr="worried" seed={1} />
            <Character look="shafiq" x={780} y={1700} scale={2.0} flip expr="neutral" seed={4} />
          </>
        ) : (
          <>
            <RoomBG />
            <AbsoluteFill>
              <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice">
                <g transform={`translate(1060 0) scale(${0.25 + 0.75 * door} 1) translate(-1060 0)`}>
                  <rect x="880" y="640" width="180" height="610" fill="#8a5a36" stroke={OUT} strokeWidth="5" /><circle cx="910" cy="950" r="10" fill="#e0b400" stroke={OUT} strokeWidth="3" />
                </g>
              </svg>
            </AbsoluteFill>
            <Character look="nasir" x={320} y={1700} scale={2.0} seed={1} pose={f >= rep ? 'phone' : 'idle'} holdR={f >= rep ? <PhoneProp /> : undefined}
              armL={f >= t('ভর্তির') && f <= jama ? [30, -150] : undefined}
              tremble={[[t('আঙুলটা'), t('চেপে') + 20]]} expr={[[0, 'neutral'], [t('নইলে'), 'worried'], [jama, 'sad']]} />
            <Character look="shafiq" x={790} y={1700} scale={2.0} flip seed={4}
              talk={[[t('ফিসফিস'), t('নেব')], [t('নইলে'), t('থাকবে') + 10], [t('ভালো'), t('ভালো') + 40]]}
              pose={[[0, 'idle'], [t('ভালো') - 10, 'point']]} expr={[[0, 'worried'], [t('ভালো'), 'happy']]} sweat={f < t('ভালো')} />
          </>
        )}
      </Cam>
    </Shell>
  );
};
