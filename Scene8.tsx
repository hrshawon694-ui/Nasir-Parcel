import React from 'react';
import {useCurrentFrame} from 'remotion';
import {T} from '../timing';
import {OUT} from '../theme';
import {Character, PhoneProp} from '../components/Character';
import {Shell, Cam, kf, Avatar} from '../components/Overlays';
import type {Item} from '../components/Overlays';
import {StreetBG, Rain, BridgeBG} from '../components/Backgrounds';
import {PhoneIcon, ParcelIcon} from '../components/Icons';
import {headTop} from '../components/util';

const t = (p: string, n = 0) => T(7, p, n);
const Lights: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{display: 'flex', gap: 20, alignItems: 'center'}}>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <div key={i} style={{width: 56, height: 56, borderRadius: '50%', background: '#ff2d2d', border: `4px solid ${OUT}`, opacity: 0.6 + 0.4 * Math.sin(f / 4 + i), boxShadow: '0 0 22px #ff2d2d'}} />)}
    </div>
  );
};

export const Scene8: React.FC = () => {
  const f = useCurrentFrame();
  const cutB = t('সাভারের', 1) - 5;
  const nh = headTop(540, 1700);
  const aEnd = t('খুলব', 1) + 40;
  const rs = t('হেলমেট') - 10;
  const bx = kf(f, [[rs, -160], [rs + 75, 250]]);
  const win = t('জানালা'), drop = t('নামিয়ে');
  const px = kf(f, [[drop, 540], [drop + 32, 360]]), py = kf(f, [[drop, 1090], [drop + 32, 1500]]);
  const kz = t('কোনা') - 12;
  const items: Item[] = [
    {k: 'stamp', at: t('এখানে'), to: t('কিন্তু') - 3, x: 540, y: 560, text: 'এখানেই শেষ?', color: '#555', fs: 90},
    {k: 'pill', at: t('হাইওয়েতেও'), to: t('হাইওয়েতেও') + 90, text: 'ঢাকার বাইরের হাইওয়ে', x: 540, y: 140, color: '#bde0fe'},
    {k: 'bubble', at: t('ব্রিজের'), to: t('পর্যন্ত') + 25, x: 540, y: 640, w: 860, h: 230, thought: true, tx: nh[0], ty: nh[1] - 10, node: <Lights />},
    {k: 'pill', at: t('তৃতীয়বার'), to: t('বাজল') - 2, text: 'কল ৩', x: 540, y: 140, color: '#b7f0c0'},
    {k: 'node', at: t('তৃতীয়বার'), to: t('বাজল') - 2, x: 540, y: 430, node: <PhoneIcon s={260} ring />, anim: 'float'},
    {k: 'pill', at: t('বাজল') + 4, to: aEnd, text: 'আজিজ ভাই • ফোনে', x: 540, y: 125, fs: 38, color: '#a0c4ff'},
    {k: 'node', at: t('বাজল'), to: aEnd, x: 540, y: 330, anim: 'none', node: <Avatar look="aziz" size={260} ring expr={[[0, 'neutral'], [t('অবাক'), 'surprised']]} talk={[[t('হ্যালো') - 8, t('হ্যালো') + 16], [t('আমি'), t('খুলব', 1) + 6]]} />},
    {k: 'bubble', at: t('ক্লান্ত'), to: t('হ্যালো') + 25, x: 540, y: 650, w: 380, fs: 58, tx: 540, ty: 470, text: 'হ্যালো?'},
    {k: 'bubble', at: t('নিঃশ্বাসে'), to: t('অবাক') - 4, x: 540, y: 720, w: 920, fs: 44, tx: nh[0], ty: nh[1] - 10, text: 'ভাই, আপনার সঙ্গের *গোলাপি প্যাকেটটা* আপনার না! দয়া করে *খুলবেন না।*'},
    {k: 'bubble', at: t('আমি') - 4, to: aEnd, x: 540, y: 650, w: 860, fs: 44, tx: 540, ty: 470, text: 'আমি তো ভাবছিলাম গ্রামে গিয়ে খুলব।'},
    {k: 'pill', at: cutB + 6, to: cutB + 100, text: 'সাভার ব্রিজ', x: 540, y: 140, color: '#bde0fe'},
    {k: 'stamp', at: t('কোনা'), to: 9999, x: 540, y: 520, text: 'মোড়ক অক্ষত ✓', color: '#2a9d8f', fs: 80},
  ];
  const sfx = [{at: t('বাইক'), name: 'engine', vol: 0.3}, {at: t('তৃতীয়বার') + 20, name: 'ring', vol: 0.3}, {at: t('এখানে'), name: 'sad', vol: 0.25}, {at: cutB, name: 'thunder', vol: 0.3}, {at: drop, name: 'paper', vol: 0.3}, {at: t('কোনা') + 4, name: 'success', vol: 0.3}];
  return (
    <Shell i={7} items={items} sfx={sfx} rain={0.16}>
      <Cam zoom={[[0, 1, 540, 960], [kz, 1, 540, 960], [kz + 22, 1.5, 380, 1500]]} shake={[[t('বাইক'), t('তৃতীয়বার'), 3]]}>
        {f < cutB ? (
          <>
            <StreetBG dark={0.3} />
            <Character look="nasir" x={540} y={1700} scale={2.0} seed={2} wet helmet={f >= t('বাইক')}
              pose={f >= t('তৃতীয়বার') ? 'phone' : 'idle'} holdR={f >= t('তৃতীয়বার') ? <PhoneProp /> : undefined}
              talk={[[t('নিঃশ্বাসে'), t('খুলবেন') + 10]]} tremble={[[t('নিঃশ্বাসে'), t('অবাক')]]}
              expr={[[0, 'sad'], [t('কিন্তু'), 'angry'], [t('বাজল'), 'worried'], [t('নিঃশ্বাসে'), 'surprised']]} />
            <Rain />
          </>
        ) : (
          <>
            <BridgeBG />
            {f >= win && (
              <div style={{position: 'absolute', left: 540 - 95, top: 1005 - 95, width: 190, height: 190, opacity: kf(f, [[win, 0], [win + 8, 1]])}}>
                <Avatar look="aziz" size={190} expr={[[0, 'neutral'], [drop, 'relief']]} />
              </div>
            )}
            <Character look="nasir" x={bx} y={1780} scale={2.2} seed={2} wet
              pose={[[0, 'walk'], [rs + 75, 'reach']]} expr={[[0, 'worried'], [drop, 'relief']]} />
            {f >= drop && <div style={{position: 'absolute', left: px - 70, top: py - 70}}><ParcelIcon s={140} /></div>}
            <Rain />
          </>
        )}
      </Cam>
    </Shell>
  );
};
