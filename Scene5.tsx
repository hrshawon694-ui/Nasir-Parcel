import React from 'react';
import {useCurrentFrame} from 'remotion';
import {T} from '../timing';
import {Character, PaperProp} from '../components/Character';
import {Shell, Cam, kf} from '../components/Overlays';
import type {Item} from '../components/Overlays';
import {OfficeBG} from '../components/Backgrounds';
import {ClockIcon, PhoneIcon, WarnIcon} from '../components/Icons';
import {headTop} from '../components/util';

const t = (p: string, n = 0) => T(4, p, n);

export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const ent = t('ঢুকলেন'), ent2 = t('তরুণী');
  const sx = kf(f, [[ent, 1500], [ent + 28, 770]]);
  const tx = kf(f, [[ent2, 1500], [ent2 + 28, 990]]);
  const sf = kf(f, [[t('সরে'), 190], [t('সরে') + 25, 70]]);
  const hs = headTop(770, 1700, 1.9);
  const items: Item[] = [
    {k: 'stamp', at: 3, to: t('সাড়ে') - 4, x: 540, y: 560, text: 'মিথ্যা বেশিক্ষণ\nটিকল না!', color: '#e63946', fs: 80},
    {k: 'pill', at: t('সাড়ে'), to: t('সাড়ে') + 90, text: 'বিকেল ৩:৩০', x: 540, y: 140, color: '#bde0fe'},
    {k: 'node', at: t('সাড়ে'), to: t('সাড়ে') + 90, x: 540, y: 440, node: <ClockIcon s={260} h={3} m={30} />, anim: 'float'},
    {k: 'pill', at: t('মহিলা'), to: t('মহিলা') + 80, text: 'খালা সালমা', x: 770, y: 935, color: '#f48fb1'},
    {k: 'pill', at: ent2, to: ent2 + 80, text: 'তিশা', x: 940, y: 935, color: '#ffe066'},
    {k: 'note', at: t('কাগজটা'), to: t('রইল') + 10, x: 540, y: 600, w: 840, fs: 50, title: 'ছাপানো অর্ডার', text: 'গোলাপি শাড়ির পার্সেল\nঠিকানা: *বাড়ি ২১*, ফ্ল্যাট ৩বি'},
    {k: 'node', at: t('রিপোর্টে'), to: t('পেয়েছেন') + 50, x: 540, y: 560, quiet: true, node: (
      <div style={{position: 'relative'}}><PhoneIcon s={380} screen="#ffb3b3" label="বুঝে পেয়েছেন" /><div style={{position: 'absolute', right: -50, top: -20}}><WarnIcon s={120} /></div></div>), anim: 'float'},
    {k: 'bubble', at: t('বাবা') - 3, to: 9999, x: 540, y: 620, w: 920, fs: 46, tx: hs[0], ty: hs[1] - 10, text: 'বাবা, তুমি বলো—আমার মেয়ের বিয়ের *শাড়ি* কোন বাড়িতে গেছে?'},
  ];
  const sfx = [{at: ent - 10, name: 'bell', vol: 0.3}, {at: t('বাবা'), name: 'sad', vol: 0.25}, {at: t('সরে'), name: 'sigh', vol: 0.3}, {at: t('রিপোর্টে'), name: 'busy', vol: 0.15}];
  return (
    <Shell i={4} items={items} sfx={sfx}>
      <Cam shake={[[3, 14, 3]]}>
        <OfficeBG door />
        <Character look="shafiq" x={sf} y={1700} scale={1.9} flip={f >= t('সরে')} seed={4} gaze={f >= t('সরে') ? [-1, 0] : [0, 1]}
          expr={[[0, 'worried'], [t('সরে'), 'worried']]} sweat={f >= t('সরে')} />
        <Character look="nasir" x={470} y={1700} scale={1.9} seed={1} expr={[[0, 'sad'], [t('তাকিয়ে'), 'worried']]} tremble={[[t('তাকিয়ে'), 9999]]} />
        <Character look="salma" x={sx} y={1700} scale={1.9} flip wet seed={7}
          pose={[[0, 'idle'], [ent + 30, 'hold'], [t('ঠিকানার'), 'point'], [t('তাকিয়ে'), 'idle']]}
          talk={[[t('বাবা'), 9999]]} expr={[[0, 'worried'], [t('বাবা'), 'cry']]} />
        <Character look="tisha" x={tx} y={1700} scale={1.9} flip wet seed={8} pose="hold" holdR={<PaperProp />} expr={[[0, 'worried'], [t('বাবা'), 'sad']]} />
      </Cam>
    </Shell>
  );
};
