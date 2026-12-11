import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {FONT} from './theme';
import {sceneDur, sceneFrom} from './timing';
import {Scene1} from './scenes/Scene1';
import {Scene2} from './scenes/Scene2';
import {Scene3} from './scenes/Scene3';
import {Scene4} from './scenes/Scene4';
import {Scene5} from './scenes/Scene5';
import {Scene6} from './scenes/Scene6';
import {Scene7} from './scenes/Scene7';
import {Scene8} from './scenes/Scene8';
import {Scene9} from './scenes/Scene9';
const SCENES = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8, Scene9];
export const Video: React.FC = () => (
  <AbsoluteFill style={{background: '#000', fontFamily: FONT}}>
    <Audio src={staticFile('voice.mp3')} volume={1} />
    {SCENES.map((S, i) => (
      <Sequence key={i} from={sceneFrom(i)} durationInFrames={sceneDur(i)}>
        <S />
      </Sequence>
    ))}
  </AbsoluteFill>
);
