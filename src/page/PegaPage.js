import React from 'react';
import Player from './Player';

const Pega_Players = [
  {name: '신주영', image: 'https://kbl.or.kr/files/kbl/players-photo/291668.png'},
  {name: '김낙현', image: 'https://kbl.or.kr/files/kbl/players-photo/291068.png'},
  {name: '샘조세프 벨란겔', image: 'https://kbl.or.kr/files/kbl/players-photo/291556.png'},
  {name: '정성우', image: 'https://kbl.or.kr/files/kbl/players-photo/290901.png'},
  {name: '염유성', image: 'https://kbl.or.kr/files/kbl/players-photo/291599.png'},
  {name: '앤드류 니콜슨', image: 'https://kbl.or.kr/files/kbl/players-photo/291430.png'},
  {name: '김준일', image: 'https://kbl.or.kr/files/kbl/players-photo/290781.png'}
];

function PegaPage() {
  return (
    <Player teamName="대구 한국가스공사 페가수스" players={Pega_Players}></Player>
  );
};

export default PegaPage;