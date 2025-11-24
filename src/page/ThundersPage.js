import React from 'react';
import Player from './Player';

const Thunders_Players = [
  {name: '이정현', image: 'https://kbl.or.kr/files/kbl/players-photo/290381.png'},
  {name: '이원석', image: 'https://kbl.or.kr/files/kbl/players-photo/291478.png'},
  {name: '임동언', image: 'https://kbl.or.kr/files/kbl/players-photo/291763.png'},
  {name: '코피 코번', image: 'https://kbl.or.kr/files/kbl/players-photo/291674.png'},
  {name: '저스틴 구탕', image: 'https://kbl.or.kr/files/kbl/players-photo/291512.png'},
  {name: '최현민', image: 'https://kbl.or.kr/files/kbl/players-photo/290501.png'},
  {name: '차민석', image: 'https://kbl.or.kr/files/kbl/players-photo/291362.png'}
];

function ThundersPage() {
  return (
    <Player teamName="서울 삼성 썬더스" players={Thunders_Players}></Player>
  );
};

export default ThundersPage;