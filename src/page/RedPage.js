import React from 'react';
import Player from './Player';

const Red_Players = [
  {name: '박지훈', image: 'https://kbl.or.kr/files/kbl/players-photo/291008.png'},
  {name: '변준형', image: 'https://kbl.or.kr/files/kbl/players-photo/291220.png'},
  {name: '김종규', image: 'https://kbl.or.kr/files/kbl/players-photo/290750.png'},
  {name: '박정웅', image: 'https://kbl.or.kr/files/kbl/players-photo/291746.png'},
  {name: '이종현', image: 'https://kbl.or.kr/files/kbl/players-photo/290987.png'},
  {name: '김경원', image: 'https://kbl.or.kr/files/kbl/players-photo/291275.png'},
  {name: '김준형', image: 'https://kbl.or.kr/files/kbl/players-photo/291210.png'}
];

function RedPage() {
  return (
    <Player teamName="안양 정관장 레드부스터스" players={Red_Players}></Player>
  );
};

export default RedPage;