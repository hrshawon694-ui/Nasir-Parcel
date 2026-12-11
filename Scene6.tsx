import React from 'react';
import {useCurrentFrame} from 'remotion';
import {T} from '../timing';
import {OUT, FONT} from '../theme';
import {Character, PhoneProp} from '../components/Character';
import {Shell, Cam, kf, Avatar} from '../components/Overlays';
import type {Item} from '../components/Overlays';
import {OfficeBG} from '../components/Backgrounds';
import {PhoneIcon, RainIcon, InkIcon, CrossIcon} from '../components/Icons';
import {headTop} from '../components/util';

const t = (p: string, n = 0) => T(5, p, n);
const box: any = {background: '#fff', border: `5px solid ${OUT}`, borderRadius: 24, fontFamily: FONT, fontWeight: 700, color: OUT, boxShadow: '0 10px 0 rgba(0,0,0,.25)'};

const Del: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  const strike = kf(f, [[a, 0], [a + 12, 1]]);
  const sc = kf(f, [[a + 22, 1], [a + 42, 0.1]]);
  return (
    <div style={{...box, position: 'relative', width: 800, padding: '28px 34px', fontSize: 46, transform: `scale(${sc})`, opacity: sc > 0.15 ? 1 : 0}}>
      গ্রাহক ঠিকানায় পার্সেল বুঝে পেয়েছেন
      <div style={{position: 'absolute', left: 20, top: '50%', height: 8, width: `${strike * 94}%`, background: '#e63946'}} />
    </div>
  );
};
const Row: React.FC<{icon: React.ReactNode; text: string}> = ({icon, text}) => (
  <div style={{...box, width: 800, padding: '16px 30px', display: 'flex', alignItems: 'center', gap: 24, fontSize: 52}}>{icon}{text}</div>
);
const Contact: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  const g = f >= a ? 1 + 0.08 * Math.sin(f / 3) : 1;
  return (
    <div style={{...box, width: 820, padding: '20px 30px', display: 'flex', alignItems: 'center', gap: 26}}>
      <Avatar look="aziz" size={130} />
      <div style={{flex: 1, fontSize: 50}}>আজিজ ভাই<div style={{fontSize: 34, opacity: 0.6}}>০১৭•• •••• ••••</div></div>
      <div style={{width: 100, height: 100, borderRadius: '50%', background: '#52c41a', border: `5px solid ${OUT}`, transform: `scale(${g})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <svg width="54" height="54" viewBox="0 0 24 24"><path d="M6 3 L10 3 L11 8 L9 10 Q11 14 14 15 L16 13 L21 14 L21 18 Q21 21 17 21 Q4 19 3 6 Q3 3 6 3Z" fill="#fff" /></svg>
      </div>
    </div>
  );
};

export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const del = t('রিপোর্টটা');
  const endList = t('শফিক') - 8;
  const nh = headTop(520, 1700);
  const items: Item[] = [
    {k: 'node', at: del, to: t('ফেলে') + 40, x: 540, y: 560, node: <Del a={del + 6} />, quiet: true},
    {k: 'node', at: t('বৃষ্টির'), to: endList, x: 540, y: 330, node: <Row icon={<RainIcon s={90} />} text="বৃষ্টি" />, anim: 'slide', quiet: true},
    {k: 'node', at: t('কালির'), to: endList, x: 540, y: 490, node: <Row icon={<InkIcon s={90} />} text="ছড়ানো কালি" />, anim: 'slide', quiet: true},
    {k: 'node', at: t('রিপোর্টের'), to: endList, x: 540, y: 650, node: <Row icon={<CrossIcon s={90} />} text="মিথ্যে রিপোর্ট" />, anim: 'slide', quiet: true},
    {k: 'node', at: t('খাতা'), to: t('চাপেনি') + 30, x: 540, y: 560, node: <Contact a={t('অথচ')} />},
    {k: 'pill', at: t('প্রথমবার'), to: t('প্রথমবার') + 85, text: 'কল ১', x: 540, y: 150, color: '#b7f0c0'},
    {k: 'node', at: t('প্রথমবার'), to: t('প্রথমবার') + 85, x: 540, y: 430, node: <PhoneIcon s={260} ring />, anim: 'float'},
    {k: 'pill', at: t('দ্বিতীয়বার'), to: t('বন্ধ') + 45, text: 'কল ২ ✗', x: 540, y: 150, color: '#ffb3b3'},
    {k: 'node', at: t('দ্বিতীয়বার'), to: t('বন্ধ') + 45, x: 540, y: 400, node: <PhoneIcon s={240} screen="#ffb3b3" label="বন্ধ" />, anim: 'float'},
    {k: 'bubble', at: t('আপনার'), to: t('বন্ধ') + 45, x: 540, y: 720, w: 880, fs: 44, color: '#e8e8ee', tx: 540, ty: 535, text: 'আপনার কাঙ্ক্ষিত নম্বরটি এই মুহূর্তে *বন্ধ আছে।*'},
    {k: 'bubble', at: t('খালা') - 4, to: 9999, x: 540, y: 640, w: 920, fs: 46, tx: nh[0], ty: nh[1] - 10, text: 'খালা, কাল সকালের আগে আপনার *শাড়ি আপনার হাতে* থাকবে।'},
  ];
  const sfx = [{at: t('প্রথমবার'), name: 'ring', vol: 0.3}, {at: t('দ্বিতীয়বার') + 10, name: 'busy', vol: 0.25}, {at: t('হেলমেট'), name: 'whoosh', vol: 0.3}, {at: del + 4, name: 'paper', vol: 0.3}];
  const phone = f >= t('ফোনটা');
  return (
    <Shell i={5} items={items} sfx={sfx} quiet={[]}>
      <Cam zoom={[[0, 1, 540, 1300], [t('ধীরে'), 1.12, 520, 1300], [endList, 1.12, 520, 1300], [endList + 30, 1, 540, 960]]}>
        <OfficeBG />
        <Character look="shafiq" x={170} y={1700} scale={1.8} seed={4} expr={[[0, 'worried'], [t('শফিক'), 'surprised']]} />
        <Character look="salma" x={860} y={1700} scale={1.8} flip seed={7} expr={[[0, 'sad'], [t('খালা'), 'worried']]} />
        <Character look="tisha" x={1010} y={1640} scale={1.5} flip seed={8} expr="sad" />
        <Character look="nasir" x={520} y={1700} scale={2.0} seed={1} helmet={f >= t('হেলমেট')} pose={phone ? 'phone' : 'idle'} holdR={phone ? <PhoneProp /> : undefined}
          talk={[[t('ধীরে'), t('কথাও') + 10], [t('খালা'), 9999]]}
          expr={[[0, 'neutral'], [t('ধীরে'), 'angry'], [t('প্রথমবার'), 'worried'], [t('দ্বিতীয়বার'), 'sad'], [t('হেলমেট'), 'angry']]} />
      </Cam>
    </Shell>
  );
};
