import React from 'react';
import {useCurrentFrame} from 'remotion';
import {T} from '../timing';
import {Character, PhoneProp} from '../components/Character';
import {Shell, Cam, Avatar} from '../components/Overlays';
import type {Item} from '../components/Overlays';
import {OfficeBG} from '../components/Backgrounds';
import {ClockIcon, PhoneIcon, QMark} from '../components/Icons';

const t = (p: string, n = 0) => T(0, p, n);
const Rew: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  return <ClockIcon s={320} h={3} m={0} mrot={-(f - a) * 14} />;
};

export const Scene1: React.FC = () => {
  const bEnd = t('পাইনি') + 25;
  const talkS = [[6, t('পাইনি') + 10]];
  const items: Item[] = [
    {k: 'pill', at: 6, to: 200, text: 'দুপুর ২:০০ • মিরপুর কুরিয়ার অফিস', x: 540, y: 120, fs: 38, color: '#bde0fe'},
    {k: 'pill', at: 8, to: bEnd, text: 'খালা সালমা • ফোনে', x: 540, y: 250, fs: 38, color: '#f48fb1'},
    {k: 'node', at: 4, to: bEnd, x: 540, y: 420, node: <Avatar look="salma" size={260} ring expr={[[0, 'angry'], [t('কিছুই'), 'sad']]} talk={talkS} />, anim: 'none'},
    {k: 'bubble', at: 6, to: bEnd, x: 540, y: 760, w: 940, fs: 42, tx: 540, ty: 560,
      text: 'বাবা, কাল সকালে আমার মেয়ের *গায়ে হলুদ*, আর তোমাদের খাতায় লেখা আছে শাড়ির পার্সেল নাকি আমার হাতেই পৌঁছে গেছে? আমি তো *কিছুই পাইনি!*'},
    {k: 'pill', at: t('নাসির'), to: t('নাসির') + 130, text: 'নাসির • কুরিয়ার বয়', x: 540, y: 880, color: '#ffb066'},
    {k: 'node', at: t('Delivered') - 4, to: t('Delivered') + 100, x: 540, y: 520, node: <PhoneIcon s={400} label="Delivered ✓" />, anim: 'float'},
    {k: 'node', at: t('ঠিকানার'), to: t('ঠিকানার') + 110, x: 860, y: 560, node: <QMark s={170} />, anim: 'float'},
    {k: 'pill', at: t('ফিরে') - 10, to: 9999, text: 'চলুন, সকালে ফিরে যাই', x: 540, y: 250, color: '#ffd166'},
    {k: 'node', at: t('ফিরে') - 10, to: 9999, x: 540, y: 540, node: <Rew a={t('ফিরে') - 10} />, anim: 'pop'},
  ];
  const ex = [[0, 'hold'], [t('থামিয়ে'), 'idle']];
  return (
    <Shell i={0} items={items} sfx={[{at: t('Delivered'), name: 'ding', vol: 0.3}, {at: t('ফিরে') - 10, name: 'whoosh', vol: 0.35}]}>
      <Cam zoom={[[0, 1, 540, 1250], [t('নিজের'), 1, 540, 1250], [t('নিজের') + 25, 1.2, 540, 1300], [t('Delivered') + 40, 1.2, 540, 1300], [t('ঠিকানার'), 1, 540, 960]]} shake={[[0, t('পাইনি') + 20, 3]]}>
        <OfficeBG />
        <Character look="x1" x={170} y={1640} scale={1.7} pose={ex} expr={[[0, 'neutral'], [t('থামিয়ে'), 'worried']]} seed={2} holdR={undefined} />
        <Character look="x2" x={910} y={1640} scale={1.7} flip pose={ex} expr={[[0, 'neutral'], [t('থামিয়ে'), 'worried']]} seed={5} />
        <Character look="nasir" x={540} y={1700} scale={2.0} pose="phone" holdR={<PhoneProp />} gaze={[-0.6, 1]}
          expr={[[0, 'neutral'], [t('থামিয়ে'), 'worried'], [t('Delivered'), 'surprised']]} tremble={[[t('নিজের'), t('ঠিকানার')]]} />
      </Cam>
    </Shell>
  );
};
