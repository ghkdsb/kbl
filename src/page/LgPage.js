import React from 'react';
import Player from './Player';

const Lg_Players = [
  {name: '유기상', image: 'https://kbl.or.kr/files/kbl/players-photo/291640.png'},
  {name: '양준석', image: 'https://kbl.or.kr/files/kbl/players-photo/291576.png'},
  {name: '칼 타마요', image: 'https://kbl.or.kr/files/kbl/players-photo/291699.png'},
  {name: '전성현', image: 'https://kbl.or.kr/files/kbl/players-photo/290763.png'},
  {name: '최형찬', image: 'https://kbl.or.kr/files/kbl/players-photo/291771.png'},
  {name: '박정현', image: 'https://kbl.or.kr/files/kbl/players-photo/291291.png'}
];

function LgPage() {
  return (
    <Player teamName="창원 LG 세이커스" players={Lg_Players}></Player>
  );
};

export default LgPage;