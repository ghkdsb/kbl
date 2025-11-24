import React from 'react';
import Player from './Player';

const Phoebus_Players = [
  {name: '함지훈', image: 'https://kbl.or.kr/files/kbl/players-photo/290100.png'},
  {name: '박무빈', image: 'https://kbl.or.kr/files/kbl/players-photo/291649.png'},
  {name: '이우석', image: 'https://kbl.or.kr/files/kbl/players-photo/291375.png'},
  {name: '미구엘 안드레 옥존', image: 'https://kbl.or.kr/files/kbl/players-photo/291692.png'},
  {name: '숀 롱', image: 'https://kbl.or.kr/files/kbl/players-photo/291342.png'},
  {name: '게이지 프림', image: 'https://kbl.or.kr/files/kbl/players-photo/291579.png'},
  {name: '장재석', image: 'https://kbl.or.kr/files/kbl/players-photo/290539.png'},
  {name: '서명진', image: 'https://kbl.or.kr/files/kbl/players-photo/291189.png'},
  {name: '신민석', image: 'https://kbl.or.kr/files/kbl/players-photo/291493.png'}
];

function PhoebusPage() {
  return (
    <Player teamName="울산 현대모비스 피버스" players={Phoebus_Players}></Player>
  );
};

export default PhoebusPage;