import React from 'react';
import Player from './Player';

const Kcc_Players = [
  {name: '이승현', image: 'https://kbl.or.kr/files/kbl/players-photo/290787.png'},
  {name: '송교창', image: 'https://kbl.or.kr/files/kbl/players-photo/290897.png'},
  {name: '이호현', image: 'https://kbl.or.kr/files/kbl/players-photo/290788.png'},
  {name: '이근휘', image: 'https://kbl.or.kr/files/kbl/players-photo/291374.png'},
  {name: '전준범', image: 'https://kbl.or.kr/files/kbl/players-photo/290740.png'},
  {name: '김동현', image: 'https://kbl.or.kr/files/kbl/players-photo/291490.png'}
];

function KccPage() {
  return (
    <Player teamName="부산 KCC 이지스" players={Kcc_Players}></Player>
  );
};

export default KccPage;