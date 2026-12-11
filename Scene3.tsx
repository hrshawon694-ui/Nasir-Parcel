import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T} from '../timing';
import {OUT, FONT} from '../theme';
import {Character, ParcelProp, HelmetProp, UmbrellaProp} from '../components/Character';
import {Shell, Cam, kf} from '../components/Overlays';
import type {Item} from '../components/Overlays';
import {StreetBG, Rain} from '../components/Backgrounds';
import {ClockIcon, ParcelIcon, QMark, Sign} from '../components/Icons';
import {headTop} from '../components/util';

const t = (p: string, n = 0) => T(2, p, n);
const Label: React.FC<{b: number; c: number}> = ({b, c}) => {
  const f = useCurrentFrame();
  const blur = kf(f, [[b, 0], [b + 30, 9], [c - 6, 9], [c + 14, 0]]);
  const mix = kf(f, [[b + 10, 0], [b + 40, 1]]);
  return (
    <div style={{position: 'relative', width: 760, padding: '30px 40px', background: '#fff', border: `5px solid ${OUT}`, borderRadius: 22, fontFamily: FONT, fontWeight: 700, color: OUT, boxShadow: '0 12px 0 rgba(0,0,0,.25)'}}>
      <div style={{fontSize: 32, opacity: 0.6}}>প্রতি</div>
      <div style={{fontSize: 56}}>সালমা রহমান</div>
      <div style={{fontSize: 56, display: 'flex', alignItems: 'center', gap: 12}}>
        বাড়ি
        <span style={{position: 'relative', display: 'inline-block', width: 130, height: 80, filter: `blur(${blur}px)`}}>
          <span style={{position: 'absolute', left: 0, opacity: 1 - mix}}>২১</span>
          <span style={{position: 'absolute', left: 0, opacity: mix, color: '#3b5bdb'}}>১২</span>
        </span>
        , ফ্ল্যাট ৩বি
      </div>
      {mix > 0.6 && <div style={{position: 'absolute', right: -30, top: -50}}><QMark s={110} c="#e63946" /></div>}
    </div>
  );
};
const SignN: React.FC<{a: number}> = ({a}) => <Sign p={kf(useCurrentFrame(), [[a, 0], [a + 40, 1]])} />;

export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const cut = t('বারো', 1) - 3;
  const rainA = t('বৃষ্টি');
  const amt = kf(f, [[rainA - 2, 0], [rainA + 20, 1]]);
  const wipe = f >= t('মুছতে') && f <= t('মুছতে') + 70;
  const run = t('ছুটল');
  const nx = kf(f, [[run, 880], [run + 90, 1180]]);
  const aziz = t('দরজা');
  const items: Item[] = [
    {k: 'pill', at: t('এগারোটার'), to: t('এগারোটার') + 85, text: 'বেলা ১১:০০ • মিরপুর', x: 540, y: 140, color: '#bde0fe'},
    {k: 'node', at: t('এগারোটার'), to: t('এগারোটার') + 85, x: 540, y: 430, node: <ClockIcon s={260} h={11} m={0} />, anim: 'float'},
    {k: 'pill', at: t('বাইশ'), to: t('গোলাপি') - 4, text: 'পার্সেল নং ২২', x: 540, y: 140, color: '#f48fb1'},
    {k: 'node', at: t('গোলাপি'), to: t('সালমা') - 4, x: 540, y: 430, node: <ParcelIcon s={260} />, anim: 'float'},
    {k: 'node', at: t('সালমা'), to: t('দেখাচ্ছিল') + 20, x: 540, y: 460, node: <Label b={t('ভেজা')} c={t('বারো')} />, quiet: true},
    // সেটিং B
    {k: 'pill', at: cut + 6, to: cut + 100, text: 'বারো নম্বর বাড়ির গেট', x: 540, y: 140, color: '#bde0fe'},
    {k: 'pill', at: t('দারোয়ান'), to: t('তিনতলার') - 8, text: 'দারোয়ান চাচা কালাম', x: 300, y: 890, fs: 38, color: '#e9c46a'},
    {k: 'bubble', at: t('তিনতলার') - 8, to: t('থাকেন') + 20, x: 540, y: 640, w: 860, fs: 44, tx: headTop(290, 1700)[0], ty: headTop(290, 1700)[1] - 10, text: 'তিন তলার ডান দিকের ফ্ল্যাটে তো *আজিজ সাহেব* থাকেন।'},
    {k: 'pill', at: t('ভাড়াটিয়া'), to: t('ভাড়াটিয়া') + 90, text: 'ভাড়াটিয়া ভাই আজিজ', x: 600, y: 890, fs: 38, color: '#a0c4ff'},
    {k: 'bubble', at: t('বউয়ের') - 6, to: t('পাঠিয়েছে') + 12, x: 560, y: 650, w: 820, fs: 44, thought: true, tx: 590, ty: 940, text: 'বউয়ের ভাই বোধহয় কিছু পাঠিয়েছে…'},
    {k: 'node', at: t('কলম'), to: t('দিলেন') + 10, x: 560, y: 600, node: <SignN a={t('কলম')} />},
    {k: 'stamp', at: t('Delivered'), to: t('Delivered') + 60, x: 540, y: 600, text: 'Delivered ✓', color: '#2a9d8f', fs: 90},
    {k: 'bubble', at: t('মিলিয়ে'), to: 9999, x: 800, y: 640, w: 240, h: 240, thought: true, node: <QMark s={150} />, tx: 880, ty: 940},
  ];
  const sfx = [{at: rainA - 8, name: 'thunder', vol: 0.4}, {at: cut, name: 'whoosh', vol: 0.3}, {at: aziz, name: 'bell', vol: 0.25}, {at: t('Delivered'), name: 'tick', vol: 0.4}, {at: t('কলম'), name: 'typing', vol: 0.18}];
  return (
    <Shell i={2} items={items} sfx={sfx} rain={0.16} rainFrom={rainA}>
      <Cam shake={[[0, 8, 0]]}>
        {f < cut ? (
          <>
            <StreetBG dark={kf(f, [[0, 0], [t('কালো') + 20, 0.3]])} />
            <Character look="nasir" x={540} y={1700} scale={2.0} pose="hold" helmet={false} wet={f > rainA + 20}
              holdR={<HelmetProp />} holdL={<ParcelProp />} armR={wipe ? [34 + Math.sin(f * 0.6) * 10, -105] : undefined}
              expr={[[0, 'neutral'], [rainA, 'worried'], [t('একই'), 'surprised']]} />
          </>
        ) : (
          <>
            <StreetBG plate="১২" dark={0.2} />
            <Character look="kalam" x={290} y={1700} scale={2.0} pose="umb" holdR={<UmbrellaProp />} talk={[[t('তিনতলার') - 6, t('থাকেন')]]} seed={3} />
            <Character look="aziz" x={590} y={1700} scale={2.0} seed={6} opacity={kf(f, [[aziz, 0], [aziz + 8, 1]])}
              pose={[[0, 'idle'], [t('কলম'), 'hold']]} expr={[[0, 'neutral'], [t('বউয়ের'), 'happy']]} />
            <Character look="nasir" x={nx} y={1700} scale={2.0} flip={f < run} wet pose={[[0, 'hold'], [run, 'walk']]} holdR={<ParcelProp />} expr="worried" seed={9} />
          </>
        )}
        <Rain amt={amt} />
        <AbsoluteFill style={{background: '#fff', opacity: f >= rainA - 8 && f < rainA - 4 ? 0.7 : 0}} />
      </Cam>
    </Shell>
  );
};
