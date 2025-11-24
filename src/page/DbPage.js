import React from 'react';
import Player from './Player';

const Db_Players = [
  {name: '강상재', image: 'https://kbl.or.kr/files/kbl/players-photo/291001.png'},
  {name: '김시래', image: 'https://kbl.or.kr/files/kbl/players-photo/290505.png'},
  {name: '이관희', image: 'https://kbl.or.kr/files/kbl/players-photo/290440.png'},
  {name: '최성원', image: 'https://kbl.or.kr/files/kbl/players-photo/291070.png'},
  {name: '이선 알바노', image: 'https://kbl.or.kr/files/kbl/players-photo/291511.png'},
  {name: '정효근', image: 'https://kbl.or.kr/files/kbl/players-photo/290790.png'},
  {name: '김보배', image: 'https://kbl.or.kr/files/kbl/players-photo/291752.png'}
];

function DbPage() {
  return (
    <Player teamName="원주 DB 프로미" players={Db_Players}></Player>
  );
};

export default DbPage;