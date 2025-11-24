import React from 'react';
import Player from './Player';

const Sono_Players = [
  {name: '이정현', image: 'https://kbl.or.kr/files/kbl/players-photo/291488.png'},
  {name: '이재도', image: 'https://kbl.or.kr/files/kbl/players-photo/290765.png'},
  {name: '박종하', image: 'https://kbl.or.kr/files/kbl/players-photo/291641.png'},
  {name: '임동섭', image: 'https://kbl.or.kr/files/kbl/players-photo/290542.png'},
  {name: '정성조', image: 'https://kbl.or.kr/files/kbl/players-photo/291750.png'},
  {name: '김도은', image: 'https://kbl.or.kr/files/kbl/players-photo/291751.png'}
];

function SonoPage() {
  return (
    <Player teamName="고양 소노 스카이거너스" players={Sono_Players}></Player>
  );
};

export default SonoPage;