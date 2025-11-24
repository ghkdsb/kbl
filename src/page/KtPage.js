import React from 'react';
import Player from './Player';

const Kt_Players = [
  {name: '문정현', image: 'https://kbl.or.kr/files/kbl/players-photo/291667.png'},
  {name: '문성곤', image: 'https://kbl.or.kr/files/kbl/players-photo/290661.png'},
  {name: '하윤기', image: 'https://kbl.or.kr/files/kbl/players-photo/291492.png'},
  {name: '박준영', image: 'https://kbl.or.kr/files/kbl/players-photo/291226.png'},
  {name: '조엘 카굴랑안', image: 'https://kbl.or.kr/files/kbl/players-photo/291777.png'},
  {name: '이두원', image: 'https://kbl.or.kr/files/kbl/players-photo/291586.png'},
  {name: '이현석', image: 'https://kbl.or.kr/files/kbl/players-photo/290783.png'},
  {name: '조환희', image: 'https://kbl.or.kr/files/kbl/players-photo/291765.png'}
];

function KtPage() {
  return (
    <Player teamName="수원 KT 소닉붐" players={Kt_Players}></Player>
  );
};

export default KtPage;